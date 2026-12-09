import json
import re
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from uuid import NAMESPACE_URL, uuid5

import tiktoken
from qdrant_client import QdrantClient, models

from .config import EMBEDDING_MODEL, QDRANT_URL
from .contract import DEFAULT_TOP_K, MODES
from .providers import embeddings
from .store import active, db, dump, version

CONTEXT_TOKENS = 2200
qdrant = QdrantClient(url=QDRANT_URL, timeout=45)


def terms(text):
    return re.findall(r"[^\W_]+(?:-[^\W_]+)*", text.casefold())


def lexical_document(text, average):
    return models.Document(text=" ".join(terms(text)), model="Qdrant/bm25", options={
        "language": "none", "tokenizer": "whitespace", "avg_len": average,
    })


def publish(preview_id):
    with db(write=True) as connection:
        existing = connection.execute("SELECT version FROM publications WHERE preview = ?", (preview_id,)).fetchone()
        if existing:
            return {"version": existing["version"]}
        row = connection.execute("SELECT data FROM previews WHERE id = ?", (preview_id,)).fetchone()
        if not row:
            raise KeyError("Prévia não encontrada.")
        new = json.loads(row["data"])
        previous = active(connection)
        document_id = sha256(new["name"].encode()).hexdigest()[:16]
        collection = "elevate_" + preview_id
        catalog = list(previous["documents"]) if previous else []
        catalog = [doc for doc in catalog if doc["id"] != document_id]
        original = connection.execute("SELECT 1 FROM originals WHERE preview = ?", (preview_id,)).fetchone()
        catalog.append({
            "id": document_id, "name": new["name"], "count": len(new["chunks"]), "config": new["config"],
            "original_preview": preview_id if original else None,
        })
        records = []
        if previous:
            cursor = None
            while True:
                points, cursor = qdrant.scroll(previous["id"], limit=100, offset=cursor, with_vectors=["dense"])
                records.extend((str(p.id), p.payload, p.vector["dense"] if previous["model"] == EMBEDDING_MODEL else None)
                               for p in points if p.payload["document_id"] != document_id)
                if cursor is None:
                    break
        records.extend((str(uuid5(NAMESPACE_URL, f"{preview_id}/{index}")), {
            **chunk, "document_id": document_id, "source": new["name"], "number": index,
            "config": new["config"], "embedding_model": EMBEDDING_MODEL, "has_original": original is not None,
        }, None) for index, chunk in enumerate(new["chunks"], start=1))
        average = max(1.0, sum(len(terms(payload["text"])) for _, payload, _ in records) / len(records))
        if qdrant.collection_exists(collection):
            qdrant.delete_collection(collection)
        dimension = None
        try:
            for start in range(0, len(records), 24):
                batch = records[start:start + 24]
                missing = [payload["text"] for _, payload, vector in batch if vector is None]
                generated = iter(embeddings(missing, EMBEDDING_MODEL) if missing else ())
                points = []
                for point_id, payload, vector in batch:
                    vector = next(generated) if vector is None else vector
                    if dimension is None:
                        dimension = len(vector)
                        qdrant.create_collection(
                            collection, vectors_config={"dense": models.VectorParams(size=dimension, distance=models.Distance.COSINE)},
                            sparse_vectors_config={"lexical": models.SparseVectorParams(modifier=models.Modifier.IDF)},
                        )
                    points.append(models.PointStruct(id=point_id, payload={
                        **payload, "embedding_model": EMBEDDING_MODEL,
                    }, vector={"dense": vector, "lexical": lexical_document(payload["text"], average)}))
                qdrant.upsert(collection, points, wait=True)
            connection.execute("INSERT INTO versions VALUES (?, ?, ?, ?)",
                               (collection, EMBEDDING_MODEL, dimension, dump(catalog)))
            connection.execute("INSERT INTO publications VALUES (?, ?)", (preview_id, collection))
        except Exception:
            try:
                qdrant.delete_collection(collection)
            except Exception:
                pass
            raise
    return {"version": collection}


def search(collection, name, vector, top_k):
    hits = qdrant.query_points(collection, using=name, query=vector, limit=top_k, with_payload=True).points
    return [dict(item.payload, id=str(item.id), score=item.score, rank=index)
            for index, item in enumerate(hits, start=1)]


def semantic(snapshot, query, top_k):
    vector = embeddings([query], snapshot["model"])[0]
    return search(snapshot["id"], "dense", vector, top_k)


def fuse(lexical, semantic_hits, top_k):
    scores = defaultdict(float)
    records = {}
    for hit in [*lexical, *semantic_hits]:
        scores[hit["id"]] += 1 / (60 + hit["rank"])
        records[hit["id"]] = hit
    order = sorted(scores, key=lambda hit_id: (-scores[hit_id], hit_id))
    return [dict(records[hit_id], score=scores[hit_id], rank=index)
            for index, hit_id in enumerate(order[:top_k], start=1)]


def retrieve(query, mode, top_k=DEFAULT_TOP_K):
    snapshot = version()
    ranks = {name: [] for name in MODES}
    states = {name: "ok" for name in MODES}
    if snapshot:
        with ThreadPoolExecutor(max_workers=2) as executor:
            lexical = (executor.submit(search, snapshot["id"], "lexical", lexical_document(query, 1.0), top_k)
                       if terms(query) else None)
            dense = executor.submit(semantic, snapshot, query, top_k)
            for name, pending in (("lexical", lexical), ("semantic", dense)):
                if pending is not None:
                    try:
                        ranks[name] = pending.result()
                    except Exception:
                        states[name] = "unavailable"
        if all(states[name] == "ok" for name in ("lexical", "semantic")):
            ranks["hybrid"] = fuse(ranks["lexical"], ranks["semantic"], top_k)
        else:
            states["hybrid"] = "unavailable"
    encoder = tiktoken.get_encoding("cl100k_base")
    context = []
    remaining = CONTEXT_TOKENS
    for hit in ranks[mode]:
        size = len(encoder.encode_ordinary(dump({"id": hit["id"], "text": hit["text"]})))
        if size <= remaining:
            context.append(hit)
            remaining -= size
        if len(context) == 5:
            break
    return {"query": query, "version": snapshot["id"] if snapshot else None, "mode": mode, "top_k": top_k,
            "rankings": ranks, "states": states, "context": context}
