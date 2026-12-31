# API and data reference

Base URL: `https://gmmengineering.com`.

## Endpoint summary

| Endpoint | Used by | Source in this repository |
|---|---|---|
| `/api/social-sync/*` | Sync engine | Yes, `cloudflare/social-sync-worker/src/index.js` |
| `/api/yazem-live`, `/api/yazem-live/stream` | AI4LL explorer and companion | No, client only |
| `/api/yazem-poll` | AI4LL schedule poll | No, client only |
| `/api/nda-log`, `/api/nda-log/trace` | NDA generator | No, client only |
| `/demo/hotdog/gmp-config.php` | Hotdog simulator | Yes |
| MR4I FastAPI | MR4I portal | No, in [MurathEngineer/rsna](https://github.com/MurathEngineer/rsna) |

For endpoints marked "client only", the shapes below are what the pages send and read. They are not a server contract.

## Social sync Worker

| Method and path | Auth | Result |
|---|---|---|
| `GET /api/social-sync/status` | None | Health, published count, last run |
| `GET /api/social-sync/state` | Secret | Full deduplication state |
| `POST /api/social-sync/state` | Secret | Adds or replaces one record |
| `POST /api/social-sync/run` | Secret | Runs one sync now. **Publishes to LinkedIn** |

The secret goes in the `X-Social-Sync-Secret` header. A wrong or missing secret returns 401.

```bash
curl https://gmmengineering.com/api/social-sync/status
```

```json
{
  "ok": true,
  "ig_username": "gmm.engineering",
  "linkedin_profile_url": "https://www.linkedin.com/in/gmmengineering/",
  "published_count": 0,
  "last_run_utc": null
}
```

Calls that need the secret:

```bash
BASE=https://gmmengineering.com/api/social-sync

# read the full state
curl -H "X-Social-Sync-Secret: $SOCIAL_SYNC_SECRET" "$BASE/state"
# {"ok":true,"published":{"1789001":{...}},"last_run_utc":"2026-12-17T10:00:00.000Z"}

# mark one Instagram post as already published, so no tool posts it again
curl -X POST -H "X-Social-Sync-Secret: $SOCIAL_SYNC_SECRET" -H 'Content-Type: application/json' \
  -d '{"ig_id":"1789001","status":"published"}' "$BASE/state"
# {"ok":true,"count":1}

# run one sync now; this publishes to LinkedIn
curl -X POST -H "X-Social-Sync-Secret: $SOCIAL_SYNC_SECRET" "$BASE/run"
# {"ok":true,"skipped":false,"published":1,"last_run_utc":"2026-12-31T12:00:00.000Z"}
```

| Response | Meaning |
|---|---|
| `{"ok":true,"skipped":true,"reason":"missing_secrets","published":0}` | `IG_ACCESS_TOKEN`, `IG_USER_ID` or `LINKEDIN_ACCESS_TOKEN` is not set |
| 401 `{"ok":false,"error":"Unauthorized"}` | Wrong or missing secret |
| 404 `{"ok":false,"error":"Not found"}` | Unknown path or method, with a valid secret |
| 500 `{"ok":false,"error":"Internal server error"}` | Instagram or LinkedIn refused a request; see the Worker log |

One run publishes at most 2 posts, oldest first, from the 5 newest Instagram posts. A state record without `ig_id` is ignored.

The deployed Worker also returns `secrets_configured`, which the source here does not. The deployed version is therefore not identical to this repository.

State record, sent by `StateStore.mark_published`:

```json
{
  "status": "published",
  "ig_id": "1789001",
  "permalink": "https://www.instagram.com/p/ABC123/",
  "linkedin_urn": "urn:li:share:123",
  "media_type": "IMAGE",
  "source": "graph_api",
  "published_at_utc": "2026-12-17T10:00:00+00:00"
}
```

## Classroom sync

The explorer sends its position; the companion follows by server-sent events.

```js
// Presenter: dist/poweredby/yazem/index.html
fetch('/api/yazem-live?room=110A', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ room: '110A', view: 'system', nodeId: 'M10', moonCode: 'S20', ts: Date.now() })
});

// Follower: dist/poweredby/yazem/assist.html
const es = new EventSource('/api/yazem-live/stream?room=110A');
es.addEventListener('state', (ev) => console.log(JSON.parse(ev.data)));
```

`GET /api/yazem-live?room=110A` returns the last state, for browsers without `EventSource`:

```json
{ "room": "110A", "view": "system", "nodeId": "M00", "moonCode": null, "meteorId": null, "note": "", "ts": 1798727260075 }
```

| Field | Meaning |
|---|---|
| `room` | Classroom; the pages always use `110A` |
| `view` | What is open, for example `system` |
| `nodeId` | Star `M00` or a planet, such as `M10` |
| `moonCode` | Lesson code such as `S20`, or `null` |
| `meteorId` | Myth such as `MET-1`, or `null` |
| `ts` | Time of the change, Unix milliseconds |

A complete follower is in [GUIDES](GUIDES.md#follow-the-classroom-position-live).

## Schedule poll

Not shown on the page since 31 December 2026, while the course day is undecided; it will be announced after 15 February 2027. The endpoint and stored votes remain.

`GET /api/yazem-poll` returns the current totals; `voters` lists are empty, so names are not published:

```json
{
  "ok": true,
  "counts": { "pzt_1600": 0, "sal_1600": 0, "degismesin": 0 },
  "voters": { "pzt_1600": [], "sal_1600": [], "degismesin": [] },
  "total": 0,
  "updated_at": "2026-12-31 17:46:35 UTC+3"
}
```

`POST` stores a vote and returns the new totals. A second vote with the same name replaces the first:

```json
{ "name": "Example Name", "choice": "sal_1600", "comment": "" }
```

`choice` is `pzt_1600` (Monday 16:00), `sal_1600` (Tuesday 16:00) or `degismesin` (no change).

## Maps key bridge

`GET /demo/hotdog/gmp-config.php` returns `{"enabled": true, "apiKey": "..."}` or `{"enabled": false, "apiKey": null}`. Requests from other sites get 403. The key reaches the browser by design, so it must be restricted by HTTP referrer in Google Cloud.

## MR4I FastAPI

Endpoints the portal calls on the configured backend:

| Method and path | Body | Response fields used |
|---|---|---|
| `GET /health` | | `device`, `gpu_name`, `remote_gpu_worker` |
| `POST /api/predict/image` | multipart: `file`, `target_pathology` | `probabilities`, `gradcam_overlay_b64`, `triage_agent` |
| `POST /api/predict/demo` | `{"seed": 42, "target_pathology": "Effusion"}` | Same, for a synthetic image |
| `POST /api/predict/real-gold/{case_id}` | | Same, plus `real_study_uid`, `real_slot` |

```bash
# with the rsna service running locally
curl http://127.0.0.1:8000/health
curl -F "file=@slice.png" -F "target_pathology=Effusion" http://127.0.0.1:8000/api/predict/image
```

Calling it from a page:

```js
async function screenKnee(baseUrl, file, targetPathology = 'Effusion') {
  const form = new FormData();
  form.append('file', file);                       // PNG or JPEG slice
  form.append('target_pathology', targetPathology);
  const res = await fetch(`${baseUrl}/api/predict/image`, { method: 'POST', body: form });
  if (!res.ok) throw new Error(`MR4I backend answered ${res.status}`);
  const { probabilities, gradcam_overlay_b64, triage_agent } = await res.json();
  return { probabilities, gradcam_overlay_b64, triage_agent };
}
```

This is research software. The output is not a diagnosis.

## n8n bridge

| Method and path | Purpose |
|---|---|
| `POST {n8n}/webhook/echo-web-to-wa` | Send a visitor message to WhatsApp |
| `GET {n8n}/webhook/echo-wa-poll?sessionId=E4K9A&after=0` | Read replies |

`{n8n}` is the address of your own n8n server. The header `X-GMM-Bridge-Token` is required when `GMM_ECHO_BRIDGE_TOKEN` is set on that server.

Send a message:

```json
{
  "sessionId": "E4K9A",
  "event": "user_message",
  "text": "I would like a demo",
  "lang": "en-US",
  "lead": { "name": "Ada", "company": "Example Ltd", "track": "", "slotLabel": "", "email": "" }
}
```

`event` is `ping` (test message), `lead_confirmed` (booking summary) or any other name for a normal message. Response:

```json
{ "ok": true, "sessionId": "E4K9A", "event": "user_message", "delivered": true, "wamid": "wamid.XXXX" }
```

Read replies newer than `after` (Unix milliseconds). Pass the largest `ts` you have seen in the next call:

```json
{
  "ok": true,
  "sessionId": "E4K9A",
  "messages": [{ "id": "wamid.YYYY", "ts": 1798727260075, "sender": "GMM Engineering", "text": "Hello, how can we help?" }],
  "serverTime": 1798727261000
}
```

With a wrong token, sending returns 401 `{"ok":false,"error":"Unauthorized bridge token"}`; reading returns 200 with `"ok": false` and an empty `messages` list. Setup and test commands: [GUIDES](GUIDES.md#connect-the-voice-demo-to-whatsapp).

## Data files

| File | Content | Main keys |
|---|---|---|
| `dist/versions/versions.json` | Site builds | `latest`, `versions[]` (`folder`, `status`, `summary`) |
| `dist/poweredby/subu/manifest.json` | V61.5 run | `cohort`, `calibrated_final_metrics`, `gold58_fold_sha256` |
| `dist/poweredby/subu/ablation.json` | V61 ablation | `ledger[]` (`version`, `gold_auc`, `decision`) |
| `dist/poweredby/subu/v62_summary.json` | V62.0 run | `closed_loop_ledger`, `best_demo_metrics`, `feraset_rescue` |

In these files `KABUL` means accepted, `RED` rejected, `REFERANS` reference and `ADAY` candidate.

## Browser globals

| Global | Defined in | Use |
|---|---|---|
| `window.AI4LL_DATA` | `ai4ll-curriculum.js` | `meta`, `star`, `planets[].moons[]`, `meteors` |
| `window.renderAI4LLVisual(visual, accent)` | `ai4ll-illustrations.js` | Returns a lesson illustration as an SVG string |
| `window.gmmGetActiveLang()` | `gmm-shell.js` | Active interface language |
| `window.gmmSyncTranslation()` | `gmm-shell.js` | Reapplies the translation |
| `window.downloadGmmNdaPdf(el)` | `gmm-nda.js` | Builds and downloads the NDA PDF, and logs the download |

```html
<script src="/assets/gmm-shell.js"></script>
<script src="/assets/gmm-nda.js"></script>
<button type="button" onclick="downloadGmmNdaPdf(this)">Download the NDA</button>
<script>
  console.log(window.gmmGetActiveLang());   // for example "en" or "tr"
  // after adding text to the page, translate it into the visitor's language
  window.gmmSyncTranslation();              // does nothing for English or offline
</script>
```

The NDA button records the visitor's IP address and a device fingerprint through `/api/nda-log`, so tell visitors before they use it. Examples with `renderAI4LLVisual`: [GUIDES](GUIDES.md#draw-an-ai4ll-illustration-on-your-own-page).
