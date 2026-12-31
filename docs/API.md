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
{ "ok": true, "ig_username": "gmm.engineering", "published_count": 0, "last_run_utc": null }
```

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

`GET /api/yazem-live?room=110A` returns the last state, for browsers without `EventSource`.

## Schedule poll

Not shown on the page since 31 December 2026, while the course day is undecided. The endpoint and stored votes remain.

`GET /api/yazem-poll` returns the current totals; `voters` lists are empty, so names are not published. `POST` stores a vote:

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

## n8n bridge

| Method and path | Purpose |
|---|---|
| `POST {n8n}/webhook/echo-web-to-wa` | Send a visitor message to WhatsApp |
| `GET {n8n}/webhook/echo-wa-poll?sessionId=E4K9A&after=0` | Read replies |

The optional header is `X-GMM-Bridge-Token`. See the [n8n README](../n8n/README.md).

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
| `window.renderAI4LLVisual` | `ai4ll-illustrations.js` | Renders a lesson illustration as SVG |
| `window.gmmGetActiveLang()` | `gmm-shell.js` | Active interface language |
| `window.gmmSyncTranslation()` | `gmm-shell.js` | Reapplies the translation |
| `window.downloadGmmNdaPdf(el)` | `gmm-nda.js` | Builds and downloads the NDA PDF, and logs the download |
