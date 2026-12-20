"""Configuration loader for GMM Engineering Instagram -> LinkedIn Sync Engine."""

from __future__ import annotations

import json
import os
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any


DEFAULT_ENGINE_DIR = Path(__file__).resolve().parent


def load_dotenv(dotenv_path: Path) -> None:
    """Load simple KEY=VALUE pairs from a .env file without overriding existing env."""
    if not dotenv_path.is_file():
        return
    for raw_line in dotenv_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


@dataclass
class EngineConfig:
    # Source: Instagram (@gmm.engineering)
    ig_username: str = "gmm.engineering"
    ig_user_id: str = ""
    ig_access_token: str = ""
    ig_graph_base_url: str = "https://graph.facebook.com/v22.0"
    ig_session_id: str = ""

    # Target: LinkedIn (/in/gmmengineering/)
    linkedin_profile_url: str = "https://www.linkedin.com/in/gmmengineering/"
    linkedin_access_token: str = ""
    linkedin_author_urn: str = ""
    linkedin_api_version: str = "202611"
    linkedin_visibility: str = "PUBLIC"

    # Engine behavior
    source_mode: str = "auto"  # auto | graph_api | session | queue
    poll_interval_seconds: int = 900
    max_posts_per_run: int = 3
    include_reels: bool = True
    include_permalink_footer: bool = True
    max_commentary_chars: int = 2900
    dry_run: bool = False

    # Paths & optional remote state sync (Cloudflare Worker KV)
    engine_dir: Path = field(default_factory=lambda: DEFAULT_ENGINE_DIR)
    state_file: Path = field(default_factory=lambda: DEFAULT_ENGINE_DIR / "state" / "published_state.json")
    queue_dir: Path = field(default_factory=lambda: DEFAULT_ENGINE_DIR / "queue")
    log_file: Path = field(default_factory=lambda: DEFAULT_ENGINE_DIR / "logs" / "social_sync.log")
    cf_sync_url: str = ""
    cf_sync_secret: str = ""

    @classmethod
    def from_env(cls, engine_dir: Path | None = None) -> "EngineConfig":
        base_dir = (engine_dir or DEFAULT_ENGINE_DIR).resolve()
        load_dotenv(base_dir / ".env")

        file_cfg: dict[str, Any] = {}
        cfg_json = base_dir / "config.json"
        if cfg_json.is_file():
            try:
                file_cfg = json.loads(cfg_json.read_text(encoding="utf-8"))
            except json.JSONDecodeError:
                file_cfg = {}

        def get_str(env_key: str, json_key: str, default: str = "") -> str:
            val = os.environ.get(env_key)
            if val is not None and val != "":
                return val.strip()
            jval = file_cfg.get(json_key)
            return str(jval).strip() if jval is not None else default

        def get_int(env_key: str, json_key: str, default: int) -> int:
            raw = get_str(env_key, json_key, "")
            if not raw:
                return default
            try:
                return int(raw)
            except ValueError:
                return default

        def get_bool(env_key: str, json_key: str, default: bool) -> bool:
            raw = get_str(env_key, json_key, "").lower()
            if not raw:
                return default
            return raw in {"1", "true", "yes", "on", "evet"}

        state_raw = get_str("SOCIAL_STATE_FILE", "state_file", "state/published_state.json")
        queue_raw = get_str("SOCIAL_QUEUE_DIR", "queue_dir", "queue")
        log_raw = get_str("SOCIAL_LOG_FILE", "log_file", "logs/social_sync.log")

        def resolve_path(raw: str) -> Path:
            p = Path(raw)
            return p if p.is_absolute() else (base_dir / p)

        return cls(
            ig_username=get_str("IG_USERNAME", "ig_username", "gmm.engineering"),
            ig_user_id=get_str("IG_USER_ID", "ig_user_id", ""),
            ig_access_token=get_str("IG_ACCESS_TOKEN", "ig_access_token", ""),
            ig_graph_base_url=get_str("IG_GRAPH_BASE_URL", "ig_graph_base_url", "https://graph.facebook.com/v22.0").rstrip("/"),
            ig_session_id=get_str("IG_SESSION_ID", "ig_session_id", ""),
            linkedin_profile_url=get_str("LINKEDIN_PROFILE_URL", "linkedin_profile_url", "https://www.linkedin.com/in/gmmengineering/"),
            linkedin_access_token=get_str("LINKEDIN_ACCESS_TOKEN", "linkedin_access_token", ""),
            linkedin_author_urn=get_str("LINKEDIN_AUTHOR_URN", "linkedin_author_urn", ""),
            linkedin_api_version=get_str("LINKEDIN_API_VERSION", "linkedin_api_version", "202611"),
            linkedin_visibility=get_str("LINKEDIN_VISIBILITY", "linkedin_visibility", "PUBLIC"),
            source_mode=get_str("SOCIAL_SOURCE_MODE", "source_mode", "auto").lower(),
            poll_interval_seconds=max(60, get_int("SOCIAL_POLL_INTERVAL", "poll_interval_seconds", 900)),
            max_posts_per_run=max(1, get_int("SOCIAL_MAX_POSTS_PER_RUN", "max_posts_per_run", 3)),
            include_reels=get_bool("SOCIAL_INCLUDE_REELS", "include_reels", True),
            include_permalink_footer=get_bool("SOCIAL_INCLUDE_FOOTER", "include_permalink_footer", True),
            max_commentary_chars=max(200, min(3000, get_int("LINKEDIN_MAX_CHARS", "max_commentary_chars", 2900))),
            dry_run=get_bool("SOCIAL_DRY_RUN", "dry_run", False),
            engine_dir=base_dir,
            state_file=resolve_path(state_raw),
            queue_dir=resolve_path(queue_raw),
            log_file=resolve_path(log_raw),
            cf_sync_url=get_str("CF_SYNC_URL", "cf_sync_url", "").rstrip("/"),
            cf_sync_secret=get_str("CF_SYNC_SECRET", "cf_sync_secret", ""),
        )
