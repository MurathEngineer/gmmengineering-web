# GMM Social Sync: Cloudflare Worker

Turkish version: [README.tr.md](README.tr.md)

Runs every 30 minutes and publishes new Instagram posts from `@gmm.engineering` to LinkedIn. It shares deduplication state with the [Python engine](../../engines/instagram_to_linkedin/README.md) through KV. Endpoints are described in [docs/API.md](../../docs/API.md#social-sync-worker).

## Behavior

- Reads the 5 newest posts and publishes at most 2 in each run, oldest first.
- Supports text, one image, and carousels of 2 to 20 images. For video it posts the thumbnail and the link; the Python engine uploads the full video.
- Skips the run when `IG_USER_ID`, `IG_ACCESS_TOKEN` or `LINKEDIN_ACCESS_TOKEN` is missing.

## Setup

```bash
cd cloudflare/social-sync-worker
npx wrangler kv namespace create SOCIAL_SYNC_KV
# put the returned KV ID in wrangler.jsonc
npx wrangler secret put IG_USER_ID
npx wrangler secret put IG_ACCESS_TOKEN
npx wrangler secret put LINKEDIN_ACCESS_TOKEN
npx wrangler secret put SOCIAL_SYNC_SECRET
npx wrangler deploy
```

`LINKEDIN_AUTHOR_URN` is optional. Without it the Worker looks up the signed-in member.

`wrangler.jsonc` defines no route. The mapping of `/api/social-sync/*` to this Worker is configured in Cloudflare.

## Check

```bash
curl https://gmmengineering.com/api/social-sync/status
```
