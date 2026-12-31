# Security

## Reporting

Write to **ai@gmmengineering.com** (also in `dist/.well-known/security.txt`). Please do not open a public issue for a vulnerability.

## Where secrets live

| Secret | Location |
|---|---|
| Instagram and LinkedIn tokens | GitHub Actions secrets, `wrangler secret`, or a local `.env` |
| `SOCIAL_SYNC_SECRET` | `wrangler secret`; the same value as `CF_SYNC_SECRET` in the engine |
| `GOOGLE_MAPS_API_KEY` | Host environment or a `.env` above `public_html` |
| WhatsApp credentials, `GMM_ECHO_BRIDGE_TOKEN` | n8n |

`.env` files are ignored by Git. The KV namespace ID in `wrangler.jsonc` is an identifier, not a secret. Company contact, tax and bank details on the contact page are published on purpose.

## Controls in place

- `.htaccess` sets HSTS, `nosniff`, `SAMEORIGIN` framing, a referrer policy and a permissions policy.
- The sync Worker compares its secret in constant time.
- `gmp-config.php` rejects cross-site requests and disables caching.
- In this repository, the voice demo accepts a bridge address from the `?n8n=` link parameter only for `https` hosts under `gmmengineering.com`.
- GitHub secret scanning and push protection are enabled.

## Safe configuration

- n8n: always set `GMM_ECHO_BRIDGE_TOKEN` and `GMM_WHATSAPP_TO`, and limit `allowedOrigins` to the site before activating the workflow.
- Google Maps: restrict the key to `https://gmmengineering.com/*` and the Maps JavaScript API.
- Cloudflare: use a long random `SOCIAL_SYNC_SECRET`.

## Privacy notes

- MRI files stay in the browser unless the MR4I live backend is connected; then they are uploaded to it. Use only anonymized images.
- The NDA download records the IP address, approximate location and a device fingerprint.
- Voice recognition may use the browser vendor's servers.
