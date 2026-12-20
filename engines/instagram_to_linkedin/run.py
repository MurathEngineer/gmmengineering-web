#!/usr/bin/env python3
"""Direct entrypoint for GMM Engineering Instagram -> LinkedIn Sync Engine."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from engines.instagram_to_linkedin.engine import run_cli  # noqa: E402


if __name__ == "__main__":
    raise SystemExit(run_cli())
