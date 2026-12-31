# How-to guides

Complete recipes for this repository. Run every command from the repository root. Each recipe ends with a check.

## Run the whole site locally

```bash
git clone https://github.com/MurathEngineer/gmmengineering-web.git
cd gmmengineering-web
python3 -m http.server 8080 --directory dist
```

| Open | You see |
|---|---|
| `http://localhost:8080/` | Company home page |
| `http://localhost:8080/demo/#overview` | All demo modules |
| `http://localhost:8080/cosmos/` | CosmOS |
| `http://localhost:8080/poweredby/yazem/` | AI4LL orbital explorer |
| `http://localhost:8080/poweredby/subu/` | MR4I knee MRI portal |

`dist` must be the web root because pages use root-relative URLs such as `/assets/gmm-shell.js`. The `/api/*` endpoints are not served locally, so classroom sync works only between tabs of one browser, and the Maps key bridge needs PHP.

## Add a module to the demos hub

The hub is one file, `dist/demo/index.html`. A module needs a pane, a menu button, a `MODULES` entry and a `DEMO_CATALOG` entry. This example adds a module named `mydemo`.

1. Add the pane before `</main>`:

```html
<section id="pane-mydemo" class="view-pane" aria-label="My demo">
  <h1>My demo</h1>
  <iframe id="mydemo-iframe" class="live-iframe" title="My demo"></iframe>
</section>
```

2. Add the button inside a `<div class="sb-list">` of the sidebar:

```html
<button type="button" class="sb-item" data-module="mydemo">
  <span class="sb-item-left">
    <span class="sb-dot green"></span>
    <span class="sb-item-text">
      <span class="sb-item-name">My demo</span>
      <span class="sb-item-sub">Short subtitle</span>
    </span>
  </span>
  <span class="sb-badge">DEMO</span>
</button>
```

3. Add the label, breadcrumb group and external link to the `MODULES` object. Use `alive: null` when there is no external page:

```js
mydemo: {
  label: 'My demo',
  group: 'Agent Systems',
  hint: 'What the visitor can do here',
  alive: { url: '/mydemo/', label: 'Full Screen', title: 'Open My demo at /mydemo/' }
},
```

4. Load the iframe only when the module is opened, inside `setModule(modId)`:

```js
if (modId === 'mydemo') {
  const frame = document.getElementById('mydemo-iframe');
  if (frame && !frame.src) frame.src = '/mydemo/';
}
```

5. Add it to the picker, in `DEMO_CATALOG`. `cat` is `agents`, `systems`, `ivcademy` or `simulation`:

```js
{ id: 'mydemo', cat: 'agents', name: 'My demo', badge: 'DEMO', logo: null, desc: 'One sentence.' },
```

6. Raise the counts written in the sidebar badge and in the picker tabs.

**Check:** open `http://localhost:8080/demo/#mydemo`. The pane is visible and the breadcrumb shows its label. An unknown hash opens `ape`.

## Read or change AI4LL lessons

The dataset is `window.AI4LL_DATA`: `meta`, `star`, `planets` (9 modules), `moons` inside each planet (81 lessons) and `meteors` (6 myths). Titles are in `ai4ll-curriculum.js`; keywords, summary, takeaway, cues and drawing are added by `ai4ll-lessons.js`.

Read a lesson in Node:

```js
// save as lesson.js in the repository root, run: node lesson.js 1.1
const fs = require('fs'), vm = require('vm');
global.window = {};
for (const f of ['ai4ll-curriculum', 'ai4ll-lessons'])
  vm.runInThisContext(fs.readFileSync(`dist/poweredby/yazem/${f}.js`, 'utf8'));

const wanted = process.argv[2] || '1.1';
for (const planet of window.AI4LL_DATA.planets)
  for (const moon of planet.moons)
    if (moon.num === wanted)
      console.log(planet.short, '|', moon.title, '\n', moon.summary, '\n', moon.keywords);
```

Shape of one lesson after both files are loaded:

```js
{
  code: 'S10',
  num: '1.1',
  title: 'Cover: AI4LL Introduction, Dual-Track Model & Session Goal',
  keywords: ['AI4LL Vision', 'Dual-Track A/B', 'Zero Setup', 'Session Goal'],
  summary: 'One or two sentences.',
  takeaway: 'One sentence.',
  cues: ['Speaking note 1', 'Speaking note 2'],
  visual: { type: 'dual-track', caption: 'Text under the drawing', data: { trackA: [], trackB: [], shared: '' } },
  aiPrompt: 'Prompt a student can paste into an AI assistant'
}
```

