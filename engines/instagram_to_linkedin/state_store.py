"""Idempotent state store (local JSON + optional Cloudflare Worker KV sync)."""

from __future__ import annotations

import json
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


class StateStore:
    def __init__(self, state_file: Path, cf_sync_url: str = "", cf_sync_secret: str = "") -> None:
        self.state_file = state_file
        self.cf_sync_url = cf_sync_url.rstrip("/")
        self.cf_sync_secret = cf_sync_secret
        self._data: dict[str, Any] = {"published": {}, "last_run_utc": None}
        self.load()

    def load(self) -> None:
        if self.state_file.is_file():
            try:
                loaded = json.loads(self.state_file.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    self._data = {
                        "published": loaded.get("published", {}),
                        "last_run_utc": loaded.get("last_run_utc"),
                    }
            except json.JSONDecodeError:
                pass

        if self.cf_sync_url and self.cf_sync_secret:
            try:
                req = urllib.request.Request(
                    f"{self.cf_sync_url}/state",
                    headers={"X-Social-Sync-Secret": self.cf_sync_secret},
                    method="GET",
                )
                with urllib.request.urlopen(req, timeout=10) as resp:
                    remote = json.loads(resp.read().decode("utf-8"))
                remote_pub = remote.get("published", {})
                if isinstance(remote_pub, dict):
                    self._data["published"].update(remote_pub)
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
                # Remote sync is best-effort; local JSON remains authoritative fallback.
                pass

    def is_published(self, ig_id: str) -> bool:
        entry = self._data["published"].get(str(ig_id))
        return isinstance(entry, dict) and entry.get("status") == "published"

    def mark_published(
        self,
        ig_id: str,
        permalink: str,
        linkedin_urn: str,
        media_type: str,
        source: str,
    ) -> None:
        now_utc = datetime.now(timezone.utc).isoformat()
        record = {
            "status": "published",
            "ig_id": str(ig_id),
            "permalink": permalink,
            "linkedin_urn": linkedin_urn,
            "media_type": media_type,
            "source": source,
            "published_at_utc": now_utc,
        }
        self._data["published"][str(ig_id)] = record
        self._data["last_run_utc"] = now_utc
        self.save()
        self._push_remote(record)

    def mark_run(self) -> None:
        self._data["last_run_utc"] = datetime.now(timezone.utc).isoformat()
        self.save()

    def save(self) -> None:
        self.state_file.parent.mkdir(parents=True, exist_ok=True)
        self.state_file.write_text(
            json.dumps(self._data, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )

    def _push_remote(self, record: dict[str, Any]) -> None:
        if not (self.cf_sync_url and self.cf_sync_secret):
            return
        try:
            body = json.dumps(record).encode("utf-8")
            req = urllib.request.Request(
                f"{self.cf_sync_url}/state",
                data=body,
                headers={
                    "Content-Type": "application/json",
                    "X-Social-Sync-Secret": self.cf_sync_secret,
                },
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=10):
                pass
        except (urllib.error.URLError, TimeoutError):
            pass

    @property
    def published_count(self) -> int:
        return sum(1 for v in self._data["published"].values() if isinstance(v, dict) and v.get("status") == "published")

    @property
    def last_run_utc(self) -> str | None:
        return self._data.get("last_run_utc")
