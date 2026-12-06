#!/usr/bin/env python3
"""Importação mecânica de 135 juízos existentes; nenhuma aprovação é inferida."""

import argparse
from collections import Counter
from copy import deepcopy
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys


PACKAGE = Path(__file__).resolve().parent
PROJECT = PACKAGE.parents[1]
REPOSITORY = PROJECT.parents[1]
SKILL = REPOSITORY / ".agents/skills/create-html-slides"
CRITERIA = ("V01", "V03", "V05")
BASE_SHA = "580e25f66c4a4b0b148505a047986f7ef413361e57e08c2eb2fe4f997f633f9f"
PEER_SHA = "1637c5aca26d56dc88386b361ec630d96824bd62570bd6ba03c995ae54015b51"
INVENTORY_SHA = "f653652d1f00740acde492e72b197308957749fe10843e707f77723920cefc6d"
PDF_SHA = "7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1"
PATHS = {
    "review": PROJECT / "validacao/slides-review-v2.json",
    "inventory": PROJECT / "validacao/slides-inventory-v2.json",
    "peer": PROJECT / "planejamento/revisao-hierarquia-contraste-funcao-v1.json",
    "correction": PROJECT / "planejamento/revisao-hierarquia-contraste-funcao-v1-evidencias/retificacao-capa.json",
    "catalog": SKILL / "references/review-criteria.json",
    "gate": SKILL / "scripts/review_slides.py",
}
SHA = re.compile(r"^[0-9a-f]{64}$")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(file):
    return hashlib.sha256(Path(file).read_bytes()).hexdigest()


def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()


def no_duplicate_keys(items):
    result = {}
    for key, value in items:
        require(key not in result, f"Chave JSON duplicada: {key}")
        result[key] = value
    return result


def parse(value):
    return json.loads(value, object_pairs_hook=no_duplicate_keys)


def pair(judgment):
    return f"{judgment['unit']}/{judgment['criterion']}"


def expected_pairs():
    return {f"S{number:03d}/{criterion}" for number in range(1, 46) for criterion in CRITERIA}


class Snapshot:
    def __init__(self):
        self.files = {}

    def add(self, file, expected=None):
        file = Path(file).resolve()
        require(file.is_file(), f"Arquivo ausente: {file}")
        actual = self.files.setdefault(str(file), digest(file))
        require(expected is None or actual == expected, f"Hash divergente: {file}")
        return actual

    def reference(self, record, base):
        require(isinstance(record, dict), "Referência deve ser objeto.")
        require(isinstance(record.get("path"), str) and record["path"].strip(), "Referência sem path.")
        require(bool(SHA.fullmatch(record.get("sha256", ""))), "Referência sem SHA256 válido.")
        file = (Path(base) / record["path"]).resolve()
        self.add(file, record["sha256"])
        return file

    def verify(self):
        for file, expected in self.files.items():
            require(digest(file) == expected, f"Entrada mudou durante a operação: {file}")


def validate_peer(peer):
    judgments = peer.get("judgments", [])
    keys = [pair(item) for item in judgments]
    require(len(keys) == 135 and set(keys) == expected_pairs(), "Parecer deve conter exatamente 135 pares únicos V01/V03/V05.")
    require(Counter(item["status"] for item in judgments) == Counter(PASS=132, FAIL=2, UNKNOWN=1), "Não converter estados do parecer: são 132 PASS, 2 FAIL e 1 UNKNOWN.")
    require({pair(item) for item in judgments if item["status"] == "FAIL"} == {"S032/V03", "S033/V03"}, "FAIL não corresponde ao parecer examinado.")
    require({pair(item) for item in judgments if item["status"] == "UNKNOWN"} == {"S001/V05"}, "Preservar a retificação UNKNOWN da capa.")
    for item in judgments:
        require(isinstance(item.get("reason"), str) and item["reason"].strip(), f"Razão ausente: {pair(item)}")
        require(item.get("na_condition") is None and len(item.get("evidence", [])) >= 5, f"Evidência/condição inválida: {pair(item)}")
        for evidence in item["evidence"]:
            require(isinstance(evidence.get("locator"), str) and evidence["locator"].strip(), f"Localizador ausente: {pair(item)}")
    return {pair(item): item for item in judgments}


