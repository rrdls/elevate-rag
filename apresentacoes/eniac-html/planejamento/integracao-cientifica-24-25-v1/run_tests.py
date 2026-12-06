#!/usr/bin/env python3
"""Preserve the actual discriminator output and its source fingerprints."""
import hashlib
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

folder = Path(__file__).resolve().parent
result = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", str(folder), "-p", "test_helper.py", "-v"], text=True, capture_output=True)
log = result.stdout + result.stderr
(folder / "testes.log").write_text(log, encoding="utf-8")
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
receipt = {"status": "TESTS_PASSED_NOT_SCIENTIFIC_APPROVAL" if result.returncode == 0 else "TESTS_FAILED", "returncode": result.returncode, "executed_at": datetime.now(timezone.utc).isoformat(), "helper_sha256": sha(folder / "helper.py"), "tests_sha256": sha(folder / "test_helper.py"), "log_sha256": sha(folder / "testes.log"), "candidate_sha256": sha(folder / "candidato/review-v4.json"), "scope": "16 discriminadores reais; adulterações em memória/temporários, sem editar canônicos."}
(folder / "testes-recibo.json").write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps(receipt, ensure_ascii=False, indent=2))
sys.exit(result.returncode)
