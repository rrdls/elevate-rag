"""Conferir o ledger histórico interrompido, sem aprovar ciência ou editar canônicos."""

import argparse
import hashlib
import json
import re
import subprocess
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
HTML = ROOT / "apresentacoes/eniac-html"
REPORT = HTML / "planejamento/atribuicao-slides-23-45-v1.json"
MANIFEST = HTML / "validacao/cientifica/manifest-v6.json"
REVISION = "731f929aa4b5a2fd6de620ed48415c33842d5254"
HISTORICAL = {
    "apresentacoes/eniac-html/src/SlideBodyMore.tsx",
    "apresentacoes/eniac-html/src/content/deck.json",
    "apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md",
    "apresentacoes/eniac-html/validacao/exportacao-draft.pdf",
}


def sha(value):
    return hashlib.sha256(value).hexdigest()


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


class Resolver:
    def __init__(self):
        self.records = {}

    def __call__(self, source):
        path = Path(source["path"])
        if not path.is_absolute():
            path = ROOT / path
        expected = source["sha256"]
        require(re.fullmatch(r"[0-9a-f]{64}", expected), "SHA inválido")
        key = (str(path), expected)
        if key in self.records:
            return self.records[key]["bytes"].decode("utf-8", errors="replace")
        raw = path.read_bytes() if path.is_file() else b""
        mode = "current_file"
        if sha(raw) != expected:
            relative = str(path.resolve().relative_to(ROOT))
            allowed = relative in HISTORICAL or relative.startswith((
                "apresentacoes/eniac-html/validacao/render/",
                "apresentacoes/eniac-html/validacao/pdf-render/",
            ))
            require(allowed, "Fonte primária mudou; não buscar outra versão silenciosamente: " + relative)
            raw = subprocess.run(
                ["git", "show", REVISION + ":" + relative],
                cwd=ROOT, capture_output=True, check=True,
            ).stdout
            mode = "historical_git_checkpoint_not_current_runtime"
        require(sha(raw) == expected, "Hash da fonte diverge: " + str(path))
        self.records[key] = {"path": str(path), "sha256": expected, "mode": mode, "bytes": raw}
        return raw.decode("utf-8", errors="replace")


def validate(report, manifest, resolve):
    sources = {s["id"]: s for s in report["sources"]}
    require(len(sources) == len(report["sources"]), "Fonte duplicada")
    texts = {key: resolve(source) for key, source in sources.items()}
    witnesses = report["support_witnesses"]
    for key, witness in witnesses.items():
        require(witness["source"] in texts, "Fonte de âncora desconhecida: " + key)
        require(witness.get("quote") and witness["quote"] in texts[witness["source"]], "Quote não literal: " + key)
        require(witness.get("locator"), "Âncora sem localização: " + key)
    references = {r["id"] for r in report["references"]}
    require(len(references) == len(report["references"]), "Referência duplicada")
    sections = [u for u in manifest["units"] if u["kind"] == "section" and re.match(r"^## Slide (0[2-3]\d|04[0-5]) —", u["text"])]
    sections = [u for u in sections if 23 <= int(re.match(r"^## Slide (\d+)", u["text"])[1]) <= 45]
    require(len(sections) == 23, "Escopo histórico não contém as 23 telas")
    expected = {u["id"]: u for u in manifest["units"] if u["kind"] in {"sentence", "heading", "object"}
                and any(s["start"] <= u["start"] and u["end"] <= s["end"] for s in sections)}
    reviewed = report["attribution_reviews"]
    require(len({r["unit"] for r in reviewed}) == len(reviewed), "Unidade duplicada")
    require({r["unit"] for r in reviewed} == expected.keys(), "Cobertura de unidades incompleta ou excedente")
    claim_ids, claim_count, citation_count = set(), 0, 0
    for record in reviewed:
        uid = record["unit"]
        unit = expected[uid]
        require(record["text"] == unit["text"] and record["unit_sha256"] == sha(unit["text"].encode()), "Texto/hash da unidade diverge: " + uid)
        require(record["kind"] == unit["kind"], "Tipo da unidade diverge: " + uid)
        require(record["status"] in {"PASS", "FAIL", "UNKNOWN"}, "Estado de atribuição inválido: " + uid)
        covered = set()
        for claim in record["claims"]:
            claim_count += 1
            require(claim["id"] not in claim_ids, "Proposição duplicada")
            claim_ids.add(claim["id"])
            start, end = claim["start"], claim["end"]
            require(type(start) is int and type(end) is int and 0 <= start < end <= len(unit["text"]), "Offset inválido: " + uid)
            require(unit["text"][start:end] == claim["quote"], "Offset/quote diverge: " + uid)
            covered.update(range(start, end))
            for support in claim.get("support", []):
                require(support.get("ref") in witnesses, "Suporte desconhecido: " + uid)
            for citation in claim.get("citations", []):
                citation_count += 1
                require(citation["reference"] in references and citation["quote"] in unit["text"], "Citação ausente na frase: " + uid)
        require(all(i in covered for i, char in enumerate(unit["text"]) if char.isalnum()), "Trecho não classificado: " + uid)
    for connection in report["connections"]:
        for anchor in connection["anchors"]:
            require(anchor["unit"] in {u["id"] for u in manifest["units"]}, "Conexão sem unidade")
            unit = next(u for u in manifest["units"] if u["id"] == anchor["unit"])
            require(anchor["quote"] in unit["text"], "Quote de conexão alterada")
    return {
        "sources": len(sources), "literal_witnesses": len(witnesses),
        "units": len(reviewed), "claims": claim_count, "citations_local_to_unit": citation_count,
        "connections": len(report["connections"]),
        "statuses_preserved": dict(Counter(r["status"] for r in reviewed)),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--receipt", type=Path)
    args = parser.parse_args()
    report, manifest = load(REPORT), load(MANIFEST)
    resolver = Resolver()
    result = validate(report, manifest, resolver)
    receipt = {
        "status": "HISTORICAL_LEDGER_INTEGRITY_VERIFIED_NOT_SCIENTIFIC_APPROVAL",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "reviewer": "/root", "report_sha256": sha(REPORT.read_bytes()),
        "manifest_sha256": sha(MANIFEST.read_bytes()), "script_sha256": sha(Path(__file__).read_bytes()),
        "historical_revision": REVISION, "counts": result,
        "source_resolution": [{k: v for k, v in r.items() if k != "bytes"} for r in resolver.records.values()],
        "unresolved": [
            "Razões/Markdown mencionam c=10; a tela26 usa60. O parecer precisa de corrigenda explícita antes dessa integração.",
            "Fronteiras formais fórmula+caption24/25/26 e avisos remotos continuam pendentes.",
            "O estado PASS de origem/suporte não aprova outros critérios nem a implicação científica por comparação de strings.",
            "Este parecer é histórico v6; as alterações7/14/28/31 e os IDs da v7 exigem reconciliação localizada.",
        ],
        "canonical_files_changed": False,
    }
    if args.receipt:
        with args.receipt.open("x", encoding="utf-8") as stream:
            json.dump(receipt, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
    print(json.dumps({"status": receipt["status"], **result}, ensure_ascii=False))


if __name__ == "__main__":
    main()
