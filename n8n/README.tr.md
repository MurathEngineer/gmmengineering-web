# GMM Echo Sesli Asistan ↔ WhatsApp Çift Yönlü (HITL) n8n Köprüsü

Bu klasör, `dist/demo/index.html` içindeki **Echo B2B Sesli Asistan (#voice)** ile **Meta WhatsApp Cloud API** arasında çift yönlü (**Human-in-the-Loop**) haberleşme kuran hazır n8n akışını içerir.

## Akış Nasıl Çalışır?

1. **Web → WhatsApp (`POST /webhook/echo-web-to-wa`):**
   - Web ziyaretçisi Echo ile mikrofondan konuştuğunda veya mesaj yazdığında, her mesaj ve tamamlanan demo talebi (`lead_confirmed`) otomatik olarak n8n webhook'una gider.
   - n8n, Meta WhatsApp Cloud API üzerinden sizin WhatsApp hattınıza (`+90 536 928 15 87`) oturum etiketli (`#E4K9`) bildirim gönderir.
2. **WhatsApp → Web (`WhatsApp Trigger` → `GET /webhook/echo-wa-poll`):**
   - Siz WhatsApp'tan gelen mesaja **Yanıtla (Reply)** yaptığınızda (veya `#E4K9 Merhaba...` şeklinde yazdığınızda, ya da doğrudan en son aktif oturuma mesaj attığınızda) n8n yanıtınızı oturum kuyruğuna kaydeder.
   - Web'deki Echo her 3 saniyede bir n8n'den yeni yanıtları çeker, ekranda yeşil **WhatsApp Live** balonuyla gösterir, otomatik olarak **Human Takeover** moduna geçer ve mesajınızı ziyaretçiye **Web Speech API (TTS) ile sesli okur**.

## Kurulum (5 Dakika)

### 1. n8n Workflow İçe Aktarma
1. n8n panelinizde **Workflows → Import from File** seçin.
2. `n8n/echo-whatsapp-hitl-workflow.json` dosyasını yükleyin.

### 2. Meta WhatsApp Cloud API Bağlantısı
1. Meta for Developers panelinden **WhatsApp Business Cloud** uygulamanızın:
   - **Access Token** (Kalıcı System User Token önerilir)
   - **Phone Number ID**
   - **Client ID / Client Secret** (WhatsApp Trigger için)
   bilgilerini alın.
2. n8n içinde:
   - **WhatsApp: Send to GMM** node'unda `Meta WhatsApp Cloud API` kimlik bilginizi seçin.
   - **WhatsApp Trigger (Inbound)** node'unda `Meta WhatsApp Trigger API` kimlik bilginizi seçin.

### 3. n8n Ortam Değişkenleri (Environment Variables)
n8n sunucunuzda aşağıdaki değişkenleri tanımlayın (veya node alanlarına doğrudan girin):

| Değişken | Açıklama | Örnek |
|---|---|---|
| `WHATSAPP_PHONE_NUMBER_ID` | Meta WhatsApp işletme numarası ID'si | `123456789012345` |
| `GMM_WHATSAPP_TO` | Bildirimlerin gideceği ve yanıt verecek yetkili numara (ülke koduyla, `+` olmadan) | `905369281587` |
| `GMM_ECHO_BRIDGE_TOKEN` | *(Opsiyonel ama önerilir)* Web ↔ n8n arası güvenlik anahtarı | `gmm_gizli_anahtar_2026` |

### 4. Workflow'u Aktif Edin ve Web'de Bağlayın
1. n8n'de sağ üstten workflow'u **Active** yapın.
2. `https://gmmengineering.com/demo/#voice` sayfasını açın.
3. Sağ paneldeki **🔗 n8n × WhatsApp Live Bridge (HITL)** kutusunu açıp:
   - **n8n Base URL** alanına n8n adresinizi yazın (örn. `https://n8n.alanadiniz.com`).
   - Tanımladıysanız **Bridge Secret** alanına `GMM_ECHO_BRIDGE_TOKEN` değerini girin.
   - **Test WhatsApp Ping** butonuna basın → WhatsApp'ınıza test mesajı düşer → o mesaja WhatsApp'tan yanıt verdiğinizde web'deki Echo cevabınızı **sesli olarak okur**.

> **İpucu (Tek Tıkla Paylaşılabilir Link):** URL sonuna `?n8n=https://n8n.gmmengineering.com#voice` eklerseniz köprü otomatik olarak aktif başlar. Güvenlik için linkle yalnızca `gmmengineering.com` altındaki `https` adresleri kabul edilir; başka bir n8n adresi panele elle yazılmalıdır.

---

# Instagram (`@gmm.engineering`) → LinkedIn (`/in/gmmengineering/`) Otomatik Senkron Akışı

`n8n/instagram-to-linkedin-workflow.json` dosyası her 15 dakikada bir (veya webhook ile tetiklendiğinde) Instagram'daki yeni gönderileri kontrol edip LinkedIn'e yayınlar. Görsel, çoklu slayt (MultiImage) ve video/Reels yüklemeli tam hibrit motor için [engines/instagram_to_linkedin/](../engines/instagram_to_linkedin/README.md) paketini kullanın.

