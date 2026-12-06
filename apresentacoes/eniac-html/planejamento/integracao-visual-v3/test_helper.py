import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("visual_integration_v3", HERE / "helper.py")
helper = importlib.util.module_from_spec(spec)
spec.loader.exec_module(helper)


def fixture():
    criteria = ["T01", "T02", "T03", "V01", "V02", "V03", "V04", "V05", "C01", "C02", "C03", "C04"]
    review = {"schema_version": 1, "inventory_sha256": "a" * 64, "catalog_sha256": "b" * 64, "judgments": []}
    peer = {"judgments": []}
    for number in range(1, 46):
        for criterion in criteria:
            item = {"unit": f"S{number:03d}", "criterion": criterion, "status": "UNKNOWN", "reason": "", "evidence": [], "na_condition": None}
            if criterion in ("T01", "T02", "T03", "V02", "V04"):
                item.update(status="PASS", reason=f"Parecer existente {number}/{criterion}; não alterar.", evidence=[{"path": "/fixture/existing.png", "sha256": "c" * 64, "locator": "observação existente"}])
            review["judgments"].append(item)
            if criterion in helper.CRITERIA:
                status = "UNKNOWN" if (number, criterion) == (1, "V05") else "FAIL" if number in (32, 33) and criterion == "V03" else "PASS"
                peer["judgments"].append({**item, "status": status, "reason": f"Razão localizada da fixture {number}/{criterion}, estado {status}.", "evidence": [{"path": f"/fixture/{index}.json", "sha256": "d" * 64, "locator": f"/slides/{number - 1}/{criterion}/{index}"} for index in range(5)]})
    review["judgments"].extend({"unit": "deck", "criterion": f"G0{index}", "status": "UNKNOWN", "reason": "", "evidence": [], "na_condition": None} for index in range(1, 6))
    return review, peer


class IntegrationTests(unittest.TestCase):
    def test_exact_states_reasons_evidence_and_410_untouched_raw_objects(self):
        review, peer = fixture()
        original = json.dumps(review, ensure_ascii=False, indent=4).encode() + b"\n"
        candidate, parsed = helper.splice_candidate(original, peer)
        self.assertEqual(helper.Counter(item["status"] for item in parsed["judgments"]), helper.Counter(PASS=357, FAIL=2, UNKNOWN=186))
        transfers = {helper.pair(item): item for item in peer["judgments"]}
        for before, after in zip(review["judgments"], parsed["judgments"], strict=True):
            self.assertEqual(after, transfers.get(helper.pair(before), before))
        old = [(helper.pair(item), original.decode()[start:end]) for start, end, item in helper.judgment_spans(original.decode()) if helper.pair(item) not in transfers]
        new = [(helper.pair(item), candidate.decode()[start:end]) for start, end, item in helper.judgment_spans(candidate.decode()) if helper.pair(item) not in transfers]
        self.assertEqual(len(old), 410)
        self.assertEqual(old, new)
        self.assertEqual(review["judgments"][3]["status"], "UNKNOWN", "Não mutar entrada.")

    def test_missing_duplicate_wrong_scope_and_missing_evidence_block(self):
        review, peer = fixture()
        for mutate in (lambda p: p["judgments"].pop(), lambda p: p["judgments"].append(p["judgments"][0]), lambda p: p["judgments"][0].update(criterion="C01"), lambda p: p["judgments"][0].update(evidence=[]), lambda p: p["judgments"][0].update(reason="")):
            changed = helper.deepcopy(peer)
            mutate(changed)
            with self.assertRaises(ValueError):
                helper.merge(review, changed)

    def test_filled_unknown_target_not_overwritten(self):
        review, peer = fixture()
        review["judgments"][3]["reason"] = "Trabalho concorrente, ainda UNKNOWN."
        with self.assertRaisesRegex(ValueError, "Alvo já preenchido"):
            helper.merge(review, peer)

    def test_fail_and_unknown_never_promoted_by_filled_reasons(self):
        review, peer = fixture()
        for key in ("S032/V03", "S033/V03", "S001/V05"):
            changed = helper.deepcopy(peer)
            next(item for item in changed["judgments"] if helper.pair(item) == key)["status"] = "PASS"
            with self.assertRaisesRegex(ValueError, "Não converter estados"):
                helper.merge(review, changed)

    def test_changed_file_blocks_even_with_same_name(self):
        with tempfile.TemporaryDirectory() as directory:
            file = Path(directory) / "source.txt"
            file.write_text("original")
            snapshot = helper.Snapshot()
            snapshot.add(file)
            file.write_text("alterado")
            with self.assertRaisesRegex(ValueError, "Entrada mudou"):
                snapshot.verify()
            with self.assertRaisesRegex(ValueError, "Hash divergente"):
                helper.Snapshot().add(file, "0" * 64)

    def test_cli_requires_explicit_apply_hashes_and_valid_arguments(self):
        for args in (["apply"], ["apply", "--candidate-sha256", "x"], ["prepare"], ["prepare", "--expected-review-sha256", "a" * 64, "--expected-peer-sha256", "x"]):
            run = subprocess.run([sys.executable, str(HERE / "helper.py"), *args], capture_output=True, text=True)
            self.assertEqual(run.returncode, 2)

    def test_real_inputs_copied_canonical_prepare_gate_and_reject_tampered_apply(self):
        before = helper.PATHS["review"].read_bytes()
        self.assertEqual(helper.digest(helper.PATHS["review"]), helper.BASE_SHA)
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            paths = dict(helper.PATHS)
            paths["review"] = base / "copied-canonical.json"
            paths["review"].write_bytes(before)
            out = base / "proposal"
            result = helper.prepare(paths, out, helper.BASE_SHA, helper.PEER_SHA)
            self.assertFalse(result["applied"])
            gate = helper.parse((out / "gate-diagnostico.json").read_bytes())
            self.assertEqual(gate["coverage"]["statuses"], {"PASS": 357, "FAIL": 2, "UNKNOWN": 186})
            self.assertEqual(gate["decision"], "REJECTED_RECORD")
            self.assertEqual(len(gate["errors"]), 558)
            with self.assertRaisesRegex(ValueError, "já existe"):
                helper.prepare(paths, out, helper.BASE_SHA, helper.PEER_SHA)
            with self.assertRaisesRegex(ValueError, "Hash explícito"):
                helper.apply(paths, out, "0" * 64, helper.BASE_SHA, result["receipt_sha256"])
            candidate_file, receipt_file = out / "proposta-review.json", out / "recibo.json"
            candidate = helper.parse(candidate_file.read_bytes())
            next(item for item in candidate["judgments"] if helper.pair(item) == "S032/V03")["status"] = "PASS"
            candidate_file.write_bytes(helper.json_bytes(candidate))
            receipt = helper.parse(receipt_file.read_bytes())
            receipt["candidate"]["sha256"] = helper.digest(candidate_file)
            receipt_file.write_bytes(helper.json_bytes(receipt))
            with self.assertRaisesRegex(ValueError, "além dos juízos"):
                helper.apply(paths, out, helper.digest(candidate_file), helper.BASE_SHA, helper.digest(receipt_file))
            self.assertEqual(paths["review"].read_bytes(), before)
        self.assertEqual(helper.PATHS["review"].read_bytes(), before)


if __name__ == "__main__":
    unittest.main()
