# GMM Engineering: website, live demos and automation

Source of **https://gmmengineering.com/**, the site of GMM Engineering (M. Murat Güneş, Sakarya, Türkiye). It holds a static site with interactive demos, a small Cloudflare Worker, a Python Instagram-to-LinkedIn sync engine, and two n8n workflows.

Current site build: **`1220 V29 Catalyst`** (from `dist/versions/versions.json`).

## What is in this repository

| Path | What it is | Status |
|---|---|---|
| `dist/` | The static site, committed as built HTML, CSS and JS. There is no build step. | Production |
| `dist/cosmos/` | CosmOS, an animated map of people, AIs and tools | Demo, example messages |
| `dist/demo/` | Demos hub: eleven modules on one page | Mixed, see the next table |
| `dist/poweredby/subu/` | MR4I Expert, RSNA knee MRI results portal | Research prototype |
| `dist/poweredby/yazem/` | AI4LL Orbital Space Explorer and classroom companion | Production |
| `engines/instagram_to_linkedin/` | Python 3.12 sync engine, standard library only | Code complete, credentials not configured |
| `cloudflare/social-sync-worker/` | The same sync as a Cloudflare Worker with cron | Deployed, credentials not configured |
| `n8n/` | Importable n8n workflows (voice demo to WhatsApp, Instagram to LinkedIn) | Templates, inactive |
| `brochure/` | AI4LL brochure (HTML and PDF) | Static asset |
| `docs/` | Technical documentation. Start at [docs/INDEX.md](docs/INDEX.md) | |

## What GMM Engineering systems are, and where their code lives

| System | Kind | Code |
|---|---|---|
| Corporate website | Production | This repository, `dist/` |
| AI4LL Orbital Space Explorer | Production teaching tool | This repository, `dist/poweredby/yazem/` |
| CosmOS | Demo of a design for running a company staffed by AI agents. Example messages, no AI connected | This repository, `dist/cosmos/` |
| MR4I Expert / RSNA Knee MRI | Research prototype. **Not a medical device** | Portal here; models and training in [MurathEngineer/rsna](https://github.com/MurathEngineer/rsna) |
| Academic Paper Extractor (APE) | External system; this repository has only its timeline page | Not in this repository |
| MedSciDiscovery | External journal portal, embedded by iframe | Not in this repository |
| VNS Neuromodulation | Concept with published simulation figures | Figures only; no simulation code here |
| Eliksiva Field Operations | Browser demo with sample data | This repository, `dist/demo/index.html` |
| B2B Voice AI (Echo) | Browser demo, optional n8n bridge | This repository, `dist/demo/index.html` and `n8n/` |
| Hotdog H.A.W.X. UAV | Browser simulator | Simulator here; companion code is in a private repository |

How-to recipes with code: [docs/GUIDES.md](docs/GUIDES.md). Details for each system: [docs/MODULES.md](docs/MODULES.md). What evidence supports each published number: [docs/EVIDENCE.md](docs/EVIDENCE.md).

## Quick start

Serve the site locally (Python 3 is enough):

```bash
git clone https://github.com/MurathEngineer/gmmengineering-web.git
cd gmmengineering-web
python3 -m http.server 8080 --directory dist
# open http://localhost:8080/
```

Pages use root-relative URLs such as `/assets/gmm-shell.js`, so serve `dist/` as the web root. Opening the files directly does not work. The `/api/*` endpoints and `/poweredby/medscidiscovery/` exist only on the live domain.

Run the sync engine tests (no dependencies to install):

```bash
python3 -m unittest discover -s engines/instagram_to_linkedin/tests -v
```

Preview the sync engine without posting:

```bash
cp engines/instagram_to_linkedin/.env.example engines/instagram_to_linkedin/.env
python3 engines/instagram_to_linkedin/run.py --status
python3 engines/instagram_to_linkedin/run.py --once --dry-run
```

## Documentation

- [docs/INDEX.md](docs/INDEX.md): map of all documentation
- [ARCHITECTURE.md](ARCHITECTURE.md): how the parts fit together
- [docs/MODULES.md](docs/MODULES.md): purpose, inputs, outputs and limits of each system
- [docs/API.md](docs/API.md): HTTP endpoints, data files and browser globals
- [docs/EVIDENCE.md](docs/EVIDENCE.md): which reported metrics are supported
- [CONTRIBUTING.md](CONTRIBUTING.md): how to change and check the site
- [SECURITY.md](SECURITY.md): reporting, secrets and safe configuration

## License

No license file is present, so default copyright applies: the code is public to read, but reuse needs permission from ai@gmmengineering.com.
