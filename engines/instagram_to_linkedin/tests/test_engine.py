"""Unit tests for GMM Engineering Instagram -> LinkedIn Sync Engine."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

REPO_ROOT = Path(__file__).resolve().parents[3]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from engines.instagram_to_linkedin.config import EngineConfig  # noqa: E402
from engines.instagram_to_linkedin.engine import run_sync_cycle  # noqa: E402
from engines.instagram_to_linkedin.instagram_source import (  # noqa: E402
    fetch_from_queue,
    parse_graph_media_item,
)
from engines.instagram_to_linkedin.linkedin_publisher import (  # noqa: E402
    LinkedInPublisher,
    format_caption_for_linkedin,
)
from engines.instagram_to_linkedin.models import InstagramPost, MediaItem  # noqa: E402
from engines.instagram_to_linkedin.state_store import StateStore  # noqa: E402


class TestInstagramToLinkedInEngine(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.base = Path(self.tmp.name)
        self.config = EngineConfig(
            engine_dir=self.base,
            state_file=self.base / "state" / "published_state.json",
            queue_dir=self.base / "queue",
            log_file=self.base / "logs" / "test.log",
            linkedin_access_token="test-token",
            linkedin_author_urn="urn:li:person:test123",
            source_mode="queue",
            dry_run=False,
        )

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_parse_graph_carousel_album(self) -> None:
        raw = {
            "id": "1789001",
            "caption": "AI4LL 5 Slide Carousel",
            "media_type": "CAROUSEL_ALBUM",
            "media_product_type": "FEED",
            "permalink": "https://www.instagram.com/p/ABC123/",
            "timestamp": "2026-12-17T10:00:00+0000",
            "children": {
                "data": [
                    {"id": "c1", "media_type": "IMAGE", "media_url": "https://cdn.example/1.png"},
                    {"id": "c2", "media_type": "IMAGE", "media_url": "https://cdn.example/2.png"},
                ]
            },
        }
        post = parse_graph_media_item(raw)
        self.assertEqual(post.id, "1789001")
        self.assertEqual(post.media_type, "CAROUSEL_ALBUM")
        self.assertEqual(len(post.items), 2)
        self.assertEqual(post.items[0].url, "https://cdn.example/1.png")

    def test_caption_formatting_and_truncation(self) -> None:
        long_caption = "A" * 3500
        post = InstagramPost(
            id="p1",
            caption=long_caption,
            media_type="IMAGE",
            permalink="https://www.instagram.com/p/XYZ/",
            timestamp="2026-12-17T10:00:00Z",
        )
        formatted = format_caption_for_linkedin(post, self.config)
        self.assertLessEqual(len(formatted), 3000)
        self.assertIn("https://www.instagram.com/p/XYZ/", formatted)

    def test_build_multiimage_payload_dry_run(self) -> None:
        pub = LinkedInPublisher(self.config)
        post = InstagramPost(
            id="p2",
            caption="Multi slide test",
            media_type="CAROUSEL_ALBUM",
            permalink="https://www.instagram.com/p/MULTI/",
            timestamp="2026-12-17T10:00:00Z",
            items=[
                MediaItem(media_type="IMAGE", url="https://cdn.example/1.png", alt_text="S1"),
                MediaItem(media_type="IMAGE", url="https://cdn.example/2.png", alt_text="S2"),
            ],
        )
        payload = pub.build_post_payload(post, author_urn="urn:li:person:test123", dry_run=True)
        self.assertEqual(payload["author"], "urn:li:person:test123")
        self.assertEqual(len(payload["content"]["multiImage"]["images"]), 2)

    def test_queue_sync_idempotency(self) -> None:
        self.config.queue_dir.mkdir(parents=True, exist_ok=True)
        img = self.config.queue_dir / "slide1.png"
        img.write_bytes(b"\x89PNG\r\n\x1a\nfake")
        (self.config.queue_dir / "01_post.json").write_text(
            json.dumps(
                {
                    "id": "ig_q_01",
                    "caption": "Hello LinkedIn from Queue",
                    "permalink": "https://www.instagram.com/p/QUEUE01/",
                    "media": ["slide1.png"],
                }
            ),
            encoding="utf-8",
        )

        posts = fetch_from_queue(self.config)
        self.assertEqual(len(posts), 1)
        self.assertEqual(posts[0].media_type, "IMAGE")

        with patch.object(LinkedInPublisher, "publish", return_value="urn:li:share:999") as mock_pub:
            res1 = run_sync_cycle(self.config)
            self.assertEqual(res1["published"], 1)
            self.assertEqual(mock_pub.call_count, 1)

            # Second run must skip already-published post
            res2 = run_sync_cycle(self.config)
            self.assertEqual(res2["published"], 0)
            self.assertEqual(res2["skipped_already_published"], 1)
            self.assertEqual(mock_pub.call_count, 1)

        store = StateStore(self.config.state_file)
        self.assertTrue(store.is_published("ig_q_01"))


if __name__ == "__main__":
    unittest.main()
