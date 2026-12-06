#!/usr/bin/env python3
"""Save exclusive, durable command receipts; never writes a canonical ledger."""

import subprocess
import sys
from datetime import datetime, timezone

import helper as h

commands = [
    [sys.executable, "-m", "unittest", "discover", "-s", str(h.PACKAGE), "-p", "test_helper.py", "-v"],
    [sys.executable, "-m", "unittest", "discover", "-s", str(h.ROOT / ".agents/skills/write-scientific-text/tests"), "-p", "test_*.py", "-v"],
    [sys.executable, str(h.PACKAGE / "helper.py"), "verify", "--expected-candidate-sha256", h.load(h.PACKAGE / "recibo.json")["proposed_review_sha256"]],
]
results = []
for command in commands:
    done = subprocess.run(command, cwd=h.ROOT, capture_output=True, text=True, check=False)
    results.append({"argv": command, "returncode": done.returncode, "stdout": done.stdout, "stderr": done.stderr})
    print(done.stderr or done.stdout, end="")
receipt = {"status": "COMMANDS_SUCCEEDED_NOT_SCIENTIFIC_APPROVAL" if all(r["returncode"] == 0 for r in results) else "COMMAND_FAILED", "created_utc": datetime.now(timezone.utc).isoformat(), "test_sha256": h.sha((h.PACKAGE / "test_helper.py").read_bytes()), "runner_sha256": h.sha((h.PACKAGE / "run_tests.py").read_bytes()), "helper_sha256": h.sha((h.PACKAGE / "helper.py").read_bytes()), "results": results}
h.save(h.PACKAGE / "testes-recibo.json", receipt)
sys.exit(0 if all(r["returncode"] == 0 for r in results) else 1)
