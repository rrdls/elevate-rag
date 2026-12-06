#!/usr/bin/env python3
"""Retrieve a Crossref DOI record. NEVER approves a reference or a claim."""

import argparse
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen


def fetch_metadata(doi, opener=urlopen):
    doi = re.sub(r"^(?:https?://(?:dx\.)?doi\.org/|doi:\s*)", "", doi.strip(), flags=re.I)
    if not re.fullmatch(r"10\.\d{4,9}/\S+", doi):
        raise ValueError("DOI inválido; não adivinhar um identificador.")
    url = "https://api.crossref.org/works/" + quote(doi, safe="")
    request = Request(url, headers={"Accept": "application/json", "User-Agent": "scientific-reference-audit/1.0"})
    with opener(request, timeout=20) as response:
        if response.status != 200:
            raise ValueError("Resposta não confirma registro disponível.")
        raw = response.read(5_000_001)
        if len(raw) > 5_000_000:
            raise ValueError("Metadados excedem o limite de leitura.")
        payload = json.loads(raw.decode("utf-8"))
    message = payload.get("message") if isinstance(payload, dict) else None
    if not isinstance(payload, dict) or payload.get("status") != "ok" or not isinstance(message, dict) or not isinstance(message.get("DOI"), str) or message["DOI"].casefold() != doi.casefold() or not message.get("title"):
        raise ValueError("Registro incompatível com o DOI solicitado.")
    return raw, {"state": "METADATA_RETRIEVED_NOT_APPROVED", "url": url,
                 "retrieved_at": datetime.now(timezone.utc).isoformat(),
                 "sha256": hashlib.sha256(raw).hexdigest(), "authority": "registry",
                 "doi": message["DOI"], "title": message["title"],
                 "author": message.get("author", []),
                 "published": message.get("published", {}),
                 "update_to": message.get("update-to", []),
                 "updated_by": message.get("updated-by", []),
                 "relation": message.get("relation", {}),
                 "warning": "Metadados não provam leitura, suporte à afirmação, ausência de avisos nem autenticidade de todos os campos. Conferir a publicação e a versão consultada."}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--doi", required=True)
    parser.add_argument("--metadata", required=True, help="Arquivo novo para a resposta bruta do registro.")
    parser.add_argument("--receipt", required=True, help="Arquivo novo para URL, data e hash da consulta.")
    args = parser.parse_args(argv)
    try:
        paths = [Path(args.metadata), Path(args.receipt)]
        if paths[0].resolve() == paths[1].resolve() or any(p.exists() or p.is_symlink() for p in paths):
            raise ValueError("Usar dois caminhos novos e distintos; o probe não sobrescreve arquivos.")
        raw, receipt = fetch_metadata(args.doi)
        # Exclusive creation avoids clobbering even if the destination changes.
        with paths[0].open("xb") as stream:
            stream.write(raw)
        with paths[1].open("x", encoding="utf-8") as stream:
            json.dump(receipt, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
        print(json.dumps(receipt, ensure_ascii=False))
        return 0
    except HTTPError as exc:
        state = "NOT_FOUND_IN_CROSSREF" if exc.code == 404 else "LOOKUP_UNAVAILABLE"
        print(json.dumps({"state": state, "http_status": exc.code, "warning": "Não encontrado neste registro não significa obra inexistente. Consulta pendente, sem aprovação."}), file=sys.stderr)
        return 1
    except (URLError, TimeoutError, OSError, ValueError, UnicodeError, TypeError) as exc:
        print(json.dumps({"state": "LOOKUP_UNVERIFIED", "error": str(exc)}), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
