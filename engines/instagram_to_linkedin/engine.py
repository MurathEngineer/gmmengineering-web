"""Main orchestrator and CLI for Instagram (@gmm.engineering) -> LinkedIn (/in/gmmengineering/)."""

from __future__ import annotations

import argparse
import json
import logging
import signal
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .config import EngineConfig
from .instagram_source import InstagramSourceError, fetch_instagram_posts
from .linkedin_publisher import LinkedInPublishError, LinkedInPublisher
from .state_store import StateStore


def setup_logger(log_file: Path) -> logging.Logger:
    log_file.parent.mkdir(parents=True, exist_ok=True)
    logger = logging.getLogger("gmm.social_sync")
    logger.setLevel(logging.INFO)
    if not logger.handlers:
        fmt = logging.Formatter("%(asctime)s | %(levelname)s | %(message)s")
        sh = logging.StreamHandler(sys.stdout)
        sh.setFormatter(fmt)
        fh = logging.FileHandler(log_file, encoding="utf-8")
        fh.setFormatter(fmt)
        logger.addHandler(sh)
        logger.addHandler(fh)
    return logger


def run_sync_cycle(config: EngineConfig, logger: logging.Logger | None = None) -> dict[str, Any]:
    log = logger or setup_logger(config.log_file)
    state = StateStore(config.state_file, cf_sync_url=config.cf_sync_url, cf_sync_secret=config.cf_sync_secret)
    publisher = LinkedInPublisher(config)

    summary: dict[str, Any] = {
        "timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "source_mode": config.source_mode,
        "resolved_source": None,
        "dry_run": config.dry_run,
        "fetched": 0,
        "published": 0,
        "skipped_already_published": 0,
        "skipped_filtered": 0,
        "errors": [],
        "results": [],
    }

    try:
        posts, resolved_source = fetch_instagram_posts(config, limit=max(10, config.max_posts_per_run * 3))
        summary["resolved_source"] = resolved_source
        summary["fetched"] = len(posts)
    except InstagramSourceError as exc:
        msg = str(exc)
        log.error("Instagram fetch failed: %s", msg)
        summary["errors"].append(msg)
        return summary

    published_this_run = 0
    for post in posts:
        if state.is_published(post.id):
            summary["skipped_already_published"] += 1
            continue

        if post.is_reel and not config.include_reels:
            summary["skipped_filtered"] += 1
            continue

        if published_this_run >= config.max_posts_per_run:
            break

        try:
            li_urn = publisher.publish(post)
            published_this_run += 1
            summary["published"] += 1
            summary["results"].append(
                {
                    "ig_id": post.id,
                    "media_type": post.media_type,
                    "linkedin_urn": li_urn,
                    "dry_run": config.dry_run,
                }
            )
            if config.dry_run:
                log.info("[DRY-RUN] Would publish IG %s (%s) -> LinkedIn %s", post.id, post.media_type, li_urn)
            else:
                state.mark_published(
                    ig_id=post.id,
                    permalink=post.permalink,
                    linkedin_urn=li_urn,
                    media_type=post.media_type,
                    source=post.source,
                )
                log.info("Published IG %s (%s) -> LinkedIn %s", post.id, post.media_type, li_urn)
        except LinkedInPublishError as exc:
            err = f"IG {post.id}: {exc}"
            log.error("LinkedIn publish failed: %s", err)
            summary["errors"].append(err)

    if not config.dry_run:
        state.mark_run()

    return summary


