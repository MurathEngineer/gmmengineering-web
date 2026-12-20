"""Hybrid Instagram post reader:
1. Primary: Official Instagram Graph API (graph.facebook.com / graph.instagram.com)
2. Secondary: Authenticated Web Session (IG_SESSION_ID cookie, for local PC use)
3. Fallback: Local / Google Drive synced queue directory (queue/*.json)
"""

from __future__ import annotations

import json
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

from .config import EngineConfig
from .models import InstagramPost, MediaItem


class InstagramSourceError(RuntimeError):
    """Raised when an Instagram source fails."""


def _http_get_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> dict[str, Any]:
    req = urllib.request.Request(url, headers=headers or {}, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise InstagramSourceError(f"HTTP {exc.code} from Instagram: {body[:400]}") from exc
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        raise InstagramSourceError(f"Instagram request failed: {exc}") from exc


def parse_graph_media_item(raw: dict[str, Any]) -> InstagramPost:
    media_type = str(raw.get("media_type") or "IMAGE").upper()
    product_type = str(raw.get("media_product_type") or ("REELS" if media_type == "VIDEO" else "FEED")).upper()
    items: list[MediaItem] = []

    if media_type == "CAROUSEL_ALBUM":
        children = raw.get("children", {}).get("data", []) if isinstance(raw.get("children"), dict) else []
        for idx, child in enumerate(children, start=1):
            c_type = str(child.get("media_type") or "IMAGE").upper()
            c_url = str(child.get("media_url") or child.get("thumbnail_url") or "")
            if c_url:
                items.append(MediaItem(media_type=c_type, url=c_url, alt_text=f"Slide {idx}"))
    else:
        url = str(raw.get("media_url") or raw.get("thumbnail_url") or "")
        if url:
            items.append(MediaItem(media_type=media_type, url=url))

    return InstagramPost(
        id=str(raw["id"]),
        caption=str(raw.get("caption") or "").strip(),
        media_type=media_type,
        permalink=str(raw.get("permalink") or ""),
        timestamp=str(raw.get("timestamp") or ""),
        media_product_type=product_type,
        items=items,
        source="graph_api",
    )


def fetch_from_graph_api(config: EngineConfig, limit: int = 10) -> list[InstagramPost]:
    if not config.ig_access_token or not config.ig_user_id:
        raise InstagramSourceError("IG_ACCESS_TOKEN or IG_USER_ID is not configured.")

    fields = (
        "id,caption,media_type,media_product_type,media_url,thumbnail_url,"
        "permalink,timestamp,children{id,media_type,media_url,thumbnail_url}"
    )
    query = urllib.parse.urlencode(
        {
            "fields": fields,
            "limit": str(limit),
            "access_token": config.ig_access_token,
        }
    )
    url = f"{config.ig_graph_base_url}/{urllib.parse.quote(config.ig_user_id)}/media?{query}"
    payload = _http_get_json(url)
    rows = payload.get("data", [])
    posts = [parse_graph_media_item(r) for r in rows if r.get("id")]
    # Oldest-first among fetched window so chronological order is preserved on LinkedIn
    posts.sort(key=lambda p: p.timestamp)
    return posts


def fetch_from_web_session(config: EngineConfig, limit: int = 10) -> list[InstagramPost]:
    if not config.ig_session_id:
        raise InstagramSourceError("IG_SESSION_ID is not configured for session mode.")

    url = f"https://www.instagram.com/api/v1/users/web_profile_info/?username={urllib.parse.quote(config.ig_username)}"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "X-IG-App-ID": "936619743392459",
        "Cookie": f"sessionid={config.ig_session_id}",
        "Accept": "application/json",
    }
    payload = _http_get_json(url, headers=headers)
    edges = (
        payload.get("data", {})
        .get("user", {})
        .get("edge_owner_to_timeline_media", {})
        .get("edges", [])
    )
    posts: list[InstagramPost] = []
    for edge in edges[:limit]:
        node = edge.get("node", {})
        shortcode = node.get("shortcode", "")
        if not shortcode:
            continue
        cap_edges = node.get("edge_media_to_caption", {}).get("edges", [])
        caption = cap_edges[0].get("node", {}).get("text", "") if cap_edges else ""
        typename = node.get("__typename", "")
        items: list[MediaItem] = []

        if typename == "GraphSidecar":
            media_type = "CAROUSEL_ALBUM"
            sidecar = node.get("edge_sidecar_to_children", {}).get("edges", [])
            for idx, s_edge in enumerate(sidecar, start=1):
                s_node = s_edge.get("node", {})
                is_vid = bool(s_node.get("is_video"))
                m_url = s_node.get("video_url") if is_vid else s_node.get("display_url")
                if m_url:
                    items.append(MediaItem(media_type="VIDEO" if is_vid else "IMAGE", url=str(m_url), alt_text=f"Slide {idx}"))
        elif node.get("is_video"):
            media_type = "VIDEO"
            m_url = node.get("video_url") or node.get("display_url") or ""
            if m_url:
                items.append(MediaItem(media_type="VIDEO", url=str(m_url)))
        else:
            media_type = "IMAGE"
            m_url = node.get("display_url") or ""
            if m_url:
                items.append(MediaItem(media_type="IMAGE", url=str(m_url)))

        ts = str(node.get("taken_at_timestamp") or "")
        posts.append(
            InstagramPost(
                id=str(node.get("id") or shortcode),
                caption=caption.strip(),
                media_type=media_type,
                permalink=f"https://www.instagram.com/p/{shortcode}/",
                timestamp=ts,
                media_product_type="REELS" if node.get("product_type") == "clips" else "FEED",
                items=items,
                source="session",
            )
        )
    posts.sort(key=lambda p: p.timestamp)
    return posts