**Check:** the count must stay `9 81 6`; the command is in [MODULES](MODULES.md#ai4ll-orbital-space-explorer).

## Draw an AI4LL illustration on your own page

`window.renderAI4LLVisual(visual, accent)` returns an SVG string. `accent` is a CSS colour, `#38BDF8` by default. It returns an empty string when `visual.type` is missing, and an unknown type is drawn as `summary-pillars`.

```html
<div id="figure"></div>
<script src="/poweredby/yazem/ai4ll-illustrations.js"></script>
<script>
  const visual = {
    type: 'dual-track',
    data: {
      trackA: ['Zero Coding Needed', 'Concept Intuition'],
      trackB: ['Python Stretch Tasks', 'Parameter Tuning'],
      shared: 'Shared AI Vocabulary'
    }
  };
  document.getElementById('figure').innerHTML = window.renderAI4LLVisual(visual, '#5EC132');
</script>
```

The function does not promise to escape HTML in `data`, so pass only text you trust.

Types: `nested-rings`, `compare-flow`, `inflection-curve`, `attention-tokens`, `neural-net`, `activation-plot`, `search-graph`, `agent-loop`, `peas-quad`, `agent-ladder`, `sector-grid`, `tensor-dims`, `data-split`, `fit-curves`, `hardware-compare`, `ml-scatter`, `conv-kernel`, `pipeline-steps`, `confusion-iou`, `unet-arch`, `dual-track`, `myth-shield`, `augment-grid`, `label-formats`, `code-anatomy`, `summary-pillars`. Each type reads its own `data` fields; copy them from a lesson that uses the type.

## Follow the classroom position live

The explorer publishes what the presenter is looking at. A follower reads the last state once, then listens to the stream:

```js
const room = '110A';
const show = (s) => console.log(s.view, s.nodeId, s.moonCode || '', new Date(s.ts).toLocaleTimeString());

show(await (await fetch(`/api/yazem-live?room=${room}`)).json());

const stream = new EventSource(`/api/yazem-live/stream?room=${room}`);
stream.addEventListener('state', (event) => show(JSON.parse(event.data)));
stream.onerror = () => console.warn('Connection lost, the browser retries by itself');
```

Run it on a page of `gmmengineering.com`, for example in the browser console.

## Publish a queued post to LinkedIn

The sync engine can post from a local folder without the Instagram API. Python 3.12, no packages to install.

```bash
cp engines/instagram_to_linkedin/.env.example engines/instagram_to_linkedin/.env
# set LINKEDIN_ACCESS_TOKEN in .env; it needs the w_member_social permission
python3 engines/instagram_to_linkedin/run.py --queue-sample
```

The last command creates `_sample_ai4ll_post.json` in the queue folder. Files that start with `_` or end in `.done.json` are ignored, so save your post under another name:

```json
{
  "id": "launch-001",
  "caption": "Our new demo is online.",
  "media_type": "IMAGE",
  "permalink": "https://www.instagram.com/gmm.engineering/",
  "timestamp": "2026-12-31T12:00:00+00:00",
  "media": ["photo.jpg"]
}
```

`media` holds file names next to the JSON file, or `https://` addresses. `.mp4`, `.mov` and `.m4v` are treated as video, everything else as an image.

```bash
python3 engines/instagram_to_linkedin/run.py --source queue --once --dry-run   # preview only
python3 engines/instagram_to_linkedin/run.py --source queue --once             # publishes
```

**Check:** the dry run lists the post. `run.py --status` shows the queue folder, which tokens are set and `published_count`.

## Connect the voice demo to WhatsApp

Import `n8n/echo-whatsapp-hitl-workflow.json`, set its credentials and variables as in the [n8n README](../n8n/README.md#setup), then test both directions:

```bash
N8N=https://your-n8n.example.com
TOKEN=your-bridge-token

# web to WhatsApp: the operator's phone receives a test message
curl -X POST "$N8N/webhook/echo-web-to-wa" \
  -H 'Content-Type: application/json' -H "X-GMM-Bridge-Token: $TOKEN" \
  -d '{"sessionId":"E4K9A","event":"ping","text":"","lang":"en-US"}'

# WhatsApp to web: reply on the phone first, then read the reply
curl -H "X-GMM-Bridge-Token: $TOKEN" "$N8N/webhook/echo-wa-poll?sessionId=E4K9A&after=0"
```

## Publish a page

`dist/` is deployed in two ways:

| Path | How it goes live |
|---|---|
| `/poweredby/yazem/` | A Cloudflare Worker serves it from the `main` branch on GitHub. A push is live within minutes |
| Everything else | Uploaded by hand over FTP to `public_html/` |

For a page uploaded by hand, compare it with the live one first, because the live page can be newer:

```bash
curl -s https://gmmengineering.com/demo/ -o /tmp/live.html
diff /tmp/live.html dist/demo/index.html | head -40
```

Cloudflare rewrites HTML on delivery: it hides e-mail addresses and adds a script before `</body>`. Never upload a downloaded page as it is. After an upload, change `CACHE_NAME` in `dist/sw.js` if returning visitors must drop their old copy.

## Clear the site cache in a browser

```js
navigator.serviceWorker.addEventListener('message', (event) => {
  if (event.data.type === 'CACHE_REFRESHED') location.reload();
});
navigator.serviceWorker.controller.postMessage({ type: 'PURGE_AND_REFRESH' });
```

The service worker accepts three messages:

| Message | Effect |
|---|---|
| `{ type: 'PURGE_AND_REFRESH' }` | Deletes every cache, downloads the core files again, answers `CACHE_REFRESHED` |
| `{ type: 'WARM_CACHE' }` | Downloads the core files into the cache |
| `{ type: 'SET_OFFLINE_MODE', enabled: true }` | Turns the offline backup mode on or off |
