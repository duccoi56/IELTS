const BUILD_VERSION = 'v121.1-20270102-f2a8c1';
const CACHE_NAME = `ielts-mastery-${BUILD_VERSION}`;
const ART_VERSION = 'v121.1-art-a29390';
const ART_CACHE_NAME = `ielts-mastery-art-${ART_VERSION}`;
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
  './assets/art/desk/desk_matcha.webp',
  './assets/art/desk/desk_midnight.webp',
  './assets/art/desk/desk_oxford.webp',
  './assets/art/desk/desk_sakura.webp',
  './assets/art/desk/desk_tokyo_rain.webp',
  './assets/art/desk/desk_alpine_cabin.webp',
  './assets/art/desk/pet_matcha_cat.webp',
  './assets/art/desk/pet_oxford_corgi.webp',
  './assets/art/desk/plant_stage_1.webp',
  './assets/art/desk/plant_stage_2.webp',
  './assets/art/desk/plant_stage_3.webp',
  './assets/art/desk/item_lamp.webp',
  './assets/art/desk/item_matcha.webp',
  './assets/art/desk/item_vinyl.webp',
  './assets/art/desk/item_candle.webp',
  './assets/art/desk/item_trophy.webp',
  './assets/art/desk/item_espresso.webp',
  './assets/art/desk/item_snowglobe.webp',
  './assets/art/desk/item_headphones.webp',
  './assets/art/desk/item_books.webp',
  './assets/art/desk/item_notebook.webp',
  './assets/art/desk/item_clock.webp',
  './assets/art/desk/item_galaxy_lamp.webp',
  './assets/art/focus/focus_rain.webp',
  './assets/art/focus/focus_brown.webp',
  './assets/art/focus/focus_lofi.webp',
  './assets/art/focus/focus_library.webp',
  './assets/art/focus/focus_wind.webp',
  './assets/art/roleplay/bg_examiner.webp',
  './assets/art/roleplay/bg_chill.webp',
  './assets/art/roleplay/bg_hr.webp',
  './assets/art/roleplay/portrait_examiner.webp',
  './assets/art/roleplay/portrait_chill.webp',
  './assets/art/roleplay/portrait_hr.webp',
  './assets/boss-art/cutin_mage.webp',
  './assets/boss-art/cutin_blade.webp',
  './assets/boss-art/cutin_ranger.webp',
  './assets/boss-art/cutin_champion.webp',
  './assets/boss-art/boss_examiner_p3.webp',
  './assets/boss-art/relic_oxford_lens.webp',
  './assets/boss-art/relic_aegis_charm.webp',
  './assets/boss-art/relic_gold_hourglass.webp',
  './assets/boss-art/relic_rage_quill.webp',
  './assets/boss-art/relic_echo_crystal.webp',
  './assets/boss-art/relic_band_crown.webp',
  './assets/art/arcade/tarot_back.webp',
  './assets/art/arcade/tarot_header.webp',
  './assets/art/arcade/speedrun_arena.webp',
  './assets/art/arcade/speedrun_fever.webp',
  './assets/art/labs/forensic_desk.webp',
  './assets/art/labs/forensic_stamp.webp',
  './assets/art/labs/alchemist_forge.webp',
  './assets/art/labs/alchemist_crucible.webp',
  './assets/art/labs/acoustic_studio.webp',
  './assets/art/labs/acoustic_mic.webp',
  './assets/art/weather/sun_godrays.webp',
  './assets/art/weather/rain_bokeh.webp',
  './assets/art/weather/snow_frost.webp',
  './assets/art/weather/sakura_glow.webp',
  './assets/art/weather/aurora_sky.webp',
  './assets/art/weather/autumn_warmth.webp',
  './assets/modules/atmosphere-weather-v118.js',
  './assets/modules/boss-arena-aaa-v120.js',
  './assets/modules/visual-overhaul-v121.js',
  './assets/modules/header-cinema-redesign-v122.js',
  './assets/modules/focus-audio-studio-v123.js',
  './assets/modules/pomodoro-pro-v124.js',
  './assets/modules/visual-polish-v125.js',
  './assets/art/header/header_tokyo_rain.webp',
  './assets/art/header/header_oxford_sunset.webp',
  './assets/art/header/header_morning_sun.webp',
  './assets/art/header/header_night_library.webp',
  './assets/art/world/world_map_8stages.webp',
  './assets/art/world/hero_morning.webp',
  './assets/art/world/hero_golden.webp',
  './assets/art/world/hero_night.webp',
  './assets/art/world/room_reading.webp',
  './assets/art/world/room_listening.webp',
  './assets/art/world/room_writing.webp',
  './assets/art/world/room_speaking.webp',
  './assets/boss-art/arena_writing.webp',
  './assets/boss-art/arena_listening.webp',
  './assets/boss-art/boss_writing_p1.webp',
  './assets/boss-art/boss_writing_p2.webp',
  './assets/boss-art/boss_listening_p1.webp',
  './assets/boss-art/boss_listening_p2.webp',
  './assets/boss-art/hero_blade_battle.webp',
  './assets/boss-art/hero_mage_battle.webp',
  './assets/boss-art/hero_ranger_battle.webp',
  './assets/boss-art/hero_champion_battle.webp',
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

