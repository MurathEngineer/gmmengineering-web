/* ==========================================================================
   GMM Engineering — 1220 V29 Catalyst
   Service Worker: Online-First Always + Auto-Synced Offline Backup Cache
   - Never blocks live hosting updates when internet is available
   - When Offline Backup Mode is ON: runs online when reachable AND keeps
     a continuously synced local backup ready for instant offline fallback
   - Supports PURGE_AND_REFRESH for instant version-mismatch self-healing
   ========================================================================== */
const CACHE_NAME = 'gmm-catalyst-v29-1229c';
const CORE_ASSETS = [
  '/',
  '/services/',
  '/demo/',
  '/demo/hotdog/',
  '/contact/',
  '/poweredby/subu/',
  '/poweredby/subu/sample_mri_raw.jpg',
  '/poweredby/subu/sample_mri_gradcam.jpg',
  '/poweredby/subu/v62_summary.json',
  '/poweredby/subu/manifest.json',
  '/poweredby/yazem/',
  '/poweredby/yazem/ai4ll-curriculum.js',
  '/poweredby/yazem/ai4ll-lessons.js',
  '/poweredby/yazem/ai4ll-illustrations.js',
  '/poweredby/yazem/assist.html',
  '/assets/gmm-shell.css',
  '/assets/gmm-shell.js',
  '/assets/logo-bare.png',
  '/versions/versions.json'
];

let offlineBackupMode = false;

async function warmCoreCache(forceReload) {
  const cache = await caches.open(CACHE_NAME);
  await Promise.allSettled(
    CORE_ASSETS.map((u) =>
      fetch(new Request(u, { cache: forceReload ? 'reload' : 'no-cache' }))
        .then((res) => {
          if (res && res.status === 200) return cache.put(u, res);
        })
        .catch(() => {})
    )
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(warmCoreCache(true).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'SET_OFFLINE_MODE') {
    offlineBackupMode = Boolean(msg.enabled);
    if (offlineBackupMode) {
      event.waitUntil(warmCoreCache(false));
    }
  } else if (msg.type === 'WARM_CACHE') {
    event.waitUntil(warmCoreCache(false));
  } else if (msg.type === 'PURGE_AND_REFRESH') {
    event.waitUntil(
      caches.keys()
        .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
        .then(() => warmCoreCache(true))
        .then(() => self.clients.matchAll())
        .then((clients) => clients.forEach((c) => c.postMessage({ type: 'CACHE_REFRESHED' })))
    );
  }
});

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(request)
      .then((res) => { clearTimeout(timer); resolve(res); })
      .catch((err) => { clearTimeout(timer); reject(err); });
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Always let version checks, live heartbeat pings, runtime config bridges, and SSE streams hit live hosting directly
  if (
    url.searchParams.has('ping') ||
    url.searchParams.has('vchk') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('/gmp-config.php')
  ) {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isCacheableExternal =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com' ||
    url.hostname === 'lh3.googleusercontent.com';

  if (!isSameOrigin && !isCacheableExternal) return;

  // ALWAYS try online first (even when Offline Backup Mode is ON) so users get live updates
  // and live online features; silently refresh the local backup, and fall back instantly if offline!
  const timeoutMs = offlineBackupMode ? 2600 : 5000;
  const netReq = isSameOrigin && (req.mode === 'navigate' || url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.json'))
    ? new Request(req, { cache: 'no-cache' })
    : req;

  event.respondWith(
    fetchWithTimeout(netReq, timeoutMs)
      .then((res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') return caches.match('/');
          return new Response('', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
