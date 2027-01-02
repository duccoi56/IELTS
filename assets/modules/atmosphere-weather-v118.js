/**
 * IELTS Mastery Studio — v118.0 Atmosphere Weather Engine (Phương án 3: Dynamic Immersion AAA)
 * - Dual-Engine: WebGL2 GLSL Fragment Shaders (Rain-on-Glass Refraction, God-Rays, Aurora Curtains)
 *   + High-DPI 2D Multi-Depth Particle Canvas (60fps, 3 depth planes, mouse parallax)
 *   + 6 Full-HD/2K Volumetric WebP Overlays (assets/art/weather/*.webp)
 * - Smart Study Integration:
 *   1. Auto-Sync with Focus Room soundscapes & Dream Desk themes
 *   2. Smart Study Guard (auto-softens & masks center on Reading / Writing / Mock Test)
 *   3. Combo & Pomodoro Celebration Shimmer Burst
 * - Topbar compact switcher + 3 intensity levels (Nhẹ nhàng / Tiêu chuẩn / Điện ảnh Ultra)
 */
(function (root) {
  'use strict';

  const VERSION = '118.0';
  const STORAGE_KEY = 'ielts_atmosphere_v118';

  const PRESETS = {
    off: {
      id: 'off',
      name: 'Tắt hiệu ứng',
      short: 'Tắt',
      icon: '🌤️',
      desc: 'Nền tĩnh tối giản',
      overlay: null,
      shaderMode: 0,
      accent: '#94a3b8'
    },
    sun: {
      id: 'sun',
      name: 'Nắng sớm Golden Hour',
      short: 'Nắng sớm',
      icon: '☀️',
      desc: 'Tia nắng volumetric + bụi sáng',
      overlay: 'assets/art/weather/sun_godrays.webp',
      shaderMode: 1,
      accent: '#f59e0b'
    },
    rain: {
      id: 'rain',
      name: 'Mưa kính London',
      short: 'Mưa kính',
      icon: '🌧️',
      desc: 'Giọt nước khúc xạ kính + mưa xiên',
      overlay: 'assets/art/weather/rain_bokeh.webp',
      shaderMode: 2,
      accent: '#38bdf8'
    },
    snow: {
      id: 'snow',
      name: 'Tuyết rơi Oxford',
      short: 'Tuyết rơi',
      icon: '❄️',
      desc: 'Bông tuyết 3 tầng + viền băng',
      overlay: 'assets/art/weather/snow_frost.webp',
      shaderMode: 3,
      accent: '#93c5fd'
    },
    sakura: {
      id: 'sakura',
      name: 'Hoa anh đào Kyoto',
      short: 'Anh đào',
      icon: '🌸',
      desc: 'Cánh hoa 3D lượn gió + ánh hồng',
      overlay: 'assets/art/weather/sakura_glow.webp',
      shaderMode: 4,
      accent: '#f472b6'
    },
    aurora: {
      id: 'aurora',
      name: 'Đêm Cực quang',
      short: 'Cực quang',
      icon: '🌌',
      desc: 'Dải Aurora GPU + sao băng',
      overlay: 'assets/art/weather/aurora_sky.webp',
      shaderMode: 5,
      accent: '#34d399'
    },
    autumn: {
      id: 'autumn',
      name: 'Lá thu Thư viện',
      short: 'Lá thu',
      icon: '🍂',
      desc: 'Lá phong bay + nắng chiều hổ phách',
      overlay: 'assets/art/weather/autumn_warmth.webp',
      shaderMode: 6,
      accent: '#ea580c'
    }
  };

  const INTENSITIES = {
    gentle: { id: 'gentle', label: 'Nhẹ nhàng', mult: 0.5, overlayOpacity: 0.34, glOpacity: 0.38 },
    standard: { id: 'standard', label: 'Tiêu chuẩn', mult: 0.85, overlayOpacity: 0.58, glOpacity: 0.62 },
    ultra: { id: 'ultra', label: 'Điện ảnh Ultra', mult: 1.25, overlayOpacity: 0.82, glOpacity: 0.88 }
  };

  const STUDY_GUARD_TABS = new Set(['reading', 'writing', 'mocktest']);

  const FOCUS_SOUND_MAP = {
    rain: 'rain',
    storm: 'rain',
    library: 'snow',
    night: 'aurora',
    lofi: 'sun',
    cafe: 'autumn',
    forest: 'sun',
    wind: 'autumn',
    fireplace: 'autumn',
    fire: 'autumn'
  };

  const DESK_THEME_MAP = {
    matcha: 'sakura',
    kyoto: 'sakura',
    oxford: 'autumn',
    midnight: 'aurora',
    nordic: 'snow',
    studio: 'sun'
  };

  function defaultState() {
    let reduced = false;
    try {
      reduced = typeof window !== 'undefined' && window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {}
    return {
      preset: reduced ? 'off' : 'sun',
      intensity: reduced ? 'gentle' : 'standard',
      autoSync: true,
      studyGuard: true,
      celebrateEnabled: true
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (PRESETS[parsed.preset]) base.preset = parsed.preset;
        if (INTENSITIES[parsed.intensity]) base.intensity = parsed.intensity;
        if (typeof parsed.autoSync === 'boolean') base.autoSync = parsed.autoSync;
        if (typeof parsed.studyGuard === 'boolean') base.studyGuard = parsed.studyGuard;
        if (typeof parsed.celebrateEnabled === 'boolean') base.celebrateEnabled = parsed.celebrateEnabled;
      }
    } catch (_) {}
    return base;
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  // ==================== WEBGL2 SHADER SOURCES ====================
  const VERT_SRC = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  const FRAG_SRC = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 outColor;

  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_mouse;
  uniform int u_mode;
  uniform float u_intensity;
  uniform float u_dark;
  uniform float u_celebrate;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Raindrop layer sliding down glass
  float rainLayer(vec2 uv, float t, float scale) {
    vec2 aspect = vec2(2.0, 1.0);
    vec2 st = uv * scale * aspect;
    st.y += t * 0.28;
    vec2 gv = fract(st) - 0.5;
    vec2 id = floor(st);
    float n = hash21(id);
    t += n * 6.2831;
    float w = uv.y * 10.0;
    float x = (n - 0.5) * 0.72;
    x += (0.4 - abs(x)) * sin(3.0 * w) * pow(sin(w), 6.0) * 0.42;
    float y = -sin(t + sin(t + sin(t) * 0.5)) * 0.42;
    y -= (gv.x - x) * (gv.x - x);
    vec2 dropPos = (gv - vec2(x, y)) / aspect;
    float drop = smoothstep(0.055, 0.015, length(dropPos));
    vec2 trailPos = (gv - vec2(x, t * 0.28)) / aspect;
    trailPos.y = (fract(trailPos.y * 8.0) - 0.5) / 8.0;
    float trail = smoothstep(0.025, 0.008, length(trailPos));
    float fogTrail = smoothstep(-0.05, 0.05, dropPos.y);
    fogTrail *= smoothstep(0.5, y, gv.y);
    trail *= fogTrail;
    return drop * 0.95 + trail * 0.45;
  }

  void main() {
    vec2 uv = v_uv;
    vec2 m = (u_mouse - 0.5) * 0.08;
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // Mode 1: Golden Hour Sunbeams & Mode 6: Autumn Warmth
    if (u_mode == 1 || u_mode == 6) {
      vec2 origin = (u_mode == 1) ? vec2(0.92 + m.x, 1.06 + m.y) : vec2(0.08 + m.x, 1.06 + m.y);
      vec2 d = uv - origin;
      float ang = atan(d.y, d.x);
      float dist = length(d);
      float rays = 0.0;
      rays += sin(ang * 14.0 + u_time * 0.28) * 0.5 + 0.5;
      rays += (sin(ang * 23.0 - u_time * 0.19) * 0.5 + 0.5) * 0.55;
      rays *= smoothstep(1.35, 0.08, dist);
      float glow = exp(-dist * 2.4) * 0.65;
      vec3 sunCol = (u_mode == 1)
        ? vec3(1.0, 0.80, 0.36)
        : vec3(0.98, 0.56, 0.20);
      col = sunCol * (rays * 0.38 + glow * 0.55);
      alpha = clamp((rays * 0.28 + glow * 0.42) * u_intensity, 0.0, 0.85);
    }
    // Mode 2: Rain-on-Glass Refraction Highlights
    else if (u_mode == 2) {
      float r1 = rainLayer(uv + m * 0.4, u_time * 0.9, 6.0);
      float r2 = rainLayer(uv * 1.35 - m * 0.2, u_time * 1.15 + 11.3, 9.0);
      float drops = clamp(r1 + r2 * 0.65, 0.0, 1.0);
      // Edge vignette condensation
      vec2 edge = abs(uv - 0.5) * 2.0;
      float border = smoothstep(0.45, 1.05, max(edge.x, edge.y));
      vec3 dropCol = mix(vec3(0.32, 0.62, 0.88), vec3(0.75, 0.92, 1.0), u_dark);
      col = dropCol * (drops * 0.85 + border * 0.14);
      alpha = clamp((drops * (0.36 + border * 0.35) + border * 0.12) * u_intensity, 0.0, 0.78);
    }
    // Mode 3: Oxford Winter Frost & Moonlight Shimmer
    else if (u_mode == 3) {
      vec2 edge = abs(uv - 0.5) * 2.0;
      float frost = smoothstep(0.58, 1.08, length(edge * vec2(0.88, 1.0)));
      float shimmer = noise(uv * 18.0 + vec2(u_time * 0.12, -u_time * 0.08));
      col = vec3(0.68, 0.85, 1.0) * (frost * (0.45 + shimmer * 0.35));
      alpha = clamp(frost * (0.28 + shimmer * 0.22) * u_intensity, 0.0, 0.68);
    }
    // Mode 4: Kyoto Sakura Soft Light Glow
    else if (u_mode == 4) {
      float topGlow = smoothstep(0.35, 1.05, uv.y) * (0.45 + 0.55 * abs(uv.x - 0.5) * 2.0);
      float wave = sin(uv.x * 5.0 + u_time * 0.35) * 0.5 + 0.5;
      col = mix(vec3(1.0, 0.68, 0.80), vec3(1.0, 0.84, 0.76), wave);
      alpha = clamp(topGlow * 0.34 * u_intensity, 0.0, 0.62);
    }
    // Mode 5: Nordic Aurora Borealis Curtains
    else if (u_mode == 5) {
      float skyMask = smoothstep(0.38, 0.96, uv.y);
      float x = uv.x + m.x * 1.4;
      float w1 = sin(x * 5.2 + u_time * 0.32) * 0.12 + sin(x * 11.0 - u_time * 0.22) * 0.05;
      float band1 = exp(-abs(uv.y - (0.78 + w1)) * 11.0);
      float w2 = cos(x * 4.1 - u_time * 0.26) * 0.14 + sin(x * 9.0 + u_time * 0.3) * 0.04;
      float band2 = exp(-abs(uv.y - (0.86 + w2)) * 9.5);
      float curtain = (0.65 + 0.35 * noise(vec2(x * 24.0, u_time * 0.35)));
      vec3 c1 = vec3(0.10, 0.92, 0.64) * band1 * curtain;
      vec3 c2 = vec3(0.56, 0.34, 0.96) * band2 * curtain;
      col = (c1 + c2) * skyMask;
      alpha = clamp((band1 + band2) * skyMask * 0.62 * u_intensity, 0.0, 0.86);
    }

    // Celebratory golden/aurora shimmer boost
    if (u_celebrate > 0.01) {
      vec2 c = uv - vec2(0.5, 0.5);
      float ring = exp(-abs(length(c) - (1.0 - u_celebrate) * 0.9) * 9.0);
      col += vec3(1.0, 0.86, 0.42) * ring * u_celebrate * 0.75;
      alpha = clamp(alpha + ring * u_celebrate * 0.55, 0.0, 0.9);
    }

    outColor = vec4(col, alpha);
  }`;

  // ==================== ENGINE SINGLETON ====================
  let state = loadState();
  let layerEl = null;
  let overlayImg = null;
  let glCanvas = null;
  let c2dCanvas = null;
  let gl = null;
  let glProg = null;
  let glUniforms = null;
  let ctx2d = null;
  let usingWebGL2 = false;

  let rafId = null;
  let lastTs = 0;
  let startTs = 0;
  let width = 1280;
  let height = 900;
  let dpr = 1;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;

  let particles = [];
  let shootingStars = [];
  let lightningAlpha = 0;
  let celebratePower = 0;
  let activeTabId = 'dashboard';
  let isStudyGuarded = false;
  let initialized = false;

  function isDarkMode() {
    if (typeof document === 'undefined') return false;
    return document.body.classList.contains('dark-mode') ||
      document.documentElement.classList.contains('dark') ||
      document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function initWebGL2(canvas) {
    try {
      const ctx = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
      if (!ctx) return false;

      function compile(type, src) {
        const sh = ctx.createShader(type);
        ctx.shaderSource(sh, src);
        ctx.compileShader(sh);
        if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
          ctx.deleteShader(sh);
          return null;
        }
        return sh;
      }

      const vs = compile(ctx.VERTEX_SHADER, VERT_SRC);
      const fs = compile(ctx.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return false;

      const prog = ctx.createProgram();
      ctx.attachShader(prog, vs);
      ctx.attachShader(prog, fs);
      ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) return false;

      const buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
      const loc = ctx.getAttribLocation(prog, 'a_pos');
      ctx.enableVertexAttribArray(loc);
      ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

      gl = ctx;
      glProg = prog;
      glUniforms = {
        time: ctx.getUniformLocation(prog, 'u_time'),
        res: ctx.getUniformLocation(prog, 'u_res'),
        mouse: ctx.getUniformLocation(prog, 'u_mouse'),
        mode: ctx.getUniformLocation(prog, 'u_mode'),
        intensity: ctx.getUniformLocation(prog, 'u_intensity'),
        dark: ctx.getUniformLocation(prog, 'u_dark'),
        celebrate: ctx.getUniformLocation(prog, 'u_celebrate')
      };
      ctx.enable(ctx.BLEND);
      ctx.blendFunc(ctx.SRC_ALPHA, ctx.ONE_MINUS_SRC_ALPHA);
      usingWebGL2 = true;
      return true;
    } catch (_) {
      usingWebGL2 = false;
      return false;
    }
  }

  function resizeCanvases() {
    if (typeof window === 'undefined' || !c2dCanvas) return;
    width = window.innerWidth || 1280;
    height = window.innerHeight || 900;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    c2dCanvas.width = Math.round(width * dpr);
    c2dCanvas.height = Math.round(height * dpr);
    if (ctx2d) ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (glCanvas && gl) {
      const glScale = Math.min(dpr, 1.5);
      glCanvas.width = Math.round(width * glScale);
      glCanvas.height = Math.round(height * glScale);
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
    }
  }

  function spawnParticle(presetId, randomY) {
    const depth = Math.random(); // 0 = far, 1 = foreground bokeh
    const x = Math.random() * width;
    const y = randomY ? Math.random() * height : -30 - Math.random() * 80;

    if (presetId === 'rain') {
      return {
        x, y, depth,
        vx: -2.2 - depth * 3.2,
        vy: 12 + depth * 18,
        len: 14 + depth * 24,
        alpha: 0.22 + depth * 0.42
      };
    }
    if (presetId === 'snow') {
      return {
        x, y, depth,
        r: 1.6 + depth * 4.8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.55 + depth * 1.45,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.025,
        alpha: 0.35 + depth * 0.55,
        crystalline: depth > 0.48 && depth < 0.86
      };
    }
    if (presetId === 'sakura') {
      return {
        x, y, depth,
        size: 5 + depth * 8.5,
        vx: -0.9 - Math.random() * 1.1,
        vy: 0.75 + depth * 1.35,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.045,
        flip: Math.random() * Math.PI,
        flipSpd: 0.03 + Math.random() * 0.04,
        hue: Math.random() > 0.4 ? '#fda4af' : '#fbcfe8',
        alpha: 0.48 + depth * 0.45
      };
    }
    if (presetId === 'autumn') {
      const colors = ['#dc2626', '#ea580c', '#d97706', '#f59e0b', '#b45309'];
      return {
        x, y, depth,
        size: 6.5 + depth * 9.5,
        vx: -0.8 - Math.random() * 1.3,
        vy: 0.9 + depth * 1.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.05,
        flip: Math.random() * Math.PI,
        flipSpd: 0.025 + Math.random() * 0.035,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.52 + depth * 0.44
      };
    }
    if (presetId === 'aurora') {
      return {
        x,
        y: Math.random() * height * 0.58,
        depth,
        r: 0.8 + depth * 1.8,
        phase: Math.random() * Math.PI * 2,
        twinkleSpd: 0.02 + Math.random() * 0.04,
        alpha: 0.35 + depth * 0.55
      };
    }
    // sun: floating golden dust motes
    return {
      x,
      y: randomY ? Math.random() * height : height + 20,
      depth,
      r: 1.2 + depth * 3.8,
      vx: -0.35 + (Math.random() - 0.5) * 0.4,
      vy: -0.25 - depth * 0.55,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + depth * 0.5
    };
  }

  function rebuildParticles() {
    particles = [];
    shootingStars = [];
    if (state.preset === 'off') return;
    const inten = INTENSITIES[state.intensity] || INTENSITIES.standard;
    const baseCounts = { sun: 55, rain: 115, snow: 85, sakura: 52, aurora: 70, autumn: 44 };
    const mobileScale = width < 640 ? 0.55 : 1;
    const count = Math.round((baseCounts[state.preset] || 60) * inten.mult * mobileScale);
    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(state.preset, true));
    }
  }

  function drawSnowflake(ctx, x, y, r, rot, alpha, dark) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = dark
      ? `rgba(226, 240, 255, ${alpha})`
      : `rgba(100, 148, 210, ${alpha * 0.85})`;
    ctx.lineWidth = Math.max(0.9, r * 0.18);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.58);
      ctx.lineTo(r * 0.28, -r * 0.82);
      ctx.moveTo(0, -r * 0.58);
      ctx.lineTo(-r * 0.28, -r * 0.82);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function drawSakuraPetal(ctx, p, dark) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.max(0.28, Math.abs(Math.cos(p.flip))));
    ctx.globalAlpha = dark ? p.alpha : Math.min(0.92, p.alpha * 1.05);
    ctx.fillStyle = p.hue;
    ctx.beginPath();
    const s = p.size;
    ctx.moveTo(0, -s * 0.55);
    ctx.bezierCurveTo(s * 0.72, -s * 0.9, s * 0.95, s * 0.25, 0, s * 0.75);
    ctx.bezierCurveTo(-s * 0.95, s * 0.25, -s * 0.72, -s * 0.9, 0, -s * 0.55);
    ctx.fill();
    ctx.restore();
  }

  function drawAutumnLeaf(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.max(0.32, Math.abs(Math.cos(p.flip))));
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.75, -s * 0.35, s * 0.9, s * 0.15);
    ctx.quadraticCurveTo(s * 0.35, s * 0.35, 0, s * 0.85);
    ctx.quadraticCurveTo(-s * 0.35, s * 0.35, -s * 0.9, s * 0.15);
    ctx.quadraticCurveTo(-s * 0.75, -s * 0.35, 0, -s);
    ctx.fill();
    ctx.restore();
  }

  function renderFrame(ts) {
    if (!initialized) return;
    if (typeof document !== 'undefined' && document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }

    if (!startTs) startTs = ts;
    const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
    lastTs = ts;
    const elapsed = (ts - startTs) / 1000;

    // Smooth mouse parallax
    mouseX += (targetMouseX - mouseX) * 0.06;
    mouseY += (targetMouseY - mouseY) * 0.06;

    if (celebratePower > 0) {
      celebratePower = Math.max(0, celebratePower - dt * 0.28);
    }

    const preset = PRESETS[state.preset] || PRESETS.off;
    const inten = INTENSITIES[state.intensity] || INTENSITIES.standard;
    const dark = isDarkMode();

    // Update subtle 2K overlay parallax
    if (overlayImg && preset.overlay) {
      const px = ((mouseX - 0.5) * -18).toFixed(1);
      const py = ((mouseY - 0.5) * -12).toFixed(1);
      overlayImg.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1.04)`;
    }

    // Layer 2: WebGL2 Shader pass
    if (usingWebGL2 && gl && glProg) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (preset.shaderMode > 0 || celebratePower > 0.01) {
        gl.useProgram(glProg);
        gl.uniform1f(glUniforms.time, elapsed);
        gl.uniform2f(glUniforms.res, glCanvas.width, glCanvas.height);
        gl.uniform2f(glUniforms.mouse, mouseX, 1.0 - mouseY);
        gl.uniform1i(glUniforms.mode, preset.shaderMode);
        gl.uniform1f(glUniforms.intensity, inten.glOpacity * (isStudyGuarded ? 0.42 : 1.0));
        gl.uniform1f(glUniforms.dark, dark ? 1.0 : 0.0);
        gl.uniform1f(glUniforms.celebrate, celebratePower);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }

    // Layer 3: High-DPI 2D Particle pass
    if (ctx2d) {
      ctx2d.clearRect(0, 0, width, height);
      if (state.preset !== 'off') {
        const speedScale = dt * 60;
        const wind = (mouseX - 0.5) * 1.4;

        if (state.preset === 'rain') {
          ctx2d.lineCap = 'round';
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += (p.vx + wind * 1.6) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y > height + 30 || p.x < -40) {
              particles[i] = spawnParticle('rain', false);
              particles[i].x = Math.random() * (width + 180);
              continue;
            }
            ctx2d.strokeStyle = dark
              ? `rgba(147, 197, 253, ${p.alpha})`
              : `rgba(56, 114, 178, ${p.alpha * 0.72})`;
            ctx2d.lineWidth = 0.8 + p.depth * 1.1;
            ctx2d.beginPath();
            ctx2d.moveTo(p.x, p.y);
            ctx2d.lineTo(p.x + p.vx * 1.35, p.y + p.len);
            ctx2d.stroke();
          }
          // Subtle ambient distant lightning occasionally in Ultra mode
          if (state.intensity === 'ultra' && Math.random() < 0.0014 && lightningAlpha <= 0) {
            lightningAlpha = 0.16;
          }
          if (lightningAlpha > 0) {
            ctx2d.fillStyle = `rgba(219, 234, 254, ${lightningAlpha})`;
            ctx2d.fillRect(0, 0, width, height);
            lightningAlpha = Math.max(0, lightningAlpha - dt * 0.9);
          }
        } else if (state.preset === 'snow') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += 0.018 * speedScale;
            p.rot += p.rotSpd * speedScale;
            p.x += (p.vx + Math.sin(p.phase) * 0.55 + wind * (0.4 + p.depth * 0.8)) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y > height + 20) { particles[i] = spawnParticle('snow', false); continue; }
            if (p.x < -20) p.x = width + 18;
            if (p.x > width + 20) p.x = -18;

            if (p.crystalline) {
              drawSnowflake(ctx2d, p.x, p.y, p.r * 1.35, p.rot, p.alpha, dark);
            } else {
              const grad = ctx2d.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.6);
              const rgb = dark ? '235, 245, 255' : '118, 162, 224';
              grad.addColorStop(0, `rgba(${rgb}, ${p.alpha})`);
              grad.addColorStop(1, `rgba(${rgb}, 0)`);
              ctx2d.fillStyle = grad;
              ctx2d.beginPath();
              ctx2d.arc(p.x, p.y, p.r * 1.6, 0, Math.PI * 2);
              ctx2d.fill();
            }
          }
        } else if (state.preset === 'sakura') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += 0.022 * speedScale;
            p.rot += p.rotSpd * speedScale;
            p.flip += p.flipSpd * speedScale;
            p.x += (p.vx + Math.sin(p.phase) * 0.8 + wind * 0.9) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y > height + 25 || p.x < -40) {
              particles[i] = spawnParticle('sakura', false);
              particles[i].x = Math.random() * (width + 140);
              continue;
            }
            drawSakuraPetal(ctx2d, p, dark);
          }
        } else if (state.preset === 'autumn') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += 0.02 * speedScale;
            p.rot += p.rotSpd * speedScale;
            p.flip += p.flipSpd * speedScale;
            p.x += (p.vx + Math.sin(p.phase) * 1.1 + wind * 1.0) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y > height + 30 || p.x < -40) {
              particles[i] = spawnParticle('autumn', false);
              particles[i].x = Math.random() * (width + 120);
              continue;
            }
            drawAutumnLeaf(ctx2d, p);
          }
        } else if (state.preset === 'aurora') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += p.twinkleSpd * speedScale;
            const tw = 0.45 + 0.55 * Math.sin(p.phase);
            ctx2d.fillStyle = dark
              ? `rgba(220, 252, 231, ${p.alpha * tw})`
              : `rgba(16, 185, 129, ${p.alpha * tw * 0.65})`;
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx2d.fill();
          }
          // Periodic shooting stars
          if (Math.random() < 0.008 * inten.mult && shootingStars.length < 2) {
            shootingStars.push({
              x: width * (0.25 + Math.random() * 0.7),
              y: height * (0.04 + Math.random() * 0.22),
              vx: -10 - Math.random() * 6,
              vy: 4 + Math.random() * 3.5,
              life: 1.0
            });
          }
          for (let i = shootingStars.length - 1; i >= 0; i--) {
            const s = shootingStars[i];
            s.x += s.vx * speedScale;
            s.y += s.vy * speedScale;
            s.life -= dt * 1.4;
            if (s.life <= 0) { shootingStars.splice(i, 1); continue; }
            const grad = ctx2d.createLinearGradient(s.x, s.y, s.x - s.vx * 5, s.y - s.vy * 5);
            grad.addColorStop(0, `rgba(255, 255, 255, ${s.life})`);
            grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
            ctx2d.strokeStyle = grad;
            ctx2d.lineWidth = 2;
            ctx2d.beginPath();
            ctx2d.moveTo(s.x, s.y);
            ctx2d.lineTo(s.x - s.vx * 5, s.y - s.vy * 5);
            ctx2d.stroke();
          }
        } else if (state.preset === 'sun') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += 0.015 * speedScale;
            p.x += (p.vx + Math.sin(p.phase) * 0.3 + wind * 0.35) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y < -20) { particles[i] = spawnParticle('sun', false); continue; }
            if (p.x < -20) p.x = width + 18;
            const pulse = 0.65 + 0.35 * Math.sin(p.phase * 1.7);
            const grad = ctx2d.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
            const rgb = dark ? '253, 224, 71' : '245, 158, 11';
            grad.addColorStop(0, `rgba(${rgb}, ${p.alpha * pulse})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx2d.fillStyle = grad;
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
            ctx2d.fill();
          }
        }
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  function applyVisualState() {
    if (!layerEl) return;
    const preset = PRESETS[state.preset] || PRESETS.off;
    const inten = INTENSITIES[state.intensity] || INTENSITIES.standard;

    layerEl.dataset.preset = preset.id;
    layerEl.dataset.intensity = inten.id;
    layerEl.classList.toggle('is-off', preset.id === 'off');
    layerEl.classList.toggle('is-study-guard', Boolean(isStudyGuarded && state.studyGuard && preset.id !== 'off'));

    if (overlayImg) {
      if (preset.overlay) {
        if (overlayImg.getAttribute('src') !== preset.overlay) {
          overlayImg.setAttribute('src', preset.overlay);
        }
        overlayImg.style.opacity = String(inten.overlayOpacity);
      } else {
        overlayImg.style.opacity = '0';
      }
    }

    rebuildParticles();
    updateTopbarUI();
  }

  function setPreset(presetId, opts) {
    if (!PRESETS[presetId]) return false;
    state.preset = presetId;
    if (!opts || opts.persist !== false) saveState(state);
    applyVisualState();
    return true;
  }

  function setIntensity(intensityId) {
    if (!INTENSITIES[intensityId]) return false;
    state.intensity = intensityId;
    saveState(state);
    applyVisualState();
    return true;
  }

  function setOption(key, val) {
    if (key !== 'autoSync' && key !== 'studyGuard' && key !== 'celebrateEnabled') return false;
    state[key] = Boolean(val);
    saveState(state);
    checkActiveTabGuard();
    applyVisualState();
    return true;
  }

  function celebrate(kind) {
    if (!state.celebrateEnabled) return false;
    celebratePower = 1.0;
    if (kind === 'aurora' && state.preset === 'off') {
      setPreset('aurora', { persist: false });
      setTimeout(() => {
        if (state.preset === 'aurora') {
          state = loadState();
          applyVisualState();
        }
      }, 4500);
    }
    return true;
  }

  function syncFromContext(tag) {
    if (!state.autoSync || !tag) return false;
    const key = String(tag).toLowerCase();
    for (const k of Object.keys(FOCUS_SOUND_MAP)) {
      if (key.includes(k)) return setPreset(FOCUS_SOUND_MAP[k]);
    }
    for (const k of Object.keys(DESK_THEME_MAP)) {
      if (key.includes(k)) return setPreset(DESK_THEME_MAP[k]);
    }
    return false;
  }

  function checkActiveTabGuard() {
    if (typeof document === 'undefined') return;
    const activeBtn = document.querySelector('.nav-btn.active[data-tab], .nav-btn.text-brand-700[data-tab]');
    const tab = activeBtn ? activeBtn.getAttribute('data-tab') : activeTabId;
    if (tab) activeTabId = tab;
    isStudyGuarded = STUDY_GUARD_TABS.has(activeTabId);
    if (layerEl) {
      layerEl.classList.toggle('is-study-guard', Boolean(isStudyGuarded && state.studyGuard && state.preset !== 'off'));
    }
  }

  // ==================== TOPBAR SWITCHER UI ====================
  function updateTopbarUI() {
    if (typeof document === 'undefined') return;
    const btn = document.getElementById('v118WeatherBtn');
    const preset = PRESETS[state.preset] || PRESETS.off;
    if (btn) {
      btn.innerHTML = `<span class="v118-wbtn-ico" aria-hidden="true">${preset.icon}</span>`;
      btn.classList.toggle('is-active', preset.id !== 'off');
      btn.title = `Hiệu ứng Thời tiết: ${preset.name} (Nhấn để đổi)`;
    }

    const pop = document.getElementById('v118WeatherPopover');
    if (!pop) return;
    pop.querySelectorAll('[data-v118-preset]').forEach(el => {
      el.classList.toggle('is-active', el.getAttribute('data-v118-preset') === state.preset);
    });
    pop.querySelectorAll('[data-v118-intensity]').forEach(el => {
      el.classList.toggle('is-active', el.getAttribute('data-v118-intensity') === state.intensity);
    });
    const cbSync = pop.querySelector('#v118OptAutoSync');
    const cbGuard = pop.querySelector('#v118OptStudyGuard');
    const cbCeleb = pop.querySelector('#v118OptCelebrate');
    if (cbSync) cbSync.checked = state.autoSync;
    if (cbGuard) cbGuard.checked = state.studyGuard;
    if (cbCeleb) cbCeleb.checked = state.celebrateEnabled;

    const statusBadge = pop.querySelector('#v118EngineBadge');
    if (statusBadge) {
      const modeLabel = usingWebGL2 ? 'WebGL2 Shader + 2K' : 'Canvas 2D HD + 2K';
      const guardLabel = (isStudyGuarded && state.studyGuard && state.preset !== 'off') ? ' · 📖 Đang làm dịu' : '';
      statusBadge.textContent = modeLabel + guardLabel;
    }
  }

  function mountTopbarUI() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('v118WeatherWrap')) return;
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn || !themeBtn.parentNode) return;

    const wrap = document.createElement('div');
    wrap.id = 'v118WeatherWrap';
    wrap.className = 'relative shrink-0 flex items-center';

    const presetCards = Object.values(PRESETS).map(p =>
      `<button type="button" class="v118-w-card" data-v118-preset="${p.id}">` +
        `<span class="v118-w-ico">${p.icon}</span>` +
        `<span class="v118-w-copy"><strong>${p.short}</strong><small>${p.desc}</small></span>` +
      `</button>`
    ).join('');

    const intensityBtns = Object.values(INTENSITIES).map(i =>
      `<button type="button" class="v118-int-btn" data-v118-intensity="${i.id}">${i.label}</button>`
    ).join('');

    wrap.innerHTML =
      `<button type="button" id="v118WeatherBtn" class="v118-weather-btn" aria-label="Hiệu ứng thời tiết học tập" aria-expanded="false"></button>` +
      `<div id="v118WeatherPopover" class="v118-weather-popover hidden" role="dialog" aria-label="Hiệu ứng Thời tiết Studio">` +
        `<div class="v118-w-head">` +
          `<div><strong>✨ Không gian Thời tiết 2K</strong><span id="v118EngineBadge" class="v118-engine-badge">WebGL2 Shader + 2K</span></div>` +
          `<button type="button" id="v118WeatherClose" class="v118-w-close" aria-label="Đóng">✕</button>` +
        `</div>` +
        `<div class="v118-w-grid">${presetCards}</div>` +
        `<div class="v118-w-section">` +
          `<span class="v118-w-label">Cường độ hiển thị</span>` +
          `<div class="v118-int-row">${intensityBtns}</div>` +
        `</div>` +
        `<div class="v118-w-toggles">` +
          `<label><input type="checkbox" id="v118OptAutoSync" /> <span>🎧 Tự đồng bộ với Focus Room & Dream Desk</span></label>` +
          `<label><input type="checkbox" id="v118OptStudyGuard" /> <span>📖 Tự làm dịu viền khi Đọc / Viết / Thi thử</span></label>` +
          `<label><input type="checkbox" id="v118OptCelebrate" /> <span>🌟 Ăn mừng tia sáng khi Combo / xong Pomodoro</span></label>` +
        `</div>` +
      `</div>`;

    themeBtn.parentNode.insertBefore(wrap, themeBtn.nextSibling);

    const btn = wrap.querySelector('#v118WeatherBtn');
    const pop = wrap.querySelector('#v118WeatherPopover');
    const closeBtn = wrap.querySelector('#v118WeatherClose');

    function togglePopover(force) {
      const open = typeof force === 'boolean' ? force : pop.classList.contains('hidden');
      pop.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) updateTopbarUI();
    }

    btn.addEventListener('click', (e) => { e.stopPropagation(); togglePopover(); });
    closeBtn.addEventListener('click', () => togglePopover(false));
    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('hidden') && !wrap.contains(e.target)) togglePopover(false);
    });

    pop.querySelectorAll('[data-v118-preset]').forEach(el => {
      el.addEventListener('click', () => setPreset(el.getAttribute('data-v118-preset')));
    });
    pop.querySelectorAll('[data-v118-intensity]').forEach(el => {
      el.addEventListener('click', () => setIntensity(el.getAttribute('data-v118-intensity')));
    });
    pop.querySelector('#v118OptAutoSync').addEventListener('change', e => setOption('autoSync', e.target.checked));
    pop.querySelector('#v118OptStudyGuard').addEventListener('change', e => setOption('studyGuard', e.target.checked));
    pop.querySelector('#v118OptCelebrate').addEventListener('change', e => setOption('celebrateEnabled', e.target.checked));

    updateTopbarUI();
  }

  function wireSmartHooks() {
    if (typeof document === 'undefined') return;

    // 1. Track mouse for subtle parallax
    window.addEventListener('mousemove', (e) => {
      targetMouseX = e.clientX / Math.max(1, width);
      targetMouseY = e.clientY / Math.max(1, height);
    }, { passive: true });

    window.addEventListener('resize', () => {
      resizeCanvases();
      rebuildParticles();
    }, { passive: true });

    // 2. Listen to nav tab clicks for Smart Study Guard
    document.addEventListener('click', (e) => {
      const navBtn = e.target && e.target.closest ? e.target.closest('.nav-btn[data-tab]') : null;
      if (navBtn) {
        activeTabId = navBtn.getAttribute('data-tab') || activeTabId;
        setTimeout(() => { checkActiveTabGuard(); updateTopbarUI(); }, 80);
      }

      // Auto-sync with Focus Room soundscape or Dream Desk theme clicks
      if (state.autoSync && e.target && e.target.closest) {
        const soundBtn = e.target.closest('[data-sound], [data-v96-sound], [data-focus-scene]');
        if (soundBtn) {
          const val = soundBtn.getAttribute('data-sound') || soundBtn.getAttribute('data-v96-sound') || soundBtn.getAttribute('data-focus-scene') || soundBtn.textContent;
          syncFromContext(val);
        }
        const deskBtn = e.target.closest('[data-desk-theme], [data-theme-pack]');
        if (deskBtn) {
          const val = deskBtn.getAttribute('data-desk-theme') || deskBtn.getAttribute('data-theme-pack') || deskBtn.textContent;
          syncFromContext(val);
        }
      }
    }, true);

    // 3. Wrap window.switchTab if present
    if (typeof root.switchTab === 'function' && !root.switchTab.__v118Wrapped) {
      const orig = root.switchTab;
      const wrapped = function (tab) {
        const res = orig.apply(this, arguments);
        if (tab) activeTabId = String(tab);
        checkActiveTabGuard();
        updateTopbarUI();
        return res;
      };
      wrapped.__v118Wrapped = true;
      root.switchTab = wrapped;
    }
  }

  function mountAtmosphereLayer() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.getElementById('v118AtmosphereLayer')) return;

    layerEl = document.createElement('div');
    layerEl.id = 'v118AtmosphereLayer';
    layerEl.className = 'v118-atmosphere-layer';
    layerEl.setAttribute('aria-hidden', 'true');

    overlayImg = document.createElement('img');
    overlayImg.id = 'v118WeatherOverlayImg';
    overlayImg.className = 'v118-weather-overlay-img';
    overlayImg.alt = '';
    overlayImg.decoding = 'async';

    glCanvas = document.createElement('canvas');
    glCanvas.id = 'v118WeatherGlCanvas';
    glCanvas.className = 'v118-weather-canvas is-gl';

    c2dCanvas = document.createElement('canvas');
    c2dCanvas.id = 'v118Weather2dCanvas';
    c2dCanvas.className = 'v118-weather-canvas is-2d';

    layerEl.appendChild(overlayImg);
    layerEl.appendChild(glCanvas);
    layerEl.appendChild(c2dCanvas);
    document.body.appendChild(layerEl);

    ctx2d = c2dCanvas.getContext('2d');
    initWebGL2(glCanvas);
    resizeCanvases();
  }

  function boot() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;
    mountAtmosphereLayer();
    mountTopbarUI();
    wireSmartHooks();
    checkActiveTabGuard();
    applyVisualState();
    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }

  const API = {
    version: VERSION,
    PRESETS,
    INTENSITIES,
    STUDY_GUARD_TABS: Array.from(STUDY_GUARD_TABS),
    getState: () => Object.assign({}, state, { usingWebGL2, isStudyGuarded, activeTabId }),
    setPreset,
    setIntensity,
    setOption,
    syncFromContext,
    celebrate,
    boot
  };

  root.IeltsAtmosphereV118 = API;
})(typeof window !== 'undefined' ? window : globalThis);
