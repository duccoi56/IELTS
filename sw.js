const BUILD_VERSION = 'v112.1-20270101-0573a7';
const CACHE_NAME = `ielts-mastery-${BUILD_VERSION}`;
const CORE_ASSETS = [
  './',
  './index.html',
  './assets/tailwind-base.css',
  './assets/theme.css',
  './assets/chart.umd.min.js',
  './assets/modules/polish-v845.js',
  './assets/modules/iphone-ux-v85.js',
  './assets/modules/tts-router-v92.js',
  './assets/modules/speaking-recorder-v92.js',
  './assets/modules/tts-piper-worker.js',
  './assets/modules/stt-whisper-worker.js',
  './assets/modules/studio-ux-v94.js',
  './assets/modules/genz-engagement-v95.js',
  './assets/modules/content-speaking-v102.js',
  './assets/modules/genz-roleplay-focus-v96.js',
  './assets/modules/genz-boss-visuals-v104.js',
  './assets/boss-art/arena_errors.webp',
  './assets/boss-art/skill_ultimate.webp',
  './assets/boss-art/skill_purge.webp',
  './assets/boss-art/skill_freeze.webp',
  './assets/boss-art/avatar_mage.webp',
  './assets/boss-art/avatar_blade.webp',
  './assets/boss-art/avatar_ranger.webp',
  './assets/boss-art/avatar_champion.webp',
  './assets/boss-art/chest_closed.webp',
  './assets/boss-art/chest_open.webp',
  './assets/boss-art/arena_examiner.webp',
  './assets/boss-art/boss_examiner_p1.webp',
  './assets/boss-art/boss_examiner_p2.webp',
  './assets/boss-art/arena_grammar.webp',
  './assets/boss-art/arena_reading.webp',
  './assets/boss-art/arena_vocab.webp',
  './assets/boss-art/boss_errors_p1.webp',
  './assets/boss-art/boss_errors_p2.webp',
  './assets/boss-art/boss_grammar_p1.webp',
  './assets/boss-art/boss_grammar_p2.webp',
  './assets/boss-art/boss_reading_p1.webp',
  './assets/boss-art/boss_reading_p2.webp',
  './assets/boss-art/boss_vocab_p1.webp',
  './assets/boss-art/boss_vocab_p2.webp',
  './assets/modules/genz-dream-desk-v104.js',
  './assets/modules/genz-skill-arcade-v101.js',
  './assets/modules/v98-polish-audio-update.js',
  './assets/mobile-iphone.css',
  './assets/iphone-pedagogical-v85.css',
  './assets/skill-data.js',
  './assets/modules/content-enrichment-v87.js',
  './assets/modules/content-enrichment-v88.js',
  './assets/modules/content-enrichment-v88-pkg4.js',
  './assets/modules/content-enrichment-v90-w1.js',
  './assets/modules/content-enrichment-v91-w2.js',
  './assets/modules/content-enrichment-v91-w1.js',
  './assets/modules/content-enrichment-v91-spk.js',
  './assets/modules/content-enrichment-v91-gram.js',
  './assets/modules/content-enrichment-v91-vocab.js',
  './assets/modules/content-games-stage-v100.js',
  './assets/modules/content-games-skills-v101.js',
  './assets/modules/content-enrichment-v91-gs.js',
  './assets/modules/content-enrichment-v90-colloc.js',
  './assets/modules/content-enrichment-v90-spk3.js',
  './assets/modules/listening-audio-manifest-v90.js',
  './assets/modules/cambridge-loader.js',
  './assets/modules/cambridge-20.js',
  './assets/modules/cambridge-19.js',
  './assets/modules/cambridge-21.js',
  './assets/modules/cambridge-15.js',
  './assets/mock-writing-data-v82.js',
  './assets/legacy-runtime.js',
  './assets/i18n-en-academic.js',
  './assets/modules/handbook-playbooks-v87.js',
  './assets/modules/core-handbook-tiers.js',
  './assets/modules/roadmap-today-v82.js',
  './assets/modules/mobile-skills-ux.js',
  './assets/modules/i18n-vocab-studio.js',
  './audio-manifest.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/icon.svg'
];

// Whitelisted CDN hosts for offline styling, icons, charts, and fonts
const CACHEABLE_CDN_HOSTS = [
  'cdn.jsdelivr.net',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'www.gstatic.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((asset) =>
          fetch(new Request(asset, { cache: 'reload' }))
            .then((resp) => {
              if (resp && resp.ok) return cache.put(asset, resp);
            })
            .catch(() => {})
        )
      ))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCdn = CACHEABLE_CDN_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith('.' + host));

  // Do not cache live dictionary or AI API requests; let them go straight to network
  if (!isSameOrigin && !isAllowedCdn) return;
  // Bypass Service Worker for MP3 streams so iOS Safari Range (206) seeking works cleanly
  // and tracks are cached once in IndexedDB via Kho Audio instead of duplicated in CacheStorage
  if (/\.(mp3|m4a|wav|ogg)$/i.test(url.pathname)) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = (isSameOrigin
        ? fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' })
        : fetch(event.request)
      ).then((resp) => {
        if (resp && (resp.status === 200 || resp.type === 'opaque')) {
          const clone = resp.clone();
          return caches.open(CACHE_NAME)
            .then((cache) => cache.put(event.request, clone))
            .catch(() => {})
            .then(() => resp);
        }
        return resp;
      }).catch(() => cached);

      // For HTML navigation, use network-first with a 3.5s timeout so slow mobile networks fall back to cached shell immediately
      if (event.request.mode === 'navigate') {
        const navTimeout = new Promise((resolve) => setTimeout(() => resolve(null), 3500));
        return Promise.race([networkFetch, navTimeout]).then((resp) => {
          if (resp && resp.ok) return resp;
          if (cached) {
            event.waitUntil(networkFetch);
            return cached;
          }
          return caches.match('./index.html').then((fallback) => {
            if (fallback) {
              event.waitUntil(networkFetch);
              return fallback;
            }
            return networkFetch.then((netResp) =>
              netResp || new Response('Offline — không thể tải trang.', { status: 503, statusText: 'Service Unavailable', headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
            );
          });
        });
      }

      // Stale-while-revalidate for static assets and whitelisted CDN libraries
      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      return networkFetch.then((resp) => resp || new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
