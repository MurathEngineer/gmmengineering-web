# Contributing

This is a company repository. Open an issue or write to ai@gmmengineering.com before a large change.

## Requirements

- Python 3.12 for the sync engine and a local server
- Node.js 22 or later for syntax checks and Wrangler
- PHP only to check `gmp-config.php`

## Rules

1. `dist/` is hand-edited source. There is no generator to rerun.
2. Never commit secrets. Keep them in `.env`, GitHub Actions secrets, `wrangler secret` or n8n credentials.
3. Do not edit the archived build folders `dist/12xx V## Name/`.
4. A new metric needs a result file or a public source. Add it to [docs/EVIDENCE.md](docs/EVIDENCE.md).
5. Label heuristics, samples and simulations as such in the page.
6. Write documentation in English. Turkish copies use the `.tr.md` suffix.

## Releasing a site build

1. Edit the page and the shared files it uses.
2. Add the build to `dist/versions/versions.json` and set `latest`.
3. Change `CACHE_NAME` in `dist/sw.js`, so browsers drop the old cache.
4. Update `dist/sitemap.xml` if a public URL was added.
5. Run the checks below.
6. Compare each changed page with the live one, then upload only the changed files to `public_html/`.

## Checks

```bash
# Sync engine
python3 -m unittest discover -s engines/instagram_to_linkedin/tests -v

# JavaScript syntax
for f in dist/sw.js dist/assets/*.js dist/poweredby/yazem/*.js; do node --check "$f"; done

# JSON files
for f in dist/versions/versions.json dist/poweredby/subu/*.json n8n/*.json; do
  python3 -m json.tool "$f" > /dev/null && echo "ok $f"
done

# PHP syntax
php -l dist/demo/hotdog/gmp-config.php

# Local site
python3 -m http.server 8080 --directory dist
```

GitHub Actions runs only the sync engine tests, as part of the scheduled sync.