def fetch_from_queue(config: EngineConfig, limit: int = 10) -> list[InstagramPost]:
    queue_dir = config.queue_dir
    if not queue_dir.is_dir():
        return []

    posts: list[InstagramPost] = []
    for json_file in sorted(queue_dir.glob("*.json")):
        if json_file.name.startswith("_") or json_file.name.endswith(".done.json"):
            continue
        try:
            raw = json.loads(json_file.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            continue

        post_id = str(raw.get("id") or json_file.stem)
        caption = str(raw.get("caption") or "").strip()
        permalink = str(raw.get("permalink") or f"https://www.instagram.com/{config.ig_username}/")
        timestamp = str(raw.get("timestamp") or "")
        media_product_type = str(raw.get("media_product_type") or "FEED").upper()

        raw_media = raw.get("media") or raw.get("items") or []
        items: list[MediaItem] = []
        for idx, entry in enumerate(raw_media, start=1):
            if isinstance(entry, str):
                p = Path(entry)
                if not p.is_absolute():
                    p = (json_file.parent / p).resolve()
                ext = p.suffix.lower()
                m_type = "VIDEO" if ext in {".mp4", ".mov", ".m4v"} else "IMAGE"
                if entry.startswith("http://") or entry.startswith("https://"):
                    items.append(MediaItem(media_type=m_type, url=entry, alt_text=f"Slide {idx}"))
                else:
                    items.append(MediaItem(media_type=m_type, local_path=str(p), alt_text=f"Slide {idx}"))
            elif isinstance(entry, dict):
                m_type = str(entry.get("media_type") or "IMAGE").upper()
                l_path = str(entry.get("local_path") or "")
                if l_path and not Path(l_path).is_absolute():
                    l_path = str((json_file.parent / l_path).resolve())
                items.append(
                    MediaItem(
                        media_type=m_type,
                        url=str(entry.get("url") or ""),
                        local_path=l_path,
                        alt_text=str(entry.get("alt_text") or f"Slide {idx}"),
                    )
                )

        if len(items) > 1 and all(i.media_type == "IMAGE" for i in items):
            media_type = "CAROUSEL_ALBUM"
        elif items:
            media_type = items[0].media_type
        else:
            media_type = str(raw.get("media_type") or "TEXT").upper()

        posts.append(
            InstagramPost(
                id=post_id,
                caption=caption,
                media_type=media_type,
                permalink=permalink,
                timestamp=timestamp,
                media_product_type=media_product_type,
                items=items,
                source="queue",
            )
        )
        if len(posts) >= limit:
            break
    return posts


def fetch_instagram_posts(config: EngineConfig, limit: int = 10) -> tuple[list[InstagramPost], str]:
    """Fetch Instagram posts using configured mode or auto fallback chain."""
    mode = config.source_mode
    errors: list[str] = []

    if mode in {"auto", "graph_api"} and config.ig_access_token and config.ig_user_id:
        try:
            return fetch_from_graph_api(config, limit=limit), "graph_api"
        except InstagramSourceError as exc:
            errors.append(f"graph_api: {exc}")
            if mode == "graph_api":
                raise

    if mode in {"auto", "session"} and config.ig_session_id:
        try:
            return fetch_from_web_session(config, limit=limit), "session"
        except InstagramSourceError as exc:
            errors.append(f"session: {exc}")
            if mode == "session":
                raise

    if mode in {"auto", "queue"}:
        queue_posts = fetch_from_queue(config, limit=limit)
        if queue_posts or mode == "queue":
            return queue_posts, "queue"

    if errors:
        raise InstagramSourceError(" | ".join(errors))
    raise InstagramSourceError(
        "No Instagram source configured. Set IG_ACCESS_TOKEN + IG_USER_ID (recommended), "
        "IG_SESSION_ID, or add JSON+media files to queue/."
    )