function isArtOrImagePath(pathname) {
  return /\/assets\/(boss-art|art)\//i.test(pathname) ||
    /\/icons\//i.test(pathname) ||
    /\.(webp|png|jpe?g|avif|svg)$/i.test(pathname);
}

async function precacheInBatches(cache, assets, batchSize) {
  const step = Math.max(1, batchSize || 8);
  for (let i = 0; i < assets.length; i += step) {
    const chunk = assets.slice(i, i + step);
    await Promise.all(chunk.map((asset) =>
      fetch(new Request(asset, { cache: 'reload' }))
        .then((resp) => {
          if (resp && resp.ok) return cache.put(asset, resp);
        })
        .catch(() => {})
    ));
  }
}

self.addEventListener('install', (event) => {
  const coreOnly = CORE_ASSETS.filter((a) => !isArtOrImagePath(a));
  const artOnly = CORE_ASSETS.filter((a) => isArtOrImagePath(a));
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((c) => precacheInBatches(c, coreOnly, 8)),
      caches.open(ART_CACHE_NAME).then((c) => precacheInBatches(c, artOnly, 6))
    ])
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  const keepCaches = new Set([CACHE_NAME, ART_CACHE_NAME]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keepCaches.has(k)).map((k) => caches.delete(k))))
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
  // Bypass Service Worker for audio streams so iOS Safari Range (206) seeking works cleanly
  if (/\.(mp3|m4a|wav|ogg)$/i.test(url.pathname)) return;
  if (/\.(mp4|webm)$/i.test(url.pathname)) return;
  // Bypass Service Worker for live update check pings (?v99_chk=...)
  if (isSameOrigin && url.pathname.endsWith('/sw.js')) return;

  // 1. High-Art & Image Assets: Strict Cache-First in dedicated ART_CACHE_NAME
  // Avoids hammering mobile networks on every reload when High-Art packs grow to 25-40MB+
  if (isSameOrigin && isArtOrImagePath(url.pathname)) {
    event.respondWith(
      caches.open(ART_CACHE_NAME).then((artCache) =>
        artCache.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(event.request, { credentials: 'same-origin' })
            .then((resp) => {
              if (resp && resp.status === 200) {
                artCache.put(event.request, resp.clone()).catch(() => {});
              }
              return resp;
            })
            .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
        })
      )
    );
    return;
  }

  // 2. HTML Navigation: Network-First with 3.5s timeout fallback to cached shell
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' })
          .then((resp) => {
            if (resp && resp.status === 200) {
              const clone = resp.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
            }
            return resp;
          })
          .catch(() => null);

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
              netResp || new Response('Offline — không thể tải trang.', {
                status: 503,
                statusText: 'Service Unavailable',
                headers: { 'Content-Type': 'text/plain; charset=utf-8' }
              })
            );
          });
        });
      })
    );
    return;
  }

  // 3. Same-origin versioned Core JS/CSS/JSON: Cache-First (updated cleanly on BUILD_VERSION bump)
  if (isSameOrigin) {
    event.respondWith(
      caches.open(CACHE_NAME).then((coreCache) =>
        coreCache.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(event.request, { credentials: 'same-origin' })
            .then((resp) => {
              if (resp && resp.status === 200) {
                coreCache.put(event.request, resp.clone()).catch(() => {});
              }
              return resp;
            })
            .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
        })
      )
    );
    return;
  }

  // 4. Whitelisted CDN libraries/fonts: Cache-First with network fallback
  event.respondWith(
    caches.open(CACHE_NAME).then((coreCache) =>
      coreCache.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((resp) => {
            if (resp && (resp.status === 200 || resp.type === 'opaque')) {
              coreCache.put(event.request, resp.clone()).catch(() => {});
            }
            return resp;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    )
  );
});
