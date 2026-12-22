/**
 * TechCycle Theme Engine - core (v0_1_0)
 * IDIC: Infinite Diversity in Infinite Combinations.
 * Loaded synchronously in <head> so the saved theme paints before first render (no flash).
 * Pure, dependency-free. Everything that enters from storage, a share link or an import
 * passes through sanitize() so a theme can only ever carry colours, numbers and whitelisted keywords.
 */
(function (root) {
  'use strict';

  var KEY = 'tc.theme.v1';
  var SAVED_KEY = 'tc.themes.saved.v1';

  var FONTS = {
    outfit:       { label: 'Outfit (house)',          stack: "'Outfit', 'Inter', system-ui, sans-serif" },
    inter:        { label: 'Inter',                   stack: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif" },
    hyperlegible: { label: 'Atkinson Hyperlegible',   stack: "'Atkinson Hyperlegible', 'Inter', system-ui, sans-serif" },
    system:       { label: 'My device font',          stack: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
    serif:        { label: 'Editorial serif',         stack: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif" },
    mono:         { label: 'Technical mono',          stack: "'JetBrains Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace" },
    crimson:      { label: 'Crimson Text',            stack: "'Crimson Text', Georgia, serif" },
    cinzel:       { label: 'Cinzel',                  stack: "'Cinzel', Georgia, serif" },
    dm:           { label: 'DM Sans',                 stack: "'DM Sans', 'Inter', system-ui, sans-serif" }
  };

  var ENUMS = {
    mode: ['dark', 'light'],
    font: Object.keys(FONTS),
    density: ['compact', 'comfortable', 'spacious'],
    surface: ['glass', 'solid', 'outline'],
    fx: ['aurora', 'grid', 'none'],
    motion: ['full', 'reduced']
  };

  var PRESETS = {
    'void-gold': {
      name: 'Void & Gold', mode: 'dark', bg: '#0B0B0C', text: '#F2EFE8', accent: '#C9A84C', accent2: '#4A6FA5',
      radius: 14, blur: 20, font: 'outfit', scale: 1, density: 'comfortable', surface: 'glass', fx: 'aurora', motion: 'full'
    },
    'cyber-slate': {
      name: 'Cyber Slate', mode: 'dark', bg: '#080C14', text: '#E8EEF8', accent: '#38BDF8', accent2: '#34D399',
      radius: 12, blur: 16, font: 'inter', scale: 1, density: 'comfortable', surface: 'glass', fx: 'grid', motion: 'full'
    },
    'emerald-cycle': {
      name: 'Emerald Cycle', mode: 'dark', bg: '#06120C', text: '#EAF5EE', accent: '#34D399', accent2: '#A3E635',
      radius: 18, blur: 18, font: 'outfit', scale: 1, density: 'comfortable', surface: 'glass', fx: 'aurora', motion: 'full'
    },
    'vulcan-amber': {
      name: 'Vulcan Amber', mode: 'dark', bg: '#0A0704', text: '#FFEFD6', accent: '#FF9F1C', accent2: '#B79BE8',
      radius: 6, blur: 8, font: 'system', scale: 1, density: 'comfortable', surface: 'solid', fx: 'none', motion: 'full'
    },
    'daylight-paper': {
      name: 'Daylight Paper', mode: 'light', bg: '#F6F3EC', text: '#1B1A17', accent: '#8A6A12', accent2: '#1F6F54',
      radius: 10, blur: 0, font: 'serif', scale: 1, density: 'comfortable', surface: 'solid', fx: 'none', motion: 'full'
    },
    'high-contrast': {
      name: 'High Contrast', mode: 'dark', bg: '#000000', text: '#FFFFFF', accent: '#FFE600', accent2: '#00E5FF',
      radius: 4, blur: 0, font: 'hyperlegible', scale: 1.1, density: 'spacious', surface: 'outline', fx: 'none', motion: 'reduced'
    },
    'terminal-phosphor': {
      name: 'Terminal Phosphor', mode: 'dark', bg: '#020603', text: '#B8FFCB', accent: '#3CFF7A', accent2: '#00D1B2',
      radius: 2, blur: 0, font: 'mono', scale: 0.95, density: 'compact', surface: 'outline', fx: 'grid', motion: 'full'
    },
    'blend': {
      name: 'Sovereign Blend', mode: 'dark', bg: '#08080F', text: '#FFFFFF', accent: '#00F0FF', accent2: '#C9A84C',
      radius: 4, blur: 16, font: 'crimson', scale: 1, density: 'comfortable', surface: 'glass', fx: 'grid', motion: 'full'
    },
    'matrix': {
      name: 'Matrix Code', mode: 'dark', bg: '#020C02', text: '#E0FFE0', accent: '#39FF14', accent2: '#00F0FF',
      radius: 2, blur: 0, font: 'mono', scale: 1, density: 'compact', surface: 'outline', fx: 'grid', motion: 'full'
    },
    'medieval': {
      name: 'KoRTx Medieval', mode: 'dark', bg: '#0D0A04', text: '#F4E8C1', accent: '#C9A84C', accent2: '#00F0FF',
      radius: 8, blur: 8, font: 'crimson', scale: 1, density: 'comfortable', surface: 'solid', fx: 'none', motion: 'full'
    },
    'vulcan': {
      name: 'Vulcan Logic', mode: 'dark', bg: '#06040F', text: '#F5F3FF', accent: '#A78BFA', accent2: '#60A5FA',
      radius: 12, blur: 12, font: 'crimson', scale: 1, density: 'comfortable', surface: 'glass', fx: 'aurora', motion: 'full'
    },
    'neon_city': {
      name: 'Neon City', mode: 'dark', bg: '#080010', text: '#FFE4F0', accent: '#FF2D78', accent2: '#00F0FF',
      radius: 10, blur: 16, font: 'dm', scale: 1, density: 'comfortable', surface: 'glass', fx: 'grid', motion: 'full'
    },
    'ancient_scroll': {
      name: 'Ancient Scroll', mode: 'dark', bg: '#0C0A06', text: '#F5E6C8', accent: '#D4A853', accent2: '#8B6914',
      radius: 6, blur: 0, font: 'crimson', scale: 1, density: 'comfortable', surface: 'solid', fx: 'none', motion: 'full'
    },
    'deep_space': {
      name: 'Deep Space', mode: 'dark', bg: '#02020A', text: '#F0F0FF', accent: '#E0E0FF', accent2: '#60A5FA',
      radius: 4, blur: 12, font: 'dm', scale: 1, density: 'comfortable', surface: 'glass', fx: 'grid', motion: 'full'
    },
    'blood_iron': {
      name: 'Blood and Iron', mode: 'dark', bg: '#0A0202', text: '#FEE2E2', accent: '#DC2626', accent2: '#9CA3AF',
      radius: 4, blur: 8, font: 'crimson', scale: 1, density: 'comfortable', surface: 'solid', fx: 'none', motion: 'full'
    }
  };

  /* ---------- colour math ---------- */
  function hex2rgb(h) {
    h = String(h).replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgb2hex(a) {
    return '#' + a.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    }).join('').toUpperCase();
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex([0, 1, 2].map(function (i) { return A[i] + (B[i] - A[i]) * t; }));
  }
  function lum(h) {
    var c = hex2rgb(h).map(function (v) {
      v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var l1 = lum(a), l2 = lum(b);
    if (l1 < l2) { var t = l1; l1 = l2; l2 = t; }
    return (l1 + 0.05) / (l2 + 0.05);
  }
  function readableOn(bg) {
    return contrast('#0B0B0C', bg) >= contrast('#FFFFFF', bg) ? '#0B0B0C' : '#FFFFFF';
  }
  function ensure(fg, bg, min, toward) {
    var out = fg, t = 0;
    toward = toward || (lum(bg) < 0.4 ? '#FFFFFF' : '#000000');
    while (contrast(out, bg) < min && t < 1) { t += 0.05; out = mix(fg, toward, t); }
    return out;
  }
  function rgba(h, a) { var c = hex2rgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  /* ---------- validation ---------- */
  var HEX = /^#[0-9a-fA-F]{6}$/;
  function clamp(n, lo, hi, d) { n = Number(n); return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; }
  function pick(v, list, d) { return list.indexOf(v) > -1 ? v : d; }

  function sanitize(t) {
    var base = PRESETS['blend'];
    t = (t && typeof t === 'object') ? t : {};
    var out = {
      v: 1,
      name: String(t.name || 'My Theme').replace(/[^\w &'\-.]/g, '').slice(0, 32) || 'My Theme',
      mode: pick(t.mode, ENUMS.mode, base.mode),
      bg: HEX.test(t.bg) ? t.bg.toUpperCase() : base.bg,
      text: HEX.test(t.text) ? t.text.toUpperCase() : base.text,
      accent: HEX.test(t.accent) ? t.accent.toUpperCase() : base.accent,
      accent2: HEX.test(t.accent2) ? t.accent2.toUpperCase() : base.accent2,
      radius: clamp(t.radius, 0, 28, base.radius),
      blur: clamp(t.blur, 0, 36, base.blur),
      font: pick(t.font, ENUMS.font, base.font),
      scale: clamp(t.scale, 0.85, 1.35, 1),
      density: pick(t.density, ENUMS.density, base.density),
      surface: pick(t.surface, ENUMS.surface, base.surface),
      fx: pick(t.fx, ENUMS.fx, base.fx),
      motion: pick(t.motion, ENUMS.motion, base.motion)
    };
    if (t.preset && PRESETS[t.preset]) out.preset = t.preset;
    return out;
  }

  /* ---------- derivation ---------- */
  function derive(raw) {
    var t = sanitize(raw);
    var dark = lum(t.bg) < 0.4;
    var text = ensure(t.text, t.bg, 7);
    var text2 = ensure(mix(text, t.bg, 0.16), t.bg, 4.5);
    var muted = ensure(mix(text, t.bg, 0.4), t.bg, 4.5);
    var bg2 = mix(t.bg, text, dark ? 0.05 : 0.04);
    var surfaceSolid = mix(t.bg, text, dark ? 0.08 : 0.025);
    var surface2 = mix(t.bg, text, dark ? 0.14 : 0.07);
    var surface = t.surface === 'glass' ? rgba(surfaceSolid, 0.62)
                : t.surface === 'outline' ? 'transparent'
                : surfaceSolid;
    var accentText = ensure(t.accent, t.bg, 4.5);
    var accent2Text = ensure(t.accent2, t.bg, 4.5);
    var gap = { compact: 0.8, comfortable: 1, spacious: 1.25 }[t.density];

    var fx = 'none';
    if (t.fx === 'aurora') {
      fx = 'radial-gradient(60rem 36rem at 12% -8%, ' + rgba(t.accent, dark ? 0.16 : 0.12) + ', transparent 60%),' +
           'radial-gradient(50rem 34rem at 96% 8%, ' + rgba(t.accent2, dark ? 0.16 : 0.10) + ', transparent 58%)';
    } else if (t.fx === 'grid') {
      var g = rgba(text, dark ? 0.045 : 0.06);
      fx = 'linear-gradient(' + g + ' 1px, transparent 1px), linear-gradient(90deg, ' + g + ' 1px, transparent 1px)';
    }

    return {
      theme: t,
      dark: dark,
      themeColor: t.bg,
      vars: {
        '--bg': t.bg, '--bg-2': bg2,
        '--surface': surface, '--surface-solid': surfaceSolid, '--surface-2': surface2,
        '--border': rgba(text, 0.14), '--border-strong': rgba(text, 0.3),
        '--text': text, '--text-2': text2, '--muted': muted,
        '--accent': t.accent, '--accent-2': t.accent2,
        '--accent-text': accentText, '--accent-2-text': accent2Text,
        '--accent-ink': readableOn(t.accent), '--accent-soft': rgba(t.accent, 0.14),
        '--accent-2-soft': rgba(t.accent2, 0.16),
        '--ok': dark ? '#4ADE80' : '#14753F', '--warn': dark ? '#FBBF24' : '#8A5A00', '--danger': dark ? '#FB7185' : '#B42318',
        '--radius': t.radius + 'px', '--radius-sm': Math.max(2, Math.round(t.radius * 0.5)) + 'px',
        '--blur': t.blur + 'px', '--space': String(gap),
        '--font-body': FONTS[t.font].stack,
        '--fx': fx,
        '--fx-size': t.fx === 'grid' ? '44px 44px' : 'auto'
      },
      report: {
        text: contrast(text, t.bg),
        muted: contrast(muted, t.bg),
        accentOnBg: contrast(t.accent, t.bg),
        button: contrast(readableOn(t.accent), t.accent)
      }
    };
  }

  /* ---------- apply / persist ---------- */
  var current = null;
  var listeners = [];

  function apply(raw) {
    var d = derive(raw);
    var el = document.documentElement;
    for (var k in d.vars) { if (Object.prototype.hasOwnProperty.call(d.vars, k)) el.style.setProperty(k, d.vars[k]); }
    el.style.colorScheme = d.dark ? 'dark' : 'light';
    el.style.fontSize = (d.theme.scale * 100) + '%';
    el.setAttribute('data-theme', d.theme.preset || 'custom');
    el.setAttribute('data-motion', d.theme.motion);
    el.setAttribute('data-surface', d.theme.surface);
    el.setAttribute('data-fx', d.theme.fx);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', d.themeColor);
    current = d.theme;
    listeners.forEach(function (fn) { try { fn(d); } catch (e) { /* listener errors never break theming */ } });
    return d;
  }

  function store(t) { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch (e) { /* private mode: theme still applies for this visit */ } }

  function systemDefault() {
    var mm = function (q) { return root.matchMedia && root.matchMedia(q).matches; };
    var id = 'blend';
    if (mm('(prefers-contrast: more)')) id = 'high-contrast';
    else if (mm('(prefers-color-scheme: light)')) id = 'daylight-paper';
    var t = sanitize(PRESETS[id]); t.preset = id;
    if (mm('(prefers-reduced-motion: reduce)')) t.motion = 'reduced';
    return t;
  }

  /* share-link encoding: compact JSON -> base64url */
  function encode(t) {
    var s = sanitize(t); delete s.v;
    var json = JSON.stringify(s);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      var b = String(str).replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      return sanitize(JSON.parse(decodeURIComponent(escape(atob(b)))));
    } catch (e) { return null; }
  }

  function load() {
    try {
      var q = new URLSearchParams(root.location.search).get('t');
      if (q) { var shared = decode(q); if (shared) { store(shared); return shared; } }
    } catch (e) { /* ignore malformed query */ }
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return sanitize(JSON.parse(raw));
    } catch (e) { /* fall through to device default */ }
    return systemDefault();
  }

  function listSaved() {
    try { var a = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); return Array.isArray(a) ? a.map(sanitize).slice(0, 24) : []; }
    catch (e) { return []; }
  }
  function writeSaved(list) { try { localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 24))); } catch (e) { /* ignore */ } }

  root.TCTheme = {
    PRESETS: PRESETS, FONTS: FONTS, ENUMS: ENUMS,
    util: { mix: mix, lum: lum, contrast: contrast, readableOn: readableOn, ensure: ensure, rgba: rgba },
    sanitize: sanitize, derive: derive, encode: encode, decode: decode,
    get: function () { return current ? JSON.parse(JSON.stringify(current)) : null; },
    set: function (t, persist) { var d = apply(t); if (persist !== false) store(d.theme); return d; },
    preset: function (id, persist) {
      if (!PRESETS[id]) return null;
      var t = sanitize(PRESETS[id]); t.preset = id;
      return this.set(t, persist);
    },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } return apply(systemDefault()); },
    onChange: function (fn) { listeners.push(fn); },
    saved: {
      list: listSaved,
      add: function (t) {
        var s = sanitize(t); delete s.preset;
        var list = listSaved().filter(function (x) { return x.name !== s.name; });
        list.unshift(s); writeSaved(list); return list;
      },
      remove: function (name) { var list = listSaved().filter(function (x) { return x.name !== name; }); writeSaved(list); return list; }
    }
  };

  /* Prelaunch holds the first paint on matrix. The page calls preset("matrix") itself. */
  if (!root.TC_THEME_HOLD) apply(load());
})(window);
