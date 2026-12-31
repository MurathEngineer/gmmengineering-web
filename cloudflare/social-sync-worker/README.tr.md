# GMM Social Sync — Cloudflare Worker

Cloudflare Edge üzerinde **30 dakikada bir Cron Trigger** ile `@gmm.engineering` Instagram gönderilerini `/in/gmmengineering/` LinkedIn profiline senkronize eder ve Python motoru / GitHub Actions ile ortak **KV deduplication state** paylaşır.

## Kurulum

```bash
cd cloudflare/social-sync-worker
npx wrangler kv namespace create SOCIAL_SYNC_KV
# Çıkan KV ID'sini wrangler.jsonc içine ekleyin
npx wrangler secret put IG_USER_ID
npx wrangler secret put IG_ACCESS_TOKEN
npx wrangler secret put LINKEDIN_ACCESS_TOKEN
npx wrangler secret put SOCIAL_SYNC_SECRET
npx wrangler deploy
```
