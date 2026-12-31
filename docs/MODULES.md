# Modules

Every system shown on gmmengineering.com, with what is implemented in this repository and what is not. Status words are defined in [INDEX](INDEX.md).

## MR4I Expert / RSNA Knee MRI

**Status:** research prototype. Not a medical device and not for diagnosis.

- **Purpose:** present a course project (SUBÜ BMM 517) that screens knee MRI for 12 findings, and let visitors explore its results.
- **Architecture:** a static portal with an optional live backend.
  - Portal: `dist/poweredby/subu/index.html`. A second viewer is in `dist/demo/index.html#rsna`.
  - Models, training and the FastAPI backend: [MurathEngineer/rsna](https://github.com/MurathEngineer/rsna).
- **Stack:** HTML canvas and a hand-written DICOM parser here; PyTorch and FastAPI in `rsna`.
- **Inputs:** uncompressed DICOM, PNG or JPEG slices; `v62_summary.json`, `manifest.json`, `ablation.json`.
- **Outputs:** 12 scores, a heat map, a printable report.
- **Dependencies:** none for the static mode; the live mode needs the FastAPI service.
- **Deployment:** static files. The backend runs on a workstation behind a tunnel and is often offline.
- **Verification:** see [EVIDENCE](EVIDENCE.md).

**Known limitation, important:** when the backend is offline, no neural network runs in the browser. The scores for an uploaded image come from fixed formulas:

| Page | Function | What it computes |
|---|---|---|
| `/poweredby/subu/` | `deterministicLocalScreening` | A sine of the image mean, the standard deviation and a hash of the **file name** |
| `/demo/#rsna` | `analyzeSliceFeatures` | Brightness of image regions, then temperature scaling |

This describes the portal version in this repository; the [live page differs](../ARCHITECTURE.md#corporate-website). These scores have no diagnostic meaning. In `/demo/#rsna` the heat map is a gradient drawn at a preset position, not Grad-CAM. In `/poweredby/subu/`, real model output appears only when the source label reads `LIVE PyTorch + Grad-CAM`. Images are processed in the browser unless the live backend is connected; then the uploaded file is sent to it.

## AI4LL Orbital Space Explorer

**Status:** production teaching tool.

- **Purpose:** an interactive map of the "AI for All" seminar given with SUBÜ YAZEM.
- **Architecture:** a 2D canvas engine and a dataset; see [ARCHITECTURE](../ARCHITECTURE.md#ai4ll-orbital-engine).
- **Stack:** plain JavaScript, Canvas 2D, inline SVG.
- **Inputs:** `ai4ll-curriculum.js`, `ai4ll-lessons.js`, visitor clicks.
- **Outputs:** lesson panels, illustrations, and a live state that `assist.html` follows.
- **Dependencies:** `/api/yazem-live`. Its Worker source is not in this repository. The schedule poll (`/api/yazem-poll`) has been off the page since 31 December 2026.
- **Deployment:** a Cloudflare Worker serves `dist/poweredby/yazem/` from the `main` branch, so a push publishes it.
- **Verification:** load the dataset in Node and count it:

```bash
node -e '
global.window = {};
const fs = require("fs"), vm = require("vm");
for (const f of ["ai4ll-curriculum", "ai4ll-lessons"])
  vm.runInThisContext(fs.readFileSync(`dist/poweredby/yazem/${f}.js`, "utf8"));
const d = window.AI4LL_DATA;
console.log(d.planets.length, d.planets.flatMap(p => p.moons).length, d.meteors.length);
'
# 9 81 6
```

- **Known limitations:** without the API, sync works only between tabs of one browser (`BroadcastChannel`). The room is fixed to `110A`.

## Academic Paper Extractor (APE)

**Status:** external. This repository contains only a program timeline page.

- **Purpose:** turn academic manuscripts into structured HTML galleys for journals that use Open Journal Systems (OJS).
- **Architecture:** not documented here. The public deployment is linked as `https://apes.medscidiscovery.com/`.
- **Stack:** the page names an AI engine, an HTML5 galley and an OJS plugin (PHP and CSS). This cannot be checked from this repository.
- **Inputs and outputs:** manuscripts in, HTML galleys out, as described on the page.
- **Dependencies and deployment:** outside this repository.
- **Verification:** none possible here. The percentages, team size and schedule in `dist/demo/index.html#ape` are static text written in the page.
- **Known limitations:** no source code, tests or API description is available here.

## MedSciDiscovery

**Status:** external production portal.

- **Purpose:** the website of the journal *Medical Science and Discovery*, served at `/poweredby/medscidiscovery/`.
- **Architecture:** `dist/demo/index.html#medscidiscovery` embeds that path in an iframe. The path is served by the live domain, not by files here.
- **Stack:** OJS with the APE galley, as stated on the page.
- **Inputs and outputs:** not defined here.
- **Dependencies:** the external portal and `medscidiscovery.com`.
- **Deployment:** outside this repository.
- **Verification:** the live URL answers; a local copy of the site returns 404 for it, which is expected.
- **Known limitations:** the source is not available here.

## VNS Neuromodulation

**Status:** concept with simulation results. No device exists in this repository.

- **Purpose:** explain a proposed closed-loop, multi-node vagus nerve stimulation design.
- **Architecture:** a text and figure viewer in `dist/demo/index.html#vns`, with images in `dist/assets/vns/`.
- **Stack:** HTML and images.
- **Inputs and outputs:** figure tab in, image and caption out. No calculation runs on the page.
- **Dependencies:** the manuscript "From Open-Loop to Intelligent Neuromodulation", which is named but not included.
- **Deployment:** static files.
- **Verification:** not reproducible from this repository; see [EVIDENCE](EVIDENCE.md#vns-simulation).
- **Known limitations:** simulation only. No simulation code, input parameters or raw output is published here, and nothing here is clinical evidence.

## Eliksiva Field Operations

**Status:** demo with sample data.

- **Purpose:** show how work flows from management to office, field and teams, and how progress rolls up.
- **Architecture:** in-memory state in `dist/demo/index.html` (variables that begin with `elx`).
- **Stack:** plain JavaScript.
- **Inputs:** a reporting period, new jobs, status clicks.
- **Outputs:** completion percentages for the day, week, month and year.
- **Dependencies:** none.
- **Deployment:** part of the demos hub.
- **Verification:** open `/demo/#eliksiva` and change a status; the rollup changes.
- **Known limitations:** nothing is saved, there are no accounts, and it is not connected to Eliksiva's systems.

## B2B Voice AI (Echo)

**Status:** demo. The WhatsApp bridge is an optional template.

- **Purpose:** a voice assistant that qualifies a lead and proposes a meeting, in English and Turkish.
- **Architecture:** a scripted dialogue in `dist/demo/index.html#voice`. There is no language model. An optional n8n workflow relays messages to WhatsApp.
- **Stack:** Web Speech API (`SpeechRecognition`, `speechSynthesis`), n8n, Meta WhatsApp Cloud API.
- **Inputs:** speech or text.
- **Outputs:** a Google Calendar link, an `.ics` file, a mail draft, and optional WhatsApp messages.
- **Dependencies:** a browser with speech recognition for voice; text works without it.
- **Deployment:** static page, plus [n8n](../n8n/README.md) for the bridge.
- **Verification:** use "Simulate Live B2B Call" on the page; "Test WhatsApp Ping" checks the bridge.
- **Known limitations:** some browsers send speech to their vendor for recognition. Meeting slots are generated by the page, not read from a calendar.

## Corporate website

**Status:** production.

- **Purpose:** company information, services, references and contact.
- **Architecture, stack and deployment:** see [ARCHITECTURE](../ARCHITECTURE.md#corporate-website).
- **Inputs and outputs:** static pages; the NDA button builds a PDF in the browser and logs the download to `/api/nda-log`.
- **Dependencies:** Google Fonts, Google Drive images, Google Tag Manager, Google Translate, a chat widget.
- **Verification:** see [CONTRIBUTING](../CONTRIBUTING.md#checks).
- **Known limitations:** the source of the `/api/nda-log`, `/api/yazem-live` and `/api/yazem-poll` Workers is not here. Some older entries in `versions.json` point to pages that return 404.

## CosmOS

**Status:** demo. The public page shows example messages; no AI is connected to it.

- **Purpose:** show the design of an operating system for a company staffed by AI agents, where a person sets the limits and approves what goes beyond them.
- **Architecture:** one page, `dist/cosmos/index.html`, with its CSS and JavaScript inline. A canvas draws the sky; HTML buttons on top make each planet reachable by keyboard. The demos hub embeds the page at `/demo/#cosmos`.
- **Stack:** plain JavaScript and Canvas 2D, no library.
- **How to read it:**

| Element | Meaning |
|---|---|
| Sun | The centre, where a person decides |
| Gold planet, silver planet | An AI, a tool. A planet grows with its number of messages |
| Green, red, blue thread | TetherNet, the connection layer: both ways, from the centre, to the centre |
| Inner and outer moons | The last 3 messages received, the last 3 sent |
| Stars | Past messages |

- **Inputs:** the planet list `N` in the page script. `k` is the direction (`two`, `out`, `in`), `ai: 1` marks an AI, and `say` is how often it speaks relative to the others:

```js
{ n: 'Claude', k: 'two', ai: 1, say: 132 }
{ n: 'Context7', k: 'in', say: 56 }
```

- **Time slider:** eleven steps from 16x backwards to 16x forwards. The sky is computed from the clock and the message list, so rewinding is exact.
- **Accessibility:** with `prefers-reduced-motion` the sky starts still.
- **Known limitations:** the sun's "Open the orchestra" link points to a program on its owner's own computer, so it does not open for visitors. That program is not in this repository.
- **Verification:** serve `dist/` and open `/cosmos/`; select a planet, then move the Time slider.

## Hotdog H.A.W.X.

**Status:** simulation in the browser.

- **Purpose:** demonstrate four missions of a small companion UAV over real terrain.
- **Architecture:** one page, `dist/demo/hotdog/index.html`, with a mission state machine and rule checks before a mission starts.
- **Stack:** MapLibre GL, public elevation tiles, optional Google Maps 3D.
- **Inputs:** a mission or typed command, wind, failures. **Outputs:** the simulated flight and a log.
- **Dependencies:** `gmp-config.php` returns the Google Maps key when it is configured; the simulator works without it.
- **Deployment:** static page plus one PHP file.
- **Verification:** `php -l dist/demo/hotdog/gmp-config.php`; start each mission in the page.
- **Known limitations:** it does not control a real aircraft and is not evidence of flight performance.