def merge(review, peer):
    transfers = validate_peer(peer)
    require(len(review.get("judgments", [])) == 545, "Registro de entrada deve conter 545 juízos.")
    require(Counter(item["status"] for item in review["judgments"]) == Counter(PASS=225, UNKNOWN=320), "Registro inicial mudou: esperados 225 PASS e 320 UNKNOWN.")
    result, changed = deepcopy(review), set()
    for index, original in enumerate(review["judgments"]):
        key = pair(original)
        if key not in transfers:
            continue
        require(original["status"] == "UNKNOWN" and original["reason"] == "" and original["evidence"] == [] and original["na_condition"] is None, f"Alvo já preenchido; não sobrescrever: {key}")
        require(key not in changed, f"Par duplicado no canônico: {key}")
        result["judgments"][index] = deepcopy(transfers[key])
        changed.add(key)
    require(changed == expected_pairs(), "Registro não contém exatamente todos os alvos autorizados.")
    require(Counter(item["status"] for item in result["judgments"]) == Counter(PASS=357, FAIL=2, UNKNOWN=186), "Contagens finais inesperadas.")
    return result


def judgment_spans(text):
    """Localiza objetos sem reserializar o resto do arquivo canônico."""
    decoder = json.JSONDecoder()
    whitespace = lambda index: index + len(text[index:]) - len(text[index:].lstrip())
    index = whitespace(0)
    require(text[index] == "{", "Registro deve ser objeto JSON.")
    index = whitespace(index + 1)
    while text[index] != "}":
        key, index = decoder.raw_decode(text, index)
        index = whitespace(index)
        require(text[index] == ":", "Propriedade JSON inválida.")
        index = whitespace(index + 1)
        if key == "judgments":
            require(text[index] == "[", "judgments deve ser array.")
            spans, index = [], whitespace(index + 1)
            while text[index] != "]":
                value, end = decoder.raw_decode(text, index)
                spans.append((index, end, value))
                index = whitespace(end)
                if text[index] == ",":
                    index = whitespace(index + 1)
                else:
                    require(text[index] == "]", "Separador de julgamento inválido.")
            return spans
        _, index = decoder.raw_decode(text, index)
        index = whitespace(index)
        if text[index] == ",":
            index = whitespace(index + 1)
        else:
            require(text[index] == "}", "Separador de propriedade inválido.")
    raise ValueError("judgments ausente.")


def splice_candidate(original_bytes, peer):
    text = original_bytes.decode()
    original = parse(text)
    merged = merge(original, peer)
    transfers = validate_peer(peer)
    spans = judgment_spans(text)
    for start, end, item in reversed(spans):
        if pair(item) in transfers:
            indentation = re.search(r"[^\n]*$", text[:start]).group()
            require(not indentation.strip(), "Objeto de julgamento deve iniciar em linha própria.")
            replacement = json.dumps(transfers[pair(item)], ensure_ascii=False, indent=2).replace("\n", "\n" + indentation)
            text = text[:start] + replacement + text[end:]
    require(parse(text) == merged, "Candidato contém mudança além dos 135 pares.")
    untouched = [(pair(item), original_bytes.decode()[start:end]) for start, end, item in spans if pair(item) not in transfers]
    new_untouched = [(pair(item), text[start:end]) for start, end, item in judgment_spans(text) if pair(item) not in transfers]
    require(untouched == new_untouched, "Bytes de juízos fora do escopo foram alterados.")
    return text.encode(), merged


def validate_inputs(paths, expected_review, expected_peer, expected_inventory, expected_pdf):
    snapshot = Snapshot()
    for name, file in paths.items():
        snapshot.add(file)
    require(digest(paths["review"]) == expected_review, "Hash do canônico mudou; reconciliação manual necessária.")
    require(digest(paths["peer"]) == expected_peer, "Hash do parecer examinado diverge.")
    require(digest(paths["inventory"]) == expected_inventory, "Inventário mudou.")
    review, inventory, peer, correction = [parse(paths[name].read_bytes()) for name in ("review", "inventory", "peer", "correction")]
    require(review["inventory_sha256"] == expected_inventory and review["catalog_sha256"] == digest(paths["catalog"]), "Vínculos de catálogo/inventário divergentes.")
    require(peer["inventory"]["sha256"] == expected_inventory and peer["catalog"]["sha256"] == review["catalog_sha256"], "Parecer pertence a outro inventário/catálogo.")
    require(inventory["pdf"]["sha256"] == expected_pdf and peer["pdf"]["sha256"] == expected_pdf and inventory["pdf"]["page_count"] == 45, "PDF diferente do examinado.")
    snapshot.reference(inventory["pdf"], paths["inventory"].parent)
    snapshot.reference(peer["pdf"], paths["peer"].parent)
    require(len(inventory["source_files"]) == 210 and len(inventory["slides"]) == 45, "Inventário não corresponde aos 210 insumos/45 telas congelados.")
    for record in inventory["source_files"]:
        snapshot.reference(record, paths["inventory"].parent)
    measured_path = snapshot.reference(peer["measurements"], paths["peer"].parent)
    measured = parse(measured_path.read_bytes())
    require(len(measured["source_files"]) == 211 and measured["inventory"]["sha256"] == expected_inventory, "Medição não corresponde aos 211 insumos examinados.")
    require(measured["errors"] == [] and measured["external"] == [], "Medição com erros/recursos externos.")
    for record in measured["source_files"]:
        snapshot.reference(record, measured_path.parent)
    for number, (slide, measure) in enumerate(zip(inventory["slides"], measured["slides"], strict=True), 1):
        require(slide["id"] == measure["id"] == number and slide["title"] == measure["title"], "Título/ID da medição mudou.")
        for media in ("image", "pdf_image"):
            require(slide[media]["sha256"] == measure[media]["sha256"], f"Imagem mudou: {number}/{media}")
            snapshot.reference(slide[media], paths["inventory"].parent)
            snapshot.reference(measure[media], measured_path.parent)
    imported = validate_peer(peer)
    for item in peer["judgments"]:
        for evidence in item["evidence"]:
            snapshot.reference(evidence, paths["peer"].parent)
    terminal = correction["judgments"][0]
    require(len(correction["judgments"]) == 1 and pair(terminal) == "S001/V05" and terminal["status"] == "UNKNOWN", "Retificação da capa mudou.")
    require(imported["S001/V05"]["reason"] == terminal["reason"], "Razão da capa não conserva a retificação.")
    require(any(Path(e["path"]).resolve() == paths["correction"].resolve() and e["sha256"] == digest(paths["correction"]) for e in imported["S001/V05"]["evidence"]), "Retificação não está vinculada como evidência durável.")
    snapshot.verify()
    return snapshot, review, peer


