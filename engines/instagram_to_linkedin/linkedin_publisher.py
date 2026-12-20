"""LinkedIn REST Posts / Images / MultiImage / Videos API publisher."""

from __future__ import annotations

import json
import mimetypes
import re
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

from .config import EngineConfig
from .models import InstagramPost, MediaItem


class LinkedInPublishError(RuntimeError):
    """Raised when LinkedIn API rejects a request."""


def format_caption_for_linkedin(post: InstagramPost, config: EngineConfig) -> str:
    """Adapt an Instagram caption cleanly for LinkedIn commentary (max 3000 chars)."""
    text = (post.caption or "").strip()
    # Replace IG-specific "link in bio" phrasing with direct website reference if needed
    text = re.sub(r"\s+\n", "\n", text)

    footer_parts: list[str] = []
    if config.include_permalink_footer:
        if post.permalink and "instagram.com/p/" in post.permalink or "instagram.com/reel/" in post.permalink:
            footer_parts.append(f"📸 Instagram (@{config.ig_username}): {post.permalink}")
        else:
            footer_parts.append(f"📸 @{config.ig_username} · https://gmmengineering.com")

    footer = ("\n\n" + "\n".join(footer_parts)) if footer_parts else ""
    max_body = max(100, config.max_commentary_chars - len(footer))
    if len(text) > max_body:
        text = text[: max_body - 1].rstrip() + "…"

    combined = f"{text}{footer}".strip()
    return combined[:3000]


