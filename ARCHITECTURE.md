# Architecture

## System overview

```text
Visitor browser
  |
  |  HTTPS
  v
Cloudflare (proxy, /cdn-cgi/trace)
  |-- /api/*  ----------------->  Cloudflare Workers
  |                                 /api/social-sync/*  source: cloudflare/social-sync-worker/
  |                                 /api/yazem-live, /api/yazem-poll, /api/nda-log
  |                                                     source: NOT in this repository
  |-- /poweredby/medscidiscovery/  external journal portal, NOT in this repository
  '-- everything else -------->  Apache hosting, public_html = contents of dist/

GitHub Actions (every 30 min) --> engines/instagram_to_linkedin --> Instagram and LinkedIn APIs
n8n (self-hosted, optional)   --> n8n/*.json                     --> WhatsApp and LinkedIn APIs
MR4I live engine (optional)   --> FastAPI app in MurathEngineer/rsna
```

## Boundaries

| Layer | Directory | Runtime | Depends on |
|---|---|---|---|
| Pages | `dist/**/index.html` | Browser | Shared shell, Google Fonts, Google Drive images, third-party chat widget |
| Shared shell | `dist/assets/gmm-shell.{js,css}` | Browser | `/versions/versions.json`, `/cdn-cgi/trace` |
| Service worker | `dist/sw.js` | Browser | Cache Storage |
| Maps key bridge | `dist/demo/hotdog/gmp-config.php` | PHP on the host | `GOOGLE_MAPS_API_KEY` outside the web root |
| Edge sync | `cloudflare/social-sync-worker/` | Cloudflare Workers | KV namespace `SOCIAL_SYNC_KV`, secrets |
| Sync engine | `engines/instagram_to_linkedin/` | Python 3.12 | Standard library only |
| Automation | `n8n/` | n8n | Meta and LinkedIn credentials |

## Corporate website

The site is plain HTML, CSS and JavaScript with no framework, bundler or package manager. Each page is a self-contained `index.html`. `dist/` is both the source and the deployable output; edit it directly.

| URL | File | Content |
|---|---|---|
| `/` | `dist/index.html` | Company overview |
| `/services/` | `dist/services/index.html` | Services and references |
| `/demo/` | `dist/demo/index.html` | Demos hub |
| `/demo/hotdog/` | `dist/demo/hotdog/index.html` | UAV simulator |
| `/cosmos/` | `dist/cosmos/index.html` | CosmOS demonstration |
| `/contact/` | `dist/contact/index.html` | Company registry and contact |
| `/poweredby/subu/` | `dist/poweredby/subu/index.html` | MR4I Expert portal |
| `/poweredby/yazem/` | `dist/poweredby/yazem/index.html` | AI4LL explorer |
| `/poweredby/yazem/assist.html` | `dist/poweredby/yazem/assist.html` | Accessible classroom companion |

The live site can differ from this repository, because uploads are made by hand. On 2026-12-31:

- `/poweredby/subu/` served a different, Turkish version of the MR4I portal that is not in this repository.
- `/demo/` served an earlier version of the demos hub, without the Hotdog module.

Compare with the live file before uploading a page, so a newer one is not overwritten.

### Demos hub routing

`dist/demo/index.html` holds every module as a `<section id="pane-NAME">`. The `MODULES` object defines the label and external link of each. The hash selects one, for example `/demo/#rsna`. Module names: `overview`, `ape`, `medscidiscovery`, `rsna`, `voice`, `yazem`, `vns`, `eliksiva`, `catalogue`, `hotdog`, `cosmos`. To add one, see [GUIDES](docs/GUIDES.md#add-a-module-to-the-demos-hub).

### Versions and caching

1. `dist/versions/versions.json` names the current build in `latest`.
2. `gmm-shell.js` requests it with a `?vchk=` query on load and compares builds.
3. On a mismatch the shell sends `PURGE_AND_REFRESH` to `dist/sw.js`, which clears its caches and fetches again.
4. The service worker always tries the network first (5 s limit, 2.6 s in offline backup mode) and then falls back to the cache. If a page is not cached, navigation falls back to the cached home page.

```js
// Ask the service worker to clear every cache and reload the core files
navigator.serviceWorker.controller.postMessage({ type: 'PURGE_AND_REFRESH' });
```

Folders such as `dist/1213 V26 Flux/` and `dist/1220 V29 Catalyst/` are archived home pages. They are not current documentation. `dist/1220 V29 Catalyst/index.html` is a byte-for-byte copy of `dist/index.html`.

## AI4LL orbital engine

`dist/poweredby/yazem/index.html` draws the curriculum on a 2D canvas: 1 star, 9 planets (modules), 81 moons (lessons 1.1 to 9.9) and 6 meteors (myths). Load order matters, because the lesson file merges into the dataset:

```html
<script src="ai4ll-curriculum.js"></script>    <!-- defines window.AI4LL_DATA -->
<script src="ai4ll-lessons.js"></script>       <!-- adds keywords, summary, cues to each moon -->
<script src="ai4ll-illustrations.js"></script> <!-- defines window.renderAI4LLVisual -->
```

Motion follows Kepler's laws in simplified, scaled units:

```js
const MU_STAR = 580000;                                  // scaled, not physical units
const meanMotion = Math.sqrt(MU_STAR / (a * a * a));      // third law: omega = sqrt(mu / a^3)
angle += meanMotion * Math.pow(a / r, 2) * step;          // second law: faster when closer
```

The focal offset is scaled by 0.65 for layout, so this is a teaching visualization, not an ephemeris.

## Social sync

Three implementations of one job exist: the Python engine (full media support), the Worker (text, images, video thumbnail) and an n8n workflow (text). The engine and the Worker can share deduplication state through `/api/social-sync/state`. The n8n workflow keeps its own list, so running it beside the others can post twice.

## Deployment

There is no deployment workflow in this repository. `dist/` is uploaded to the host's `public_html/` by hand over FTP, except `/poweredby/yazem/`: a Cloudflare Worker serves that path from the `main` branch on GitHub, so a push publishes it. Steps: [GUIDES](docs/GUIDES.md#publish-a-page). The Worker is deployed with Wrangler. The only GitHub Actions workflow runs the social sync and its unit tests.
