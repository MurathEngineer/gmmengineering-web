/* ==========================================================================
   GMM Engineering — 1213 V26 Flux
   Shared Shell JS:
   1. Live Hosting Version Sync on First Load (Auto-replaces stale cache!)
   2. Online-First + Pinned Offline Backup Mode + 3-Min Heartbeat Ping
   3. IP-Based Auto-Translation via Cloudflare /cdn-cgi/trace + Crisp SVG Flags
      (Flag-only compact trigger + reliable newly-opened-tab translation!)
   4. Humble Dynamic AI-Operated · Human-in-the-Loop (FDE) Footer Micro-Badge
   5. Mobile Drawer, Rolling-10 Build Modal, Copy Helpers, Portfolio Filter
   ========================================================================== */
(function () {
  const PING_INTERVAL_MS = 180000; // 3 minutes
  const STORAGE_OFFLINE_KEY = 'gmm_offline_mode';
  const STORAGE_VERSIONS_KEY = 'gmm_versions_cache_v26';
  const STORAGE_ACTIVE_BUILD = 'gmm_active_build_version';
  const STORAGE_LANG_MANUAL = 'gmm_lang_manual';
  const SESSION_GEO_KEY = 'gmm_cf_geo_loc';
  const SESSION_RELOAD_KEY = 'gmm_auto_reloaded_build';
  const CACHE_NAME = 'gmm-flux-v26';

  const CORE_CACHE_URLS = [
    '/',
    '/services/',
    '/demo/',
    '/contact/',
    '/poweredby/subu/',
    '/poweredby/subu/sample_mri_raw.jpg',
    '/poweredby/subu/sample_mri_gradcam.jpg',
    '/poweredby/subu/v62_summary.json',
    '/poweredby/subu/manifest.json',
    '/poweredby/yazem/',
    '/poweredby/yazem/ai4ll-curriculum.js',
    '/poweredby/yazem/assist.html',
    '/assets/gmm-shell.css',
    '/assets/gmm-shell.js',
    '/assets/logo-bare.png',
    '/versions/versions.json'
  ];

  const LANG_FLAGS = {
    auto: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#0F172A"/><circle cx="12" cy="8" r="5.5" fill="none" stroke="#38BDF8" stroke-width="1.2"/><ellipse cx="12" cy="8" rx="2.7" ry="5.5" fill="none" stroke="#5EC132" stroke-width="1.1"/><line x1="6.5" y1="8" x2="17.5" y2="8" stroke="#38BDF8" stroke-width="1"/></svg>',
    en: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#FFF" stroke-width="3"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.6"/><path d="M12 0V16M0 8H24" stroke="#FFF" stroke-width="4.5"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.6"/></svg>',
    tr: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#E30A17"/><circle cx="10.2" cy="8" r="4" fill="#FFF"/><circle cx="11.4" cy="8" r="3.2" fill="#E30A17"/><polygon points="15.2,8 16.9,7.4 16.3,8.9 17.6,9.8 15.9,9.6 15.2,11.1 14.9,9.4 13.3,9.2 14.7,8.3 14.4,6.7" fill="#FFF"/></svg>',
    de: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.4" fill="#000"/><rect y="5.3" width="24" height="5.4" fill="#DD0000"/><rect y="10.6" width="24" height="5.4" fill="#FFCE00"/></svg>',
    fr: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="8" height="16" fill="#0055A4"/><rect x="8" width="8" height="16" fill="#FFF"/><rect x="16" width="8" height="16" fill="#EF4135"/></svg>',
    es: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="4" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/><rect y="12" width="24" height="4" fill="#AA151B"/></svg>',
    ar: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#006C35"/><rect x="5" y="10.5" width="14" height="1.4" rx="0.7" fill="#FFF"/><path d="M6 6.8h12M7.5 4.8h9" stroke="#FFF" stroke-width="1.3" stroke-linecap="round"/></svg>',
    ru: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.4" fill="#FFF"/><rect y="5.3" width="24" height="5.4" fill="#0039A6"/><rect y="10.6" width="24" height="5.4" fill="#D52B1E"/></svg>',
    'zh-CN': '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#DE2910"/><polygon points="5,3 5.7,5.1 7.9,5.1 6.1,6.4 6.8,8.5 5,7.2 3.2,8.5 3.9,6.4 2.1,5.1 4.3,5.1" fill="#FFDE00"/><circle cx="10" cy="3.2" r="0.8" fill="#FFDE00"/><circle cx="11.4" cy="5" r="0.8" fill="#FFDE00"/><circle cx="11.2" cy="7.2" r="0.8" fill="#FFDE00"/><circle cx="9.6" cy="8.6" r="0.8" fill="#FFDE00"/></svg>',
    ja: '<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#FFF"/><circle cx="12" cy="8" r="4.5" fill="#BC002D"/></svg>'
  };

  const SUPPORTED_LANGS = [
    { code: 'auto', name: 'Auto (IP Region)', tag: 'IP' },
    { code: 'en', name: 'English', tag: 'EN' },
    { code: 'tr', name: 'Türkçe', tag: 'TR' },
    { code: 'de', name: 'Deutsch', tag: 'DE' },
    { code: 'fr', name: 'Français', tag: 'FR' },
    { code: 'es', name: 'Español', tag: 'ES' },
    { code: 'ar', name: 'العربية', tag: 'AR' },
    { code: 'ru', name: 'Русский', tag: 'RU' },
    { code: 'zh-CN', name: '中文', tag: 'ZH' },
    { code: 'ja', name: '日本語', tag: 'JA' }
  ];

  function getLangFlag(code) {
    return LANG_FLAGS[code] || LANG_FLAGS.en;
  }

  const COUNTRY_TO_LANG = {
    TR: 'tr', CY: 'tr', AZ: 'tr',
    DE: 'de', AT: 'de', CH: 'de',
    FR: 'fr', MC: 'fr',
    ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es',
    SA: 'ar', AE: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', JO: 'ar',
    RU: 'ru', BY: 'ru', KZ: 'ru',
    CN: 'zh-CN', TW: 'zh-CN', HK: 'zh-CN',
    JP: 'ja'
  };

  // ------------------------------------------------------------------------
  // Toast Helper
  // ------------------------------------------------------------------------
  let toastEl = document.getElementById('gmm-copy-toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'gmm-copy-toast';
      toastEl.className = 'copy-toast notranslate';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = '<span class="dot"></span><span>' + msg + '</span>';
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  // ------------------------------------------------------------------------
  // 1. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Service Worker + Live Hosting Version Sync + Online-First Offline Backup
  // ------------------------------------------------------------------------
  let offlineBackupMode = localStorage.getItem(STORAGE_OFFLINE_KEY) === '1';
  let swReg = null;
  let lastPingTime = 0;

  function getLoadedPageBuild() {
    const btn = document.getElementById('active-build-btn');
    if (btn) {
      const spans = btn.querySelectorAll('span');
      const txt = (spans[spans.length - 1] || btn).textContent.trim();
      if (txt) return txt;
    }
    return localStorage.getItem(STORAGE_ACTIVE_BUILD) || '';
  }

  function notifySW(payload) {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage(payload);
    } else if (swReg && swReg.active) {
      swReg.active.postMessage(payload);
    }
  }

  async function purgeAndRefreshLocalCache() {
    if ('caches' in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
        const cache = await caches.open(CACHE_NAME);
        await Promise.allSettled(
          CORE_CACHE_URLS.map((u) =>
            fetch(new Request(u, { cache: 'reload' }))
              .then((res) => { if (res && res.status === 200) return cache.put(u, res); })
              .catch(() => {})
          )
        );
      } catch (e) {}
    }
    notifySW({ type: 'PURGE_AND_REFRESH' });
    if (swReg && swReg.update) {
      try { await swReg.update(); } catch (e) {}
    }
  }

  async function warmLocalCache() {
    if (!('caches' in window)) return false;
    try {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        CORE_CACHE_URLS.map((u) =>
          fetch(new Request(u, { cache: 'no-cache' }))
            .then((res) => { if (res && res.status === 200) return cache.put(u, res); })
            .catch(() => {})
        )
      );
      return true;
    } catch (e) {
      return false;
    }
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        swReg = reg;
        reg.update().catch(() => {});
        notifySW({ type: 'SET_OFFLINE_MODE', enabled: offlineBackupMode });
      })
      .catch(() => {});
  }

  const dock = document.getElementById('offline-dock');
  const switchBtn = document.getElementById('offline-switch');
  const pingDot = document.getElementById('ping-dot');
  const pingStatus = document.getElementById('ping-status');

  function updateOfflineUI(netState, detail) {
    if (!dock || !switchBtn || !pingDot || !pingStatus) return;
    switchBtn.setAttribute('aria-checked', String(offlineBackupMode));
    const isActuallyOffline = netState === 'offline';
    dock.classList.toggle('is-offline', isActuallyOffline);
    pingDot.className = 'ping-dot ' + (isActuallyOffline ? 'offline' : netState === 'checking' ? 'checking' : '');

    if (isActuallyOffline) {
      pingStatus.textContent = detail || (offlineBackupMode ? 'Offline Backup Active' : 'Server Offline · Cache');
    } else if (netState === 'online') {
      pingStatus.textContent = detail || (offlineBackupMode ? 'Online · Backup Ready' : 'Online · 3m Ping');
    } else {
      pingStatus.textContent = 'Checking version...';
    }
  }

  async function syncHostingVersion(liveData) {
    if (!liveData || !liveData.latest) return false;
    const liveBuild = String(liveData.latest).trim();
    const loadedBuild = getLoadedPageBuild();
    localStorage.setItem(STORAGE_VERSIONS_KEY, JSON.stringify(liveData));

    // Skip stale-cache reload when intentionally browsing a preview or archived version path
    const decodedPath = decodeURIComponent(window.location.pathname || '/');
    const isVersionRoute = decodedPath.startsWith('/versions/') ||
      (Array.isArray(liveData.versions) && liveData.versions.some((v) => v.folder && decodedPath.includes('/' + v.folder)));
    if (isVersionRoute) {
      return false;
    }

    // If the currently rendered page is older than hosting's live version, self-update cache & reload once!
    if (loadedBuild && loadedBuild !== liveBuild) {
      const alreadyReloaded = sessionStorage.getItem(SESSION_RELOAD_KEY);
      if (alreadyReloaded !== liveBuild) {
        sessionStorage.setItem(SESSION_RELOAD_KEY, liveBuild);
        localStorage.setItem(STORAGE_ACTIVE_BUILD, liveBuild);
        showToast('New version ' + liveBuild + ' found — updating cache...');
        await purgeAndRefreshLocalCache();
        window.location.reload();
        return true;
      }
    } else {
      localStorage.setItem(STORAGE_ACTIVE_BUILD, liveBuild);
    }
    return false;
  }

  async function pingMainServer(silent) {
    // Even when Offline Backup Mode is ON, stay online whenever hosting is reachable!
    if (!silent) updateOfflineUI('checking');
    const t0 = performance.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch('/versions/versions.json?vchk=' + Date.now(), {
        cache: 'no-store',
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const ms = Math.max(1, Math.round(performance.now() - t0));
        lastPingTime = Date.now();
        let data = null;
        try { data = await res.json(); } catch (e) {}
        if (data) {
          const reloaded = await syncHostingVersion(data);
          if (reloaded) return;
        }
        if (offlineBackupMode) {
          // Keep offline backup silently warm while running online
          notifySW({ type: 'WARM_CACHE' });
          updateOfflineUI('online', 'Online · Backup Ready (' + ms + 'ms)');
        } else {
          updateOfflineUI('online', 'Online · ' + ms + 'ms · 3m');
        }
        return;
      }
      throw new Error('HTTP ' + res.status);
    } catch (e) {
      clearTimeout(timer);
      updateOfflineUI('offline', offlineBackupMode ? 'Offline Backup Active' : 'Server Offline · Cache');
    }
  }

  if (switchBtn) {
    updateOfflineUI('checking');
    switchBtn.addEventListener('click', async () => {
      offlineBackupMode = !offlineBackupMode;
      localStorage.setItem(STORAGE_OFFLINE_KEY, offlineBackupMode ? '1' : '0');
      notifySW({ type: 'SET_OFFLINE_MODE', enabled: offlineBackupMode });
      if (offlineBackupMode) {
        updateOfflineUI('checking', 'Syncing backup...');
        await warmLocalCache();
        showToast('Offline Backup ON — Running online when available, backup pinned locally');
        pingMainServer(false);
      } else {
        showToast('Offline Backup OFF — Standard live mode');
        pingMainServer(false);
      }
    });
  }

  pingMainServer(false);
  setInterval(() => pingMainServer(true), PING_INTERVAL_MS);
  window.addEventListener('online', () => pingMainServer(false));
  window.addEventListener('offline', () => updateOfflineUI('offline', offlineBackupMode ? 'Offline Backup Active' : 'Network Offline · Cache'));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - lastPingTime >= PING_INTERVAL_MS) {
      pingMainServer(true);
    }
  });

  // ------------------------------------------------------------------------
  // 3. IP-Based Auto-Translation (Cloudflare /cdn-cgi/trace) + Sub-Directory Sync
  // ------------------------------------------------------------------------
  let gtScriptInjected = false;
  let pendingLang = null;
  let detectedCountry = sessionStorage.getItem(SESSION_GEO_KEY) || '';

  function setGoogTransCookie(lang) {
    const host = window.location.hostname;
    const val = lang && lang !== 'en' ? '/en/' + lang : '';
    const expires = val ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    // Clear any stale sub-directory cookies that might override root path=/
    const subPaths = [window.location.pathname, '/poweredby/yazem/', '/poweredby/yazem', '/demo/', '/services/', '/contact/'];
    subPaths.forEach((sp) => {
      if (sp && sp !== '/') {
        document.cookie = 'googtrans=; path=' + sp + '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    });
    document.cookie = 'googtrans=' + val + '; path=/' + expires;
    if (host.includes('.')) {
      document.cookie = 'googtrans=' + val + '; path=/; domain=.' + host + expires;
    }
  }

  function getCookieLang() {
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  }

  function getActiveLang() {
    const manual = localStorage.getItem(STORAGE_LANG_MANUAL);
    if (manual && manual !== 'auto') return manual;
    return getCookieLang() || 'en';
  }

  window.gmmGetActiveLang = getActiveLang;

  function ensureHiddenGT() {
    let hidden = document.getElementById('gmm_gt_hidden');
    if (!hidden) {
      hidden = document.createElement('div');
      hidden.id = 'gmm_gt_hidden';
      hidden.className = 'notranslate';
      hidden.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hidden);
    }
    // Always allow live translation when browser is online (even if Offline Backup is pinned!)
    if (!gtScriptInjected && navigator.onLine) {
      gtScriptInjected = true;
      const s = document.createElement('script');
      s.src = 'https://translate.google.com/translate_a/element.js?cb=gmmGoogleTranslateInit';
      s.async = true;
      document.body.appendChild(s);
    }
  }

  function applyGTCombo(lang) {
    const combo = document.querySelector('#gmm_gt_hidden .goog-te-combo');
    if (!combo || !combo.options || combo.options.length < 2) return false;
    const target = lang === 'en' ? '' : lang;
    if (combo.value !== target) {
      combo.value = target;
      combo.dispatchEvent(new Event('change'));
    } else if (target && !document.documentElement.classList.contains('translated-ltr') && !document.documentElement.classList.contains('translated-rtl')) {
      combo.value = '';
      combo.dispatchEvent(new Event('change'));
      setTimeout(() => {
        combo.value = target;
        combo.dispatchEvent(new Event('change'));
      }, 90);
    }
    return true;
  }

  let pulseTimer = null;
  window.gmmSyncTranslation = function () {
    const lang = getActiveLang();
    if (!lang || lang === 'en' || !navigator.onLine) return;
    setGoogTransCookie(lang);
    pendingLang = lang;
    ensureHiddenGT();
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => {
      if (!document.documentElement.classList.contains('translated-ltr') && !document.documentElement.classList.contains('translated-rtl')) {
        applyGTCombo(lang);
      }
    }, 260);
  };

  window.gmmGoogleTranslateInit = function () {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,tr,de,fr,es,ar,ru,zh-CN,ja',
          autoDisplay: false
        },
        'gmm_gt_hidden'
      );
      const wantLang = pendingLang || getActiveLang();
      if (wantLang && wantLang !== 'en') {
        let tries = 0;
        const iv = setInterval(() => {
          tries++;
          const ok = applyGTCombo(wantLang);
          const done = ok && (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl') || tries > 10);
          if (done || tries > 40) clearInterval(iv);
        }, 160);
      }
    }
  };

  // Prevent Google Translate from ever pushing body down 40px
  const bodyTopObserver = new MutationObserver(() => {
    if (document.body.style.top && document.body.style.top !== '0px') {
      document.body.style.top = '0px';
    }
  });
  bodyTopObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

  const transBtn = document.getElementById('translate-toggle');
  const transPop = document.getElementById('translate-popover');

  function updateLangButtonLabel(activeCode, geoHint) {
    if (!transBtn) return;
    const code = activeCode || 'en';
    const meta = SUPPORTED_LANGS.find((l) => l.code === code) || SUPPORTED_LANGS[1];
    // Compact flag-only trigger after selection — crisp & uncluttered!
    transBtn.innerHTML = getLangFlag(code) + '<span class="lang-caret">&#9662;</span>';
    transBtn.setAttribute('aria-label', 'Language: ' + meta.name);
    transBtn.title = meta.name + (geoHint ? ' · IP Region: ' + geoHint : '');
  }

  function renderCustomLangMenu() {
    if (!transPop) return;
    const manual = localStorage.getItem(STORAGE_LANG_MANUAL) || 'auto';
    const current = getCookieLang();
    const headText = detectedCountry ? 'IP: ' + detectedCountry : 'Auto Translate';
    transPop.classList.add('notranslate');
    transPop.innerHTML =
      '<div class="translate-popover-head"><span>Language</span><span>' + headText + '</span></div>' +
      '<div class="lang-list">' +
      SUPPORTED_LANGS.map((l) => {
        const isActive = l.code === 'auto' ? manual === 'auto' : manual === l.code || (manual !== 'auto' && current === l.code);
        return (
          '<button type="button" class="lang-opt ' + (isActive ? 'active' : '') + '" data-set-lang="' + l.code + '">' +
          '<span class="lang-opt-left">' + getLangFlag(l.code) + '<span>' + l.name + '</span></span>' +
          '<span class="lang-tag">' + l.tag + '</span></button>'
        );
      }).join('') +
      '</div>';

    transPop.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const chosen = btn.getAttribute('data-set-lang');
        transPop.classList.remove('open');
        if (transBtn) transBtn.setAttribute('aria-expanded', 'false');

        if (chosen === 'auto') {
          localStorage.removeItem(STORAGE_LANG_MANUAL);
          showToast('IP Auto-Translate enabled');
          await runIpAutoTranslate(true);
          return;
        }

        localStorage.setItem(STORAGE_LANG_MANUAL, chosen);
        if (chosen === 'en') {
          setGoogTransCookie('en');
          updateLangButtonLabel('en', detectedCountry);
          renderCustomLangMenu();
          window.location.reload();
          return;
        }

        if (!navigator.onLine) {
          showToast('Internet connection needed to fetch live translation');
          return;
        }

        setGoogTransCookie(chosen);
        pendingLang = chosen;
        updateLangButtonLabel(chosen, detectedCountry);
        renderCustomLangMenu();
        window.location.reload();
      });
    });
  }

  async function detectCountryFromCloudflare() {
    if (detectedCountry) return detectedCountry;
    try {
      const r = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
      if (!r.ok) return '';
      const txt = await r.text();
      const m = txt.match(/^loc=([A-Z]{2})$/m);
      if (m) {
        detectedCountry = m[1];
        sessionStorage.setItem(SESSION_GEO_KEY, detectedCountry);
      }
    } catch (e) {}
    return detectedCountry;
  }

  async function runIpAutoTranslate(forceApply) {
    if (!navigator.onLine) return;
    const cookieLang = getCookieLang();
    const manual = localStorage.getItem(STORAGE_LANG_MANUAL);

    if (manual && !forceApply) {
      updateLangButtonLabel(manual, detectedCountry);
      if (manual !== 'en') {
        setGoogTransCookie(manual);
        pendingLang = manual;
        ensureHiddenGT();
      }
      return;
    }

    if (cookieLang && cookieLang !== 'en' && !forceApply) {
      updateLangButtonLabel(cookieLang, detectedCountry);
      pendingLang = cookieLang;
      ensureHiddenGT();
    }

    const loc = await detectCountryFromCloudflare();
    const mapped = COUNTRY_TO_LANG[loc] || 'en';
    updateLangButtonLabel(mapped, loc);
    renderCustomLangMenu();

    if (mapped !== 'en') {
      setGoogTransCookie(mapped);
      pendingLang = mapped;
      ensureHiddenGT();
      if (forceApply && cookieLang !== mapped) {
        window.location.reload();
      }
    } else if (forceApply && cookieLang !== 'en') {
      setGoogTransCookie('en');
      window.location.reload();
    }
  }

  if (transBtn && transPop) {
    transBtn.classList.add('notranslate');
    updateLangButtonLabel(localStorage.getItem(STORAGE_LANG_MANUAL) || getCookieLang(), detectedCountry);
    renderCustomLangMenu();

    transBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = transPop.classList.toggle('open');
      transBtn.setAttribute('aria-expanded', String(open));
      if (open) renderCustomLangMenu();
    });
    document.addEventListener('click', (e) => {
      if (!transPop.contains(e.target) && !transBtn.contains(e.target)) {
        transPop.classList.remove('open');
        transBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Trigger IP-based auto-translation quietly on load (keeps canonical HTML pure English)
  runIpAutoTranslate(false);

  // ------------------------------------------------------------------------
  // 3B. Modest Dynamic AI-Operated · Human-in-the-Loop (FDE) Footer Badge
  // ------------------------------------------------------------------------
  (function mountAiStewardBadge() {
    if (document.getElementById('gmm-ai-steward-badge')) return;
    const glyph =
      '<span class="ai-steward-glyph" aria-hidden="true">' +
      '<svg viewBox="0 0 20 20" fill="none">' +
      '<ellipse cx="10" cy="10" rx="8" ry="4.4" stroke="#38BDF8" stroke-opacity="0.72" stroke-width="1.2" transform="rotate(-24 10 10)"/>' +
      '<ellipse cx="10" cy="10" rx="8" ry="4.4" stroke="#5EC132" stroke-opacity="0.72" stroke-width="1.2" transform="rotate(34 10 10)"/>' +
      '<circle class="ai-steward-core" cx="10" cy="10" r="2.3" fill="#5EC132"/>' +
      '<circle cx="17.2" cy="7.1" r="1.25" fill="#38BDF8"/>' +
      '</svg></span>';
    const title = 'Autonomous operations stewarded by AI under Human-in-the-Loop FDE leadership — shared craft, shared credit.';

    const siteFooterContainer = document.querySelector('.site-footer .container');
    if (siteFooterContainer) {
      const bar = document.createElement('div');
      bar.className = 'ai-steward-bar';
      bar.innerHTML =
        '<span id="gmm-ai-steward-badge" class="ai-steward-badge" title="' + title + '">' +
        glyph +
        '<span><strong>AI-Operated</strong> <span class="ai-sep">&middot;</span> Human-in-the-Loop (FDE)</span>' +
        '</span>';
      siteFooterContainer.appendChild(bar);
      return;
    }

    const spaceFooterLeft = document.querySelector('.space-footer > div:first-child');
    if (spaceFooterLeft) {
      spaceFooterLeft.style.display = 'inline-flex';
      spaceFooterLeft.style.alignItems = 'center';
      spaceFooterLeft.style.flexWrap = 'wrap';
      spaceFooterLeft.style.gap = '0.35rem';
      const pill = document.createElement('span');
      pill.id = 'gmm-ai-steward-badge';
      pill.className = 'ai-steward-badge ai-steward-inline';
      pill.title = title;
      pill.innerHTML = glyph + '<span><strong>AI-Operated</strong> <span class="ai-sep">&middot;</span> HITL FDE</span>';
      spaceFooterLeft.appendChild(pill);
    }
  })();

  // ------------------------------------------------------------------------
  // 4. Rolling-10 Build Index Modal (Live-First + Offline Backup)
  // ------------------------------------------------------------------------
  const buildBtn = document.getElementById('active-build-btn');
  const zLayer = document.getElementById('build-z-layer');
  const zClose = document.getElementById('z-layer-close');
  const zList = document.getElementById('z-version-list');
  let buildsLoaded = false;

  function renderBuildList(data) {
    if (!data || !Array.isArray(data.versions)) {
      zList.innerHTML = '<p style="font-size:0.78rem;color:#94a3b8;">No archived builds found.</p>';
      return;
    }
    const decodedPath = decodeURIComponent(window.location.pathname || '/');
    const matchedVersion = data.versions.find(
      (v) => v.folder && decodedPath.includes('/' + v.folder)
    );
    const activeFolder = matchedVersion
      ? matchedVersion.folder
      : (data.latest || (data.versions[0] && data.versions[0].folder));

    zList.innerHTML = data.versions
      .map((v) => {
        const isCurrent = v.folder === activeFolder;
        const isDeployed = v.status === 'deployed' || (!v.status && v.folder === data.latest);
        const isNotDeployed = v.status === 'not_deployed';
        const isLegacy = v.status === 'legacy' || (!isDeployed && !isNotDeployed);
        const stateTag = isNotDeployed
          ? ' <span class="z-v-state pending">(not deployed)</span>'
          : (isLegacy ? ' <span class="z-v-state legacy">(legacy)</span>' : '');
        const href = isDeployed ? '/' : v.url;
        const rightTag = isCurrent
          ? '<span class="z-v-tag">CURRENT</span>'
          : '<span class="z-v-tag muted">OPEN \u2192</span>';
        return `
        <a class="z-version-row ${isCurrent ? 'current' : ''}" href="${href}">
          <div>
            <span class="z-v-title">${v.folder}${stateTag}</span>
            <span class="z-v-sub">${v.summary || ''}</span>
          </div>
          ${rightTag}
        </a>`;
      })
      .join('');
  }

  function openBuildLayer() {
    if (!zLayer) return;
    zLayer.classList.add('open');
    if (buildsLoaded) return;
    buildsLoaded = true;
    const cachedRaw = localStorage.getItem(STORAGE_VERSIONS_KEY);
    fetch('/versions/versions.json?vchk=' + Date.now(), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) localStorage.setItem(STORAGE_VERSIONS_KEY, JSON.stringify(data));
        renderBuildList(data);
      })
      .catch(() => {
        if (cachedRaw) { try { renderBuildList(JSON.parse(cachedRaw)); return; } catch (e) {} }
        zList.innerHTML = '<p style="font-size:0.78rem;color:#94a3b8;">Unable to load build index.</p>';
      });
  }

  function closeBuildLayer() { if (zLayer) zLayer.classList.remove('open'); }

  if (buildBtn && zLayer && zClose) {
    buildBtn.addEventListener('click', openBuildLayer);
    zClose.addEventListener('click', closeBuildLayer);
    zLayer.addEventListener('click', (e) => { if (e.target === zLayer) closeBuildLayer(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBuildLayer(); });
  }

  // ------------------------------------------------------------------------
  // 5. Copy-to-Clipboard Buttons
  // ------------------------------------------------------------------------
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Copied';
      if (!value) return;
      const done = () => {
        const prev = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = prev;
        btn.classList.add('copied');
        btn.textContent = 'Copied \u2713';
        setTimeout(() => { btn.classList.remove('copied'); btn.textContent = prev; }, 1800);
        showToast(label + ' \u2713');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(() => fallbackCopy(value, done));
      } else {
        fallbackCopy(value, done);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 6. Portfolio Filter Pills (Overview Page)
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('[data-portfolio-filter]');
  const portfolioCards = document.querySelectorAll('[data-portfolio-group]');
  if (filterButtons.length && portfolioCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-portfolio-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        portfolioCards.forEach((card) => {
          const grp = card.getAttribute('data-portfolio-group');
          card.style.display = target === 'all' || grp === target ? '' : 'none';
        });
      });
    });
  }
})();