def assert_expected_rejection(report):
    require(report["accepted"] is False and report["decision"] == "REJECTED_RECORD", "Não há aprovação integral neste pacote.")
    require(report["coverage"]["statuses"] == {"PASS": 357, "FAIL": 2, "UNKNOWN": 186}, "Gate deve expor 2 FAIL e 186 UNKNOWN, não aprovar razões preenchidas.")
    require(report["coverage"]["recorded_judgments"] == report["coverage"]["unique_expected_pairs"] == 545, "Cobertura integral inválida.")
    allowed = re.compile(r"^S\d{3}/(?:V01|V03|V05|C0[1-4]): (?:julgamento bloqueante (?:FAIL|UNKNOWN)|reason localizada obrigatória|evidência obrigatória, inclusive para NA)$|^deck/G0[1-5]: (?:julgamento bloqueante UNKNOWN|reason localizada obrigatória|evidência obrigatória, inclusive para NA)$")
    unexpected = [error for error in report["errors"] if not allowed.fullmatch(error)]
    require(not unexpected, f"Gate encontrou falha de integridade não prevista: {unexpected[:3]}")


def prepare(paths, output, expected_review, expected_peer, expected_inventory=INVENTORY_SHA, expected_pdf=PDF_SHA):
    output = Path(output).resolve()
    require(not output.exists() and not output.is_symlink(), "Pasta de candidato já existe; não sobrescrever.")
    snapshot, review, peer = validate_inputs(paths, expected_review, expected_peer, expected_inventory, expected_pdf)
    snapshot.add(__file__)
    original = paths["review"].read_bytes()
    candidate, merged = splice_candidate(original, peer)
    snapshot.verify()
    output.mkdir(parents=True)
    files = {name: output / f"{name}.json" for name in ("review-original", "proposta-review", "pares-importados", "gate-diagnostico", "recibo", "execucao")}
    files["review-original"].write_bytes(original)
    files["proposta-review"].write_bytes(candidate)
    files["pares-importados"].write_bytes(json_bytes(peer["judgments"]))
    command = [sys.executable, str(paths["gate"]), "gate", "--inventory", str(paths["inventory"]), "--review", str(files["proposta-review"]), "--catalog", str(paths["catalog"]), "--report", str(files["gate-diagnostico"])]
    run = subprocess.run(command, capture_output=True, text=True, check=False)
    require(run.returncode == 1 and not run.stderr.strip(), f"Gate não terminou com rejeição diagnóstica normal: {run.stderr}")
    gate = parse(files["gate-diagnostico"].read_bytes())
    assert_expected_rejection(gate)
    snapshot.verify()
    require(paths["review"].read_bytes() == original, "Canônico mudou durante preparação.")
    receipt = {
        "schema_version": 1, "created_at": datetime.now(timezone.utc).isoformat(),
        "state": "MECHANICAL_PROPOSAL_ONLY_NOT_APPLIED_NOT_ACCEPTED",
        "original_review": {"path": str(paths["review"]), "sha256": expected_review},
        "peer": {"path": str(paths["peer"]), "sha256": expected_peer},
        "inventory_sha256": expected_inventory, "pdf_sha256": expected_pdf,
        "candidate": {"path": str(files["proposta-review"]), "sha256": digest(files["proposta-review"])},
        "copied_judgments": {"path": str(files["pares-importados"]), "sha256": digest(files["pares-importados"])},
        "gate": {"path": str(files["gate-diagnostico"]), "sha256": digest(files["gate-diagnostico"]), "decision": gate["decision"], "statuses": gate["coverage"]["statuses"], "errors": len(gate["errors"])},
        "scope": {"pairs": sorted(expected_pairs()), "count": 135, "preserved_other_judgments_exact_bytes": 410, "preserved_135_peer_objects_exact_values": True, "canonical_unchanged": True},
        "evidence_references_verified": sum(len(item["evidence"]) for item in peer["judgments"]),
        "snapshot": [{"path": file, "sha256": sha} for file, sha in sorted(snapshot.files.items())],
        "limits": ["Cópia de julgamentos já examinados, não nova revisão nem votação.", "O UNKNOWN da capa e os dois FAIL de contraste são conservados, não convertidos em PASS.", "Os outros 410 objetos de julgamento conservam seus bytes; nenhum conteúdo/runtime ou canônico foi editado.", "Gate rejeitado: 357 PASS, 2 FAIL e 186 UNKNOWN. A existência de razão/evidência não converte estado."]}
    files["recibo"].write_bytes(json_bytes(receipt))
    files["execucao"].write_bytes(json_bytes({"command": command, "returncode": run.returncode, "stderr": run.stderr, "receipt_sha256": digest(files["recibo"]), "canonical_before_sha256": expected_review, "canonical_after_sha256": digest(paths["review"])}))
    return {"prepared": True, "applied": False, "directory": str(output), "candidate_sha256": digest(files["proposta-review"]), "receipt_sha256": digest(files["recibo"]), "statuses": gate["coverage"]["statuses"]}


