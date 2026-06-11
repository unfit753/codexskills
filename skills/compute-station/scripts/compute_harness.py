#!/usr/bin/env python3
from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path


def default_harness_root() -> Path:
    configured = os.environ.get("COMPUTE_HARNESS_ROOT")
    if configured:
        return Path(configured).expanduser()
    return Path.home() / "dev" / "compute_harness"


def main() -> int:
    harness_root = default_harness_root()
    venv_bin = harness_root / ".venv" / "bin" / "compute-harness"
    env = os.environ.copy()
    if venv_bin.exists():
        command = [str(venv_bin), *sys.argv[1:]]
    else:
        env["PYTHONPATH"] = str(harness_root / "src")
        command = [sys.executable, "-m", "compute_harness", *sys.argv[1:]]
    return subprocess.call(command, cwd=harness_root, env=env)


if __name__ == "__main__":
    raise SystemExit(main())
