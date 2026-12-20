"""Data models for Instagram posts normalized for LinkedIn publishing."""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class MediaItem:
    media_type: str  # IMAGE | VIDEO
    url: str = ""
    local_path: str = ""
    alt_text: str = ""


@dataclass
class InstagramPost:
    id: str
    caption: str
    media_type: str  # IMAGE | VIDEO | CAROUSEL_ALBUM | TEXT
    permalink: str
    timestamp: str
    media_product_type: str = "FEED"  # FEED | REELS | STORY
    items: list[MediaItem] = field(default_factory=list)
    source: str = "unknown"  # graph_api | session | queue

    @property
    def is_reel(self) -> bool:
        return self.media_product_type.upper() == "REELS"