def apply(paths, output, candidate_sha, expected_review, receipt_sha):
    """Somente chamada explícita futura; testes usam cópias temporárias."""
    output = Path(output).resolve()
    candidate_file, receipt_file = output / "proposta-review.json", output / "recibo.json"
    require(digest(candidate_file) == candidate_sha and digest(receipt_file) == receipt_sha, "Hash explícito do candidato/recibo diverge.")
    receipt = parse(receipt_file.read_bytes())
    require(receipt["state"] == "MECHANICAL_PROPOSAL_ONLY_NOT_APPLIED_NOT_ACCEPTED", "Recibo não é proposta íntegra.")
    require(receipt["original_review"]["sha256"] == expected_review and receipt["candidate"]["sha256"] == candidate_sha, "Vínculo do candidato ou canônico divergente.")
    snapshot, _, peer = validate_inputs(paths, expected_review, receipt["peer"]["sha256"], receipt["inventory_sha256"], receipt["pdf_sha256"])
    for record in receipt["snapshot"]:
        snapshot.reference(record, output)
    original = paths["review"].read_bytes()
    expected, _ = splice_candidate(original, peer)
    require(candidate_file.read_bytes() == expected, "Candidato contém modificação além dos juízos examinados.")
    gate_file = snapshot.reference(receipt["gate"], output)
    assert_expected_rejection(parse(gate_file.read_bytes()))
    snapshot.verify()
    require(digest(paths["review"]) == expected_review, "Canônico mudou antes da escrita.")
    paths["review"].write_bytes(expected)
    return {"applied": True, "sha256": digest(paths["review"]), "decision": "REJECTED_RECORD", "statuses": {"PASS": 357, "FAIL": 2, "UNKNOWN": 186}}


def sha_argument(value):
    if not SHA.fullmatch(value):
        raise argparse.ArgumentTypeError("Exige SHA256 hexadecimal minúsculo de 64 caracteres.")
    return value


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    preparer = commands.add_parser("prepare")
    preparer.add_argument("--expected-review-sha256", type=sha_argument, required=True)
    preparer.add_argument("--expected-peer-sha256", type=sha_argument, required=True)
    preparer.add_argument("--output", type=Path, default=PACKAGE / "candidato")
    applier = commands.add_parser("apply")
    applier.add_argument("--candidate-sha256", type=sha_argument, required=True)
    applier.add_argument("--expected-review-sha256", type=sha_argument, required=True)
    applier.add_argument("--receipt-sha256", type=sha_argument, required=True)
    applier.add_argument("--output", type=Path, default=PACKAGE / "candidato")
    args = parser.parse_args(argv)
    try:
        result = (prepare(PATHS, args.output, args.expected_review_sha256, args.expected_peer_sha256) if args.command == "prepare" else apply(PATHS, args.output, args.candidate_sha256, args.expected_review_sha256, args.receipt_sha256))
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (ValueError, OSError, KeyError, TypeError, json.JSONDecodeError) as error:
        print(f"BLOQUEADO: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