def create_queue_sample(config: EngineConfig) -> Path:
    config.queue_dir.mkdir(parents=True, exist_ok=True)
    sample_path = config.queue_dir / "_sample_ai4ll_post.json"
    sample = {
        "id": "gmm_sample_ai4ll_001",
        "caption": (
            "🛰️ AI4LL — Herkes İçin Yapay Zekâ başlıyor!\n\n"
            "GMM Engineering × SUBÜ YAZEM iş birliğiyle hazırladığımız ücretsiz uygulamalı "
            "yapay zekâ seminer serisi Sakarya YAZEM Oda 110-A'da. Gün, 15 Şubat 2027'den sonra duyurulacak.\n\n"
            "#AI4LL #GMMEngineering #SUBUYAZEM #YapayZeka"
        ),
        "media_type": "TEXT",
        "permalink": "https://www.instagram.com/gmm.engineering/",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "media": [],
    }
    sample_path.write_text(json.dumps(sample, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return sample_path


def print_status(config: EngineConfig) -> None:
    state = StateStore(config.state_file, cf_sync_url=config.cf_sync_url, cf_sync_secret=config.cf_sync_secret)
    status = {
        "ig_username": config.ig_username,
        "linkedin_profile_url": config.linkedin_profile_url,
        "source_mode": config.source_mode,
        "auth_ready": {
            "instagram_graph_api": bool(config.ig_access_token and config.ig_user_id),
            "instagram_web_session": bool(config.ig_session_id),
            "instagram_queue_dir": str(config.queue_dir),
            "linkedin_access_token": bool(config.linkedin_access_token),
            "linkedin_author_urn": config.linkedin_author_urn or "(auto via /v2/userinfo)",
            "cloudflare_state_sync": bool(config.cf_sync_url and config.cf_sync_secret),
        },
        "published_count": state.published_count,
        "last_run_utc": state.last_run_utc,
    }
    print(json.dumps(status, indent=2, ensure_ascii=False))


def run_cli(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="gmm-social-sync",
        description="Sync Instagram (@gmm.engineering) posts to LinkedIn (/in/gmmengineering/).",
    )
    mode_group = parser.add_mutually_exclusive_group()
    mode_group.add_argument("--once", action="store_true", help="Run a single sync cycle and exit (default).")
    mode_group.add_argument("--watch", action="store_true", help="Run continuously, polling Instagram at intervals.")
    mode_group.add_argument("--status", action="store_true", help="Print engine configuration and auth readiness.")
    mode_group.add_argument("--queue-sample", action="store_true", help="Create a sample queue JSON file in queue/.")

    parser.add_argument("--dry-run", action="store_true", help="Preview posts without publishing to LinkedIn.")
    parser.add_argument("--source", choices=["auto", "graph_api", "session", "queue"], help="Override source mode.")
    parser.add_argument("--max-posts", type=int, help="Max posts to publish per cycle.")
    parser.add_argument("--interval", type=int, help="Poll interval in seconds for --watch mode.")
    parser.add_argument("--json", action="store_true", help="Print machine-readable JSON summary.")
    args = parser.parse_args(argv)

    config = EngineConfig.from_env()
    if args.dry_run:
        config.dry_run = True
    if args.source:
        config.source_mode = args.source
    if args.max_posts:
        config.max_posts_per_run = max(1, args.max_posts)
    if args.interval:
        config.poll_interval_seconds = max(60, args.interval)

    if args.status:
        print_status(config)
        return 0

    if args.queue_sample:
        p = create_queue_sample(config)
        print(f"Sample queue item written to: {p}")
        return 0

    logger = setup_logger(config.log_file)

    if args.watch:
        stop_requested = False

        def _handle_signal(_sig: int, _frame: Any) -> None:
            nonlocal stop_requested
            stop_requested = True

        signal.signal(signal.SIGINT, _handle_signal)
        signal.signal(signal.SIGTERM, _handle_signal)

        logger.info(
            "Starting watch daemon (@%s -> %s, interval=%ss, dry_run=%s)",
            config.ig_username,
            config.linkedin_profile_url,
            config.poll_interval_seconds,
            config.dry_run,
        )
        while not stop_requested:
            run_sync_cycle(config, logger=logger)
            for _ in range(config.poll_interval_seconds):
                if stop_requested:
                    break
                time.sleep(1)
        logger.info("Watch daemon stopped cleanly.")
        return 0

    summary = run_sync_cycle(config, logger=logger)
    if args.json:
        print(json.dumps(summary, indent=2, ensure_ascii=False))
    return 1 if summary["errors"] and summary["published"] == 0 else 0
