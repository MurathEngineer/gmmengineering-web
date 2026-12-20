/**
 * GMM Engineering — Cloudflare Worker for Instagram (@gmm.engineering) -> LinkedIn (/in/gmmengineering/)
 * Provides:
 *   - 30-min Cron Trigger (`scheduled`) for edge-native sync (Text, Single Image, MultiImage)
 *   - GET  /api/social-sync/status (public health & last sync count)
 *   - GET  /api/social-sync/state  (secret-protected shared deduplication state)
 *   - POST /api/social-sync/state  (secret-protected state upsert from local/GH engine)
 *   - POST /api/social-sync/run    (secret-protected manual trigger)
 */

const STATE_KEY = "published_state_v1";

async function timingSafeSecretMatch(provided, expected) {
  if (!provided || !expected) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(provided)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

async function readState(env) {
  if (!env.SOCIAL_SYNC_KV) return { published: {}, last_run_utc: null };
  const raw = await env.SOCIAL_SYNC_KV.get(STATE_KEY);
  if (!raw) return { published: {}, last_run_utc: null };
  try {
    const parsed = JSON.parse(raw);
    return {
      published: parsed.published || {},
      last_run_utc: parsed.last_run_utc || null,
    };
  } catch {
    return { published: {}, last_run_utc: null };
  }
}

async function writeState(env, state) {
  if (!env.SOCIAL_SYNC_KV) return;
  await env.SOCIAL_SYNC_KV.put(STATE_KEY, JSON.stringify(state));
}

function formatCaption(caption, igUsername, permalink) {
  const clean = String(caption || "").trim();
  const footer = permalink ? `\n\n📸 Instagram (@${igUsername}): ${permalink}` : "";
  const maxBody = Math.max(100, 2900 - footer.length);
  const body = clean.length > maxBody ? `${clean.slice(0, maxBody - 1).trimEnd()}…` : clean;
  return `${body}${footer}`.trim().slice(0, 3000);
}

async function resolveLinkedInAuthor(env) {
  if (env.LINKEDIN_AUTHOR_URN) return env.LINKEDIN_AUTHOR_URN;
  const res = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}` },
  });
  if (!res.ok) {
    throw new Error(`LinkedIn /v2/userinfo HTTP ${res.status}`);
  }
  const data = await res.json();
  if (!data.sub) throw new Error("LinkedIn /v2/userinfo missing sub");
  return `urn:li:person:${data.sub}`;
}

async function uploadImageToLinkedIn(env, authorUrn, imageUrl) {
  const imgRes = await fetch(imageUrl);
  if (!imgRes.ok) throw new Error(`Failed to fetch IG image: HTTP ${imgRes.status}`);
  const imgBuf = await imgRes.arrayBuffer();
  const contentType = imgRes.headers.get("content-type") || "image/jpeg";

  const initRes = await fetch("https://api.linkedin.com/rest/images?action=initializeUpload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}`,
      "Linkedin-Version": env.LINKEDIN_API_VERSION || "202611",
      "X-Restli-Protocol-Version": "2.0.0",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ initializeUploadRequest: { owner: authorUrn } }),
  });
  if (!initRes.ok) {
    throw new Error(`LinkedIn image init HTTP ${initRes.status}`);
  }
  const initData = await initRes.json();
  const uploadUrl = initData?.value?.uploadUrl;
  const imageUrn = initData?.value?.image;
  if (!uploadUrl || !imageUrn) throw new Error("Invalid LinkedIn initializeUpload payload");

  const putRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}`,
      "Content-Type": contentType,
    },
    body: imgBuf,
  });
  if (!putRes.ok) throw new Error(`LinkedIn image PUT HTTP ${putRes.status}`);
  return imageUrn;
}

async function runEdgeSync(env) {
  if (!env.IG_ACCESS_TOKEN || !env.IG_USER_ID || !env.LINKEDIN_ACCESS_TOKEN) {
    console.log(JSON.stringify({ message: "social-sync skipped: missing API secrets" }));
    return { skipped: true, reason: "missing_secrets", published: 0 };
  }

  const fields = "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}";
  const igUrl = `https://graph.facebook.com/v22.0/${encodeURIComponent(env.IG_USER_ID)}/media?fields=${encodeURIComponent(fields)}&limit=5&access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`;
  const igRes = await fetch(igUrl);
  if (!igRes.ok) {
    const errText = await igRes.text();
    throw new Error(`Instagram Graph API HTTP ${igRes.status}: ${errText.slice(0, 300)}`);
  }
  const igJson = await igRes.json();
  const items = Array.isArray(igJson.data) ? igJson.data.slice().reverse() : [];
  const state = await readState(env);
  const authorUrn = await resolveLinkedInAuthor(env);
  const igUsername = env.IG_USERNAME || "gmm.engineering";
  let publishedCount = 0;

  for (const item of items) {
    if (!item.id || state.published[item.id]?.status === "published") continue;
    if (publishedCount >= 2) break;

    const commentary = formatCaption(item.caption, igUsername, item.permalink);
    const body = {
      author: authorUrn,
      commentary,
      visibility: "PUBLIC",
      distribution: { feedDistribution: "MAIN_FEED", targetEntities: [], thirdPartyDistributionChannels: [] },
      lifecycleState: "PUBLISHED",
      isReshareDisabledByAuthor: false,
    };

    if (item.media_type === "CAROUSEL_ALBUM" && item.children?.data?.length >= 2) {
      const imageChildren = item.children.data.filter((c) => c.media_type === "IMAGE" && c.media_url).slice(0, 20);
      if (imageChildren.length >= 2) {
        const uploaded = [];
        for (let i = 0; i < imageChildren.length; i++) {
          const urn = await uploadImageToLinkedIn(env, authorUrn, imageChildren[i].media_url);
          uploaded.push({ id: urn, altText: `Slide ${i + 1}` });
        }
        body.content = { multiImage: { images: uploaded } };
      }
    } else if (item.media_type === "IMAGE" && item.media_url) {
      const urn = await uploadImageToLinkedIn(env, authorUrn, item.media_url);
      body.content = { media: { id: urn, altText: `@${igUsername}` } };
    } else if (item.media_type === "VIDEO" && item.thumbnail_url) {
      // Edge Worker posts video thumbnail + IG Reels link; full MP4 upload is handled by Python engine.
      const urn = await uploadImageToLinkedIn(env, authorUrn, item.thumbnail_url);
      body.content = { media: { id: urn, altText: `Video / Reel on @${igUsername}` } };
    }

    const liRes = await fetch("https://api.linkedin.com/rest/posts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}`,
        "Linkedin-Version": env.LINKEDIN_API_VERSION || "202611",
        "X-Restli-Protocol-Version": "2.0.0",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!liRes.ok) {
      const errText = await liRes.text();
      throw new Error(`LinkedIn post HTTP ${liRes.status}: ${errText.slice(0, 300)}`);
    }
    const liUrn = liRes.headers.get("x-restli-id") || `published:${item.id}`;
    state.published[item.id] = {
      status: "published",
      ig_id: item.id,
      permalink: item.permalink || "",
      linkedin_urn: liUrn,
      media_type: item.media_type || "IMAGE",
      source: "cloudflare_worker",
      published_at_utc: new Date().toISOString(),
    };
    publishedCount += 1;
    console.log(JSON.stringify({ message: "published post", ig_id: item.id, linkedin_urn: liUrn }));
  }

  state.last_run_utc = new Date().toISOString();
  await writeState(env, state);
  return { skipped: false, published: publishedCount, last_run_utc: state.last_run_utc };
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;

      if (path.endsWith("/status")) {
        const state = await readState(env);
        return Response.json({
          ok: true,
          ig_username: env.IG_USERNAME || "gmm.engineering",
          linkedin_profile_url: env.LINKEDIN_PROFILE_URL || "https://www.linkedin.com/in/gmmengineering/",
          published_count: Object.keys(state.published).length,
          last_run_utc: state.last_run_utc,
        });
      }

      const secret = request.headers.get("X-Social-Sync-Secret") || "";
      const authorized = await timingSafeSecretMatch(secret, env.SOCIAL_SYNC_SECRET || "");
      if (!authorized) {
        return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
      }

      if (path.endsWith("/state") && request.method === "GET") {
        const state = await readState(env);
        return Response.json({ ok: true, ...state });
      }

      if (path.endsWith("/state") && request.method === "POST") {
        const record = await request.json();
        const state = await readState(env);
        if (record && record.ig_id) {
          state.published[String(record.ig_id)] = record;
          state.last_run_utc = new Date().toISOString();
          await writeState(env, state);
        }
        return Response.json({ ok: true, count: Object.keys(state.published).length });
      }

      if (path.endsWith("/run") && request.method === "POST") {
        const result = await runEdgeSync(env);
        return Response.json({ ok: true, ...result });
      }

      return Response.json({ ok: false, error: "Not found" }, { status: 404 });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(JSON.stringify({ message: "social-sync fetch error", error: msg }));
      return Response.json({ ok: false, error: "Internal server error" }, { status: 500 });
    }
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      runEdgeSync(env).catch((error) => {
        const msg = error instanceof Error ? error.message : String(error);
        console.error(JSON.stringify({ message: "social-sync cron error", error: msg }));
      })
    );
  },
};
