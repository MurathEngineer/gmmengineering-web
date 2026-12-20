# GMM Social Sync Engine — Instagram (`@gmm.engineering`) → LinkedIn (`/in/gmmengineering/`)

**Sıfır dış bağımlılıklı (yalnızca Python 3.12 standart kütüphanesi)**, hem arada elle (`--once`) hem de 7/24 otomatik (GitHub Actions / Cloudflare Cron / Windows Görev Zamanlayıcı / n8n) çalışabilen hibrit sosyal medya senkronizasyon motoru.

## Mimari (Hibrit Kaynak + Resmi LinkedIn REST API)

1. **Instagram Okuma Zinciri (`instagram_source.py`):**
   - **Birincil (`graph_api`):** Resmi Meta Instagram Graph API (`/{IG_USER_ID}/media`) — tek görsel (`IMAGE`), çoklu slayt (`CAROUSEL_ALBUM`), video/Reels (`VIDEO`) ve açıklamaları çeker.
   - **İkincil (`session`):** Yerel PC'de `IG_SESSION_ID` çerezi ile oturum bazlı okuma (Graph API token'ı henüz yoksa).
   - **Yedek (`queue`):** `queue/*.json` + görsel/video dosyalarını (ör. Google Drive `85 cominity/26W50H social media` klasöründen veya n8n'den) doğrudan okuyup yayınlar.
2. **LinkedIn Yayınlama (`linkedin_publisher.py`):**
   - Resmi LinkedIn REST API (`Linkedin-Version: 202611`, `X-Restli-Protocol-Version: 2.0.0`).
   - `LINKEDIN_AUTHOR_URN` boş bırakılırsa `/v2/userinfo` üzerinden giriş yapılan profilin URN'ini (`urn:li:person:...`) otomatik çözer (Şirket Sayfası için `urn:li:organization:...` verilebilir).
   - Tek görsel (`rest/images`), çoklu slayt (`multiImage`), video/Reels (parçalı `rest/videos` yüklemesi) ve metin gönderilerini destekler.
   - Açıklamayı LinkedIn'in 3000 karakter sınırına göre düzenler ve Instagram kalıcı bağlantısını alt bilgi olarak ekler.
3. **Çift Gönderi Koruması (`state_store.py`):**
   - Yayınlanan her gönderi `state/published_state.json` dosyasına ve tanımlıysa Cloudflare Worker KV (`/api/social-sync/state`) üzerine yazılır. Böylece PC, GitHub Actions ve Cloudflare Cron aynı gönderiyi asla iki kez paylaşmaz.

## Hızlı Başlangıç

```bash
cd engines/instagram_to_linkedin
cp .env.example .env
# .env içine IG_ACCESS_TOKEN, IG_USER_ID ve LINKEDIN_ACCESS_TOKEN değerlerini girin

# Durum kontrolü
python3 run.py --status

# Güvenli önizleme (LinkedIn'e yazmaz)
python3 run.py --once --dry-run

# Tek seferlik gerçek yayın
python3 run.py --once

# Sürekli takip modu (varsayılan 15 dk aralık)
python3 run.py --watch --interval 900
```

Windows PC (`C:\w14`) üzerinde:
- Arada elle çalıştırmak için: `run_once.bat`
- Sürekli takip için: `run_watch.bat` veya yönetici olmadan `powershell -ExecutionPolicy Bypass -File install_windows_task.ps1`

## Token / Yetki Gereksinimleri

| Platform | Gerekli Yetkiler | Not |
|---|---|---|
| **Instagram (Meta)** | `instagram_basic` (veya `instagram_manage_insights` / Business hesabı) | `@gmm.engineering` İşletme/İçerik Üreticisi hesabına bağlı Facebook Sayfası üzerinden uzun ömürlü System User Token alınır. |
| **LinkedIn** | `openid`, `profile`, `w_member_social` (Şirket sayfası için `w_organization_social`) | LinkedIn Developer Portal → *Share on LinkedIn* ve *Sign In with LinkedIn using OpenID Connect* ürünlerini aktif edin. |