def _load_media_bytes(item: MediaItem) -> tuple[bytes, str]:
    if item.local_path:
        p = Path(item.local_path)
        if not p.is_file():
            raise LinkedInPublishError(f"Local media file not found: {p}")
        ctype, _ = mimetypes.guess_type(str(p))
        return p.read_bytes(), ctype or "application/octet-stream"

    if item.url:
        req = urllib.request.Request(
            item.url,
            headers={"User-Agent": "GMM-SocialSync/1.0"},
            method="GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                ctype = resp.headers.get("Content-Type") or "application/octet-stream"
                return resp.read(), ctype
        except (urllib.error.URLError, TimeoutError) as exc:
            raise LinkedInPublishError(f"Failed downloading IG media {item.url}: {exc}") from exc

    raise LinkedInPublishError("MediaItem has neither local_path nor url.")


class LinkedInPublisher:
    def __init__(self, config: EngineConfig) -> None:
        self.config = config
        self._resolved_author_urn: str = config.linkedin_author_urn

    def _headers(self, content_type: str = "application/json") -> dict[str, str]:
        if not self.config.linkedin_access_token:
            raise LinkedInPublishError("LINKEDIN_ACCESS_TOKEN is not configured.")
        hdr = {
            "Authorization": f"Bearer {self.config.linkedin_access_token}",
            "Linkedin-Version": self.config.linkedin_api_version,
            "X-Restli-Protocol-Version": "2.0.0",
        }
        if content_type:
            hdr["Content-Type"] = content_type
        return hdr

    def resolve_author_urn(self) -> str:
        if self._resolved_author_urn:
            return self._resolved_author_urn

        req = urllib.request.Request(
            "https://api.linkedin.com/v2/userinfo",
            headers={"Authorization": f"Bearer {self.config.linkedin_access_token}"},
            method="GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            raise LinkedInPublishError(
                f"Failed to resolve LinkedIn author via /v2/userinfo (HTTP {exc.code}): {body[:300]}"
            ) from exc
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
            raise LinkedInPublishError(f"Failed to resolve LinkedIn author: {exc}") from exc

        sub = data.get("sub")
        if not sub:
            raise LinkedInPublishError("LinkedIn /v2/userinfo response missing 'sub' field; set LINKEDIN_AUTHOR_URN.")
        self._resolved_author_urn = f"urn:li:person:{sub}"
        return self._resolved_author_urn

    def _post_json(self, url: str, payload: dict[str, Any]) -> tuple[int, dict[str, str], dict[str, Any]]:
        body = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(url, data=body, headers=self._headers(), method="POST")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                raw = resp.read().decode("utf-8", errors="replace")
                parsed = json.loads(raw) if raw.strip() else {}
                headers = {k.lower(): v for k, v in resp.headers.items()}
                return resp.status, headers, parsed
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="replace")
            raise LinkedInPublishError(f"LinkedIn POST {url} -> HTTP {exc.code}: {err_body[:500]}") from exc
        except (urllib.error.URLError, TimeoutError) as exc:
            raise LinkedInPublishError(f"LinkedIn POST {url} network error: {exc}") from exc

    def _put_bytes(self, upload_url: str, data: bytes, content_type: str) -> str:
        req = urllib.request.Request(
            upload_url,
            data=data,
            headers={
                "Authorization": f"Bearer {self.config.linkedin_access_token}",
                "Content-Type": content_type,
            },
            method="PUT",
        )
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                return resp.headers.get("ETag", "").strip('"')
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="replace")
            raise LinkedInPublishError(f"LinkedIn PUT upload -> HTTP {exc.code}: {err_body[:400]}") from exc
        except (urllib.error.URLError, TimeoutError) as exc:
            raise LinkedInPublishError(f"LinkedIn PUT upload network error: {exc}") from exc

    def upload_image(self, author_urn: str, item: MediaItem) -> str:
        raw_bytes, ctype = _load_media_bytes(item)
        _, _, init_resp = self._post_json(
            "https://api.linkedin.com/rest/images?action=initializeUpload",
            {"initializeUploadRequest": {"owner": author_urn}},
        )
        val = init_resp.get("value", {})
        upload_url = val.get("uploadUrl")
        image_urn = val.get("image")
        if not upload_url or not image_urn:
            raise LinkedInPublishError(f"Invalid LinkedIn image initializeUpload response: {init_resp}")
        self._put_bytes(upload_url, raw_bytes, ctype)
        return str(image_urn)

    def upload_video(self, author_urn: str, item: MediaItem) -> str:
        raw_bytes, ctype = _load_media_bytes(item)
        total_size = len(raw_bytes)
        _, _, init_resp = self._post_json(
            "https://api.linkedin.com/rest/videos?action=initializeUpload",
            {
                "initializeUploadRequest": {
                    "owner": author_urn,
                    "fileSizeBytes": total_size,
                    "uploadCaptions": False,
                    "uploadThumbnail": False,
                }
            },
        )
        val = init_resp.get("value", {})
        video_urn = val.get("video")
        upload_token = val.get("uploadToken", "")
        instructions = val.get("uploadInstructions", [])
        if not video_urn or not instructions:
            raise LinkedInPublishError(f"Invalid LinkedIn video initializeUpload response: {init_resp}")

        part_etags: list[str] = []
        for part in instructions:
            first_b = int(part["firstByte"])
            last_b = int(part["lastByte"])
            chunk = raw_bytes[first_b : last_b + 1]
            etag = self._put_bytes(part["uploadUrl"], chunk, ctype or "application/octet-stream")
            if etag:
                part_etags.append(etag)

        self._post_json(
            "https://api.linkedin.com/rest/videos?action=finalizeUpload",
            {
                "finalizeUploadRequest": {
                    "video": video_urn,
                    "uploadToken": upload_token,
                    "uploadedPartIds": part_etags,
                }
            },
        )
        return str(video_urn)

    def build_post_payload(self, post: InstagramPost, author_urn: str, dry_run: bool = False) -> dict[str, Any]:
        commentary = format_caption_for_linkedin(post, self.config)
        payload: dict[str, Any] = {
            "author": author_urn,
            "commentary": commentary,
            "visibility": self.config.linkedin_visibility,
            "distribution": {
                "feedDistribution": "MAIN_FEED",
                "targetEntities": [],
                "thirdPartyDistributionChannels": [],
            },
            "lifecycleState": "PUBLISHED",
            "isReshareDisabledByAuthor": False,
        }

        image_items = [i for i in post.items if i.media_type == "IMAGE"]
        video_items = [i for i in post.items if i.media_type == "VIDEO"]

        if len(image_items) >= 2:
            if dry_run:
                payload["content"] = {
                    "multiImage": {
                        "images": [
                            {"id": f"urn:li:image:DRY_RUN_{idx}", "altText": i.alt_text or f"Slide {idx}"}
                            for idx, i in enumerate(image_items[:20], start=1)
                        ]
                    }
                }
            else:
                uploaded = []
                for idx, item in enumerate(image_items[:20], start=1):
                    urn = self.upload_image(author_urn, item)
                    uploaded.append({"id": urn, "altText": item.alt_text or f"GMM Engineering Slide {idx}"})
                payload["content"] = {"multiImage": {"images": uploaded}}
        elif len(image_items) == 1:
            if dry_run:
                payload["content"] = {
                    "media": {
                        "id": "urn:li:image:DRY_RUN_1",
                        "altText": image_items[0].alt_text or f"@{self.config.ig_username}",
                    }
                }
            else:
                urn = self.upload_image(author_urn, image_items[0])
                payload["content"] = {
                    "media": {
                        "id": urn,
                        "altText": image_items[0].alt_text or f"@{self.config.ig_username}",
                    }
                }
        elif video_items:
            if dry_run:
                payload["content"] = {
                    "media": {
                        "id": "urn:li:video:DRY_RUN_1",
                        "title": f"GMM Engineering · @{self.config.ig_username}",
                    }
                }
            else:
                urn = self.upload_video(author_urn, video_items[0])
                payload["content"] = {
                    "media": {
                        "id": urn,
                        "title": f"GMM Engineering · @{self.config.ig_username}",
                    }
                }

        return payload

    def publish(self, post: InstagramPost) -> str:
        if self.config.dry_run:
            author_urn = self.config.linkedin_author_urn or "urn:li:person:DRY_RUN"
            payload = self.build_post_payload(post, author_urn=author_urn, dry_run=True)
            return f"dry-run:{post.id}:{len(payload.get('commentary', ''))}chars"

        author_urn = self.resolve_author_urn()
        payload = self.build_post_payload(post, author_urn=author_urn, dry_run=False)
        _, resp_headers, _ = self._post_json("https://api.linkedin.com/rest/posts", payload)
        return resp_headers.get("x-restli-id", f"published:{post.id}")
