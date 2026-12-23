/**
 * Bachat Fresh Mart — 3D supermarket engine (v4 rebuild).
 * ---------------------------------------------------------------------------
 * A real, walkable supermarket scene driven by the live Bachat catalog:
 * entrance with sliding doors, welcome signage, checkout counters with a
 * billing display, trolley parking, produce crates, a fridge wall, gondola
 * aisles with shelf labels, a pushable metal trolley that mirrors the
 * server-confirmed cart, first-person + touch navigation with collisions,
 * quality presets and an FPS autoscaler.
 *
 * Depends on: THREE (assets/js/v3d/three.min.js, r158, locally bundled).
 * Consumed by: assets/js/v3d/store-ui.js which owns all DOM/HUD.
 *
 * Exposes: window.BachatV3D.create(host, options) → api (see bottom).
 * All geometry is procedural (no external assets) → works offline and on
 * shared hosting with zero CDN dependencies.
 */
(function () {
  'use strict';

  /* ======================================================================
   *  Small utilities
   * ==================================================================== */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function damp(current, target, lambda, dt) { return lerp(current, target, 1 - Math.exp(-lambda * dt)); }
  function shortAngle(a, b) {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  /** Quality presets (auto-picked per device, user-switchable in the HUD). */
  const QUALITY = {
    low:  { dprCap: 0.85, shadows: false, ceilingLights: 6, anisotropy: 1, aa: false, lightIntensity: 0.9 },
    medium: { dprCap: 1.25, shadows: true, shadowMap: 1024, ceilingLights: 10, anisotropy: 2, aa: true, lightIntensity: 1.0 },
    high: { dprCap: 2.0, shadows: true, shadowMap: 2048, ceilingLights: 14, anisotropy: 4, aa: true, lightIntensity: 1.08 },
  };

  /* ======================================================================
   *  Store layout constants (meters)
   * ==================================================================== */
  const L = {
    minX: -16, maxX: 16, minZ: -13, maxZ: 13, wallH: 4.0,
    doorZ: 12.9, doorHalfW: 1.6,
    // gondola rows: center z per row, run along x
    rows: [
      { z: -7.5, x0: -13.5, x1: -1.5 },
      { z: -3.0, x0: -13.5, x1: -1.5 },
      { z: 1.5, x0: -13.5, x1: -1.5 },
    ],
    shelfBoards: [0.34, 0.94, 1.54, 2.06], // board heights (top surface)
    gondolaD: 0.92,                        // shelf depth per side
    // produce zone (north-east)
    produce: { cx: 10, cz: -8.5, w: 6.4, d: 5.2 },
    // fridge wall along north wall
    fridge: { xs: [-9.2, -4.6, 0, 4.6], z: -12.15, w: 3.6, h: 2.7, d: 1.05 },
    // checkout counters (west side), staff behind (further west)
    checkout: { x: -12.6, zs: [4.4, 7.6, 10.8], w: 1.7, d: 2.3 },
    checkoutZone: { minX: -14.4, maxX: -9.0, minZ: 3.0, maxZ: 12.4 },
    // trolley parking (east of entrance)
    parking: { cx: 9.4, cz: 10.6, w: 3.4, d: 2.4 },
    eye: 1.62,                             // eye height
  };

  const COL = {
    wall: 0xf2ede4, accent: 0x1e8a44, accent2: 0xf7c845, floor: 0xe8e4dc,
    metal: 0xb9bfc7, dark: 0x39424a, shelf: 0x9aa2ab, board: 0xcfd5db,
    crate: 0x8a5a2b, crateIn: 0xd9b98c, glass: 0xbfe3ef, screen: 0x0e1a12,
  };

  /* ======================================================================
   *  Procedural textures
   * ==================================================================== */
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  function makeFloorTexture() {
    return canvasTex(512, 512, (g) => {
      g.fillStyle = '#e9e6df'; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = 'rgba(190,186,178,0.9)'; g.lineWidth = 3;
      for (let i = 0; i <= 4; i++) {
        g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke();
        g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke();
      }
      g.fillStyle = 'rgba(180,175,166,0.35)';
      for (let i = 0; i < 400; i++) {
        g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      }
    });
  }

  function makeWallTexture() {
    return canvasTex(512, 256, (g) => {
      g.fillStyle = '#f3eee5'; g.fillRect(0, 0, 512, 256);
      g.fillStyle = 'rgba(210,203,192,0.5)';
      for (let i = 0; i < 600; i++) {
        g.fillRect(Math.random() * 512, Math.random() * 256, 3, 2);
      }
    });
  }

  function signTexture(title, sub, bgHex, fgHex) {
    return canvasTex(1024, 256, (g) => {
      g.fillStyle = bgHex; g.fillRect(0, 0, 1024, 256);
      g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(0, 0, 1024, 10);
      g.fillStyle = fgHex; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '800 92px Inter, system-ui, sans-serif';
      let txt = title;
      while (g.measureText(txt).width > 940 && txt.length > 4) txt = txt.slice(0, -2);
      g.fillText(txt, 512, 104);
      if (sub) {
        g.font = '600 44px Inter, system-ui, sans-serif';
        g.fillStyle = 'rgba(255,255,255,0.85)';
        let sub2 = sub;
        while (g.measureText(sub2).width > 940 && sub2.length > 4) sub2 = sub2.slice(0, -2);
        g.fillText(sub2, 512, 196);
      }
    });
  }

  function priceLabelTexture(name, pack, price) {
    return canvasTex(256, 84, (g) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 84);
      g.fillStyle = '#1e8a44'; g.fillRect(0, 0, 256, 7);
      g.fillStyle = '#173a26'; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.font = '600 21px Inter, system-ui, sans-serif';
      let n = name;
      while (g.measureText(n).width > 150 && n.length > 4) n = n.slice(0, -2);
      g.fillText(n, 10, 34);
      g.fillStyle = '#5b6b5e'; g.font = '500 16px Inter, system-ui, sans-serif';
      let p = pack;
      while (g.measureText(p).width > 150 && p.length > 3) p = p.slice(0, -1);
      g.fillText(p, 10, 62);
      g.fillStyle = '#1e8a44'; g.font = '800 27px Inter, system-ui, sans-serif'; g.textAlign = 'right';
      g.fillText('₹' + (price % 1 === 0 ? price : price.toFixed(2)), 246, 44);
    });
  }

  function fallbackProductTexture(name) {
    const initials = (name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    return canvasTex(256, 256, (g) => {
      const grad = g.createLinearGradient(0, 0, 256, 256);
      grad.addColorStop(0, '#1e8a44'); grad.addColorStop(1, '#0f5a2c');
      g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.font = '800 110px Inter, system-ui, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(initials, 128, 118);
      g.font = '700 26px Inter, system-ui, sans-serif';
      g.fillText('BACHAT', 128, 208);
    });
  }

  function trolleyQtyTexture(n) {
    return canvasTex(128, 128, (g) => {
      g.clearRect(0, 0, 128, 128);
      g.fillStyle = '#1e8a44';
      g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '800 58px Inter, system-ui, sans-serif';
      g.fillText(String(n), 64, 66);
    });
  }

  /* ======================================================================
   *  WebAudio sound effects (procedural — no audio files needed)
   * ==================================================================== */
  function makeSfx(enabled) {
    let ctx = null;
    function ac() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') { ctx.resume(); }
      return ctx;
    }
    function tone(freq, dur, type, gainV, when) {
      if (!enabled()) return;
      const c = ac(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, c.currentTime + (when || 0));
      g.gain.exponentialRampToValueAtTime(gainV || 0.15, c.currentTime + (when || 0) + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + (when || 0) + dur);
      o.connect(g).connect(c.destination);
      o.start(c.currentTime + (when || 0));
      o.stop(c.currentTime + (when || 0) + dur + 0.05);
    }
    return {
      add() { tone(660, 0.12, 'triangle', 0.16); tone(880, 0.14, 'triangle', 0.12, 0.09); },
      remove() { tone(420, 0.1, 'triangle', 0.10); tone(300, 0.12, 'triangle', 0.08, 0.07); },
      door() { tone(240, 0.5, 'sawtooth', 0.05); tone(360, 0.4, 'sine', 0.05, 0.1); },
      chime() { tone(523, 0.2, 'sine', 0.10); tone(659, 0.2, 'sine', 0.10, 0.12); tone(784, 0.3, 'sine', 0.10, 0.24); },
      error() { tone(200, 0.18, 'square', 0.08); },
      checkout() { tone(523, 0.1, 'sine', 0.1); tone(523, 0.1, 'sine', 0.1, 0.14); tone(1046, 0.25, 'sine', 0.12, 0.28); },
    };
  }

  /* ======================================================================
   *  Trolley builder (metal supermarket trolley with 4 wheels)
   * ==================================================================== */
  function buildTrolley(mats) {
    const g = new THREE.Group();
    const basketY = 0.52, basketW = 0.64, basketD = 0.46, basketH = 0.36;

    // basket: semi-transparent bin + edge frame
    const bin = new THREE.Mesh(
      new THREE.BoxGeometry(basketW, basketH, basketD),
      mats.basket
    );
    bin.position.y = basketY;
    g.add(bin);

    const frameMat = mats.metal;
    const bar = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameMat);
      m.position.set(x, y, z);
      m.castShadow = true;
      g.add(m);
      return m;
    };
    // vertical corner posts
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      bar(0.03, basketH, 0.03, sx * basketW / 2, basketY, sz * basketD / 2);
    });
    // top rim
    bar(basketW + 0.03, 0.03, 0.03, 0, basketY + basketH / 2, -basketD / 2);
    bar(basketW + 0.03, 0.03, 0.03, 0, basketY + basketH / 2, basketD / 2);
    bar(0.03, 0.03, basketD + 0.03, -basketW / 2, basketY + basketH / 2, 0);
    bar(0.03, 0.03, basketD + 0.03, basketW / 2, basketY + basketH / 2, 0);
    // lower rails
    bar(basketW, 0.03, 0.03, 0, basketY - basketH / 2, -basketD / 2);
    bar(basketW, 0.03, 0.03, 0, basketY - basketH / 2, basketD / 2);
    // basket bottom
    bar(basketW * 0.96, 0.02, basketD * 0.96, 0, basketY - basketH / 2 + 0.01, 0);

    // chassis legs to wheel base
    bar(0.035, 0.3, 0.035, -basketW / 2 + 0.05, 0.25, -basketD / 2 + 0.05);
    bar(0.035, 0.3, 0.035, basketW / 2 - 0.05, 0.25, -basketD / 2 + 0.05);
    bar(0.035, 0.3, 0.035, -basketW / 2 + 0.05, 0.25, basketD / 2 - 0.05);
    bar(0.035, 0.3, 0.035, basketW / 2 - 0.05, 0.25, basketD / 2 - 0.05);

    // handle (trapezoid shape)
    bar(0.03, 0.03, 0.36, -0.22, 0.94, basketD / 2 + 0.05);
    bar(0.03, 0.03, 0.36, 0.22, 0.94, basketD / 2 + 0.05);
    bar(0.5, 0.04, 0.05, 0, 1.0, basketD / 2 + 0.21);
    bar(0.03, 0.14, 0.03, -0.24, 0.92, basketD / 2 + 0.21);
    bar(0.03, 0.14, 0.03, 0.24, 0.92, basketD / 2 + 0.21);

    // 4 swivel wheels (rotation-animated)
    const wheels = [];
    const wheelGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12);
    [[-0.24, -0.16], [0.24, -0.16], [-0.24, 0.16], [0.24, 0.16]].forEach(([wx, wz]) => {
      const wg = new THREE.Group();
      const w = new THREE.Mesh(wheelGeo, mats.dark);
      w.rotation.z = Math.PI / 2;
      w.castShadow = true;
      wg.add(w);
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.03), frameMat);
      fork.position.y = 0.08;
      wg.add(fork);
      wg.position.set(wx, 0.07, wz);
      g.add(wg);
      wheels.push(w);
    });

    // Bachat brand plate on the front of the basket
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.13),
      new THREE.MeshBasicMaterial({ map: signTexture('BACHAT', 'fresh mart', '#1e8a44', '#f7c845'), transparent: false })
    );
    plate.position.set(0, basketY - 0.05, basketD / 2 + 0.006);
    g.add(plate);

    return { group: g, wheels, basketTop: basketY + basketH / 2, basketBottom: basketY - basketH / 2, basketW, basketD };
  }

  /* ======================================================================
   *  createVirtualStore — main factory
   * ==================================================================== */
  function createVirtualStore(host, options) {
    const opts = options || {};
    const lang = opts.lang || {};
    const Q = opts.categories || [];
    const P = opts.products || [];
    const feats = opts.features || {};

    let quality = opts.quality || 'medium';
    let sensitivity = opts.sensitivity || 1.0;
    const sfx = makeSfx(() => opts.soundEnabled && feats.v3d_sound !== false);

    /* ---------- renderer / scene / camera ---------- */
    const renderer = new THREE.WebGLRenderer({ antialias: QUALITY[quality].aa, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY[quality].dprCap));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = QUALITY[quality].shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.width = '100%';   // CSS size is always the host size;
    renderer.domElement.style.height = '100%';  // the autoscaler only changes resolution.

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6fbf4);
    scene.fog = new THREE.Fog(0xf6fbf4, 26, 60);

    const camera = new THREE.PerspectiveCamera(68, 1, 0.05, 80);

    const disposables = [];
    const track = (x) => { disposables.push(x); return x; };
    const mat = (m) => track(m);

    /* ---------- lights ---------- */
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8d2c6, 0.85);
    scene.add(hemi);
    const amb = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(amb);
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(6, 12, 8);
    key.castShadow = QUALITY[quality].shadows;
    if (key.castShadow) {
      key.shadow.mapSize.set(QUALITY[quality].shadowMap, QUALITY[quality].shadowMap);
      key.shadow.camera.left = -20; key.shadow.camera.right = 20;
      key.shadow.camera.top = 20; key.shadow.camera.bottom = -20;
      key.shadow.bias = -0.0004;
    }
    scene.add(key);

    /* ---------- floor / walls / ceiling ---------- */
    const W = L.maxX - L.minX, D = L.maxZ - L.minZ;
    const floorMat = mat(new THREE.MeshLambertMaterial({ map: track(makeFloorTexture()) }));
    const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(W, D)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallTex = track(makeWallTexture());
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
    const wallMat = mat(new THREE.MeshLambertMaterial({ map: wallTex }));
    function wall(w, h, x, y, z, ry) {
      const m = new THREE.Mesh(track(new THREE.BoxGeometry(w, h, 0.18)), wallMat);
      m.position.set(x, y, z);
      if (ry) m.rotation.y = ry;
      m.receiveShadow = true;
      scene.add(m);
      return m;
    }
    wall(W, L.wallH, 0, L.wallH / 2, L.minZ - 0.09);           // north
    wall(W, L.wallH, 0, L.wallH / 2, L.maxZ + 0.09);           // south
    wall(D, L.wallH, L.minX - 0.09, L.wallH / 2, 0, Math.PI / 2); // west
    wall(D, L.wallH, L.maxX + 0.09, L.wallH / 2, 0, Math.PI / 2); // east

    // green accent stripe on walls
    const stripeMat = mat(new THREE.MeshBasicMaterial({ color: COL.accent }));
    [[W, 0, L.minZ + 0.1, 0], [W, 0, L.maxZ - 0.1, 0], [D, L.minX + 0.1, 0, Math.PI / 2], [D, L.maxX - 0.1, 0, Math.PI / 2]]
      .forEach(([len, x, z, ry]) => {
        const s = new THREE.Mesh(track(new THREE.BoxGeometry(len, 0.22, 0.02)), stripeMat);
        s.position.set(x, 2.6, z);
        s.rotation.y = ry;
        scene.add(s);
      });

    // ceiling
    const ceilMat = mat(new THREE.MeshLambertMaterial({ color: 0xf7f7f2 }));
    const ceil = new THREE.Mesh(track(new THREE.PlaneGeometry(W, D)), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.y = L.wallH;
    scene.add(ceil);

    // ceiling light panels (emissive) + a few real point lights by quality
    const lightPanelMat = mat(new THREE.MeshBasicMaterial({ color: 0xfffbe8 }));
    const panelGeo = track(new THREE.BoxGeometry(1.7, 0.06, 0.5));
    const panelCount = QUALITY[quality].ceilingLights;
    for (let i = 0; i < panelCount; i++) {
      const px = L.minX + 2 + ((i % 5) + 0.5) * (W - 4) / 5;
      const pz = L.minZ + 2 + Math.floor(i / 5) * ((D - 4) / Math.max(1, Math.ceil(panelCount / 5) - 1) || 1);
      const p = new THREE.Mesh(panelGeo, lightPanelMat);
      p.position.set(clamp(px, L.minX + 2, L.maxX - 2), L.wallH - 0.05, clamp(pz, L.minZ + 2, L.maxZ - 2));
      scene.add(p);
    }
    const realLights = quality === 'low' ? 2 : quality === 'medium' ? 4 : 6;
    for (let i = 0; i < realLights; i++) {
      const pl = new THREE.PointLight(0xfff4de, QUALITY[quality].lightIntensity * 0.55, 16, 2);
      pl.position.set(L.minX + 4 + (i % 3) * 12, L.wallH - 0.6, L.minZ + 4 + Math.floor(i / 3) * 9);
      scene.add(pl);
    }

    /* ---------- entrance: sliding doors + signage + doormat ---------- */
    const doorMatGlass = mat(new THREE.MeshPhysicalMaterial({
      color: 0xcfeaf2, transparent: true, opacity: 0.32, roughness: 0.15, metalness: 0.1,
    }));
    const doorFrameMat = mat(new THREE.MeshStandardMaterial({ color: COL.dark, metalness: 0.6, roughness: 0.4 }));
    const doorL = new THREE.Mesh(track(new THREE.BoxGeometry(L.doorHalfW, 2.7, 0.06)), doorMatGlass);
    const doorR = doorL.clone();
    doorL.position.set(-L.doorHalfW / 2, 1.35, L.doorZ);
    doorR.position.set(L.doorHalfW / 2, 1.35, L.doorZ);
    scene.add(doorL, doorR);
    [doorL, doorR].forEach((d) => {
      const fr = new THREE.Mesh(track(new THREE.BoxGeometry(0.07, 2.7, 0.08)), doorFrameMat);
      fr.position.x = d.position.x < 0 ? -L.doorHalfW : L.doorHalfW;
      d.add(fr);
    });
    let doorOpen = 0; // 0..1 animated

    // welcome signage above the entrance (inside face)
    const welcome = new THREE.Mesh(
      track(new THREE.PlaneGeometry(7.6, 1.9)),
      mat(new THREE.MeshBasicMaterial({ map: track(signTexture('BACHAT FRESH MART', lang.welcome_sub || 'Welcome — har society ki smart bachat', '#14532d', '#f7c845')) }))
    );
    welcome.position.set(0, 3.0, L.maxZ - 0.25);
    scene.add(welcome);

    // doormat
    const matMat = mat(new THREE.MeshLambertMaterial({ color: 0x2f6b45 }));
    const doormat = new THREE.Mesh(track(new THREE.BoxGeometry(3.4, 0.02, 1.1)), matMat);
    doormat.position.set(0, 0.011, L.maxZ - 0.9);
    scene.add(doormat);

    // EXIT sign (south-east)
    const exitSign = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1.5, 0.5)),
      mat(new THREE.MeshBasicMaterial({ map: track(signTexture('EXIT', '', '#0f5a2c', '#ffffff')) }))
    );
    exitSign.position.set(13.4, 2.7, L.maxZ - 0.3);
    scene.add(exitSign);

    /* ---------- collision registry ---------- */
    const solids = [];
    function addSolid(minX, maxX, minZ, maxZ) { solids.push({ minX, maxX, minZ, maxZ }); }
    function collide(x, z) {
      const r = 0.30; // player radius
      for (const s of solids) {
        if (x > s.minX - r && x < s.maxX + r && z > s.minZ - r && z < s.maxZ + r) return true;
      }
      return false;
    }

    // walls as solids
    addSolid(L.minX - 1, L.minX + 0.12, L.minZ - 1, L.maxZ + 1);
    addSolid(L.maxX - 0.12, L.maxX + 1, L.minZ - 1, L.maxZ + 1);
    addSolid(L.minX - 1, -L.doorHalfW - 0.05, L.maxZ - 0.12, L.maxZ + 1); // south wall (left of door)
    addSolid(L.doorHalfW + 0.05, L.maxX + 1, L.maxZ - 0.12, L.maxZ + 1);  // south wall (right of door)

    /* ---------- product visual resources ---------- */
    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');
    const texCache = new Map(); // url → THREE.Texture
    function productTexture(url, name) {
      if (texCache.has(url)) return texCache.get(url);
      const tex = texLoader.load(url, () => { /* async ready */ }, undefined, () => { /* onerror → keep fallback */ });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = QUALITY[quality].anisotropy;
      texCache.set(url, tex);
      return tex;
    }

    // body/label shared geometries
    const boxGeo = track(new THREE.BoxGeometry(1, 1, 1));
    const cylGeo = track(new THREE.CylinderGeometry(0.5, 0.5, 1, 14));
    const labelGeo = track(new THREE.PlaneGeometry(1, 1));

    // per-product resources: material pair + instanced meshes are created per product
    const productResources = new Map(); // productId → {matBody, matLabel, kind}
    const aimables = [];                // raycast targets
    const productAnchors = new Map();   // productId → first Vector3 (for animations)

    function shapeFor(p) {
      const n = (p.name || '').toLowerCase();
      if (/oil|shampoo|liquid|juice|ghee|sanitizer/.test(n)) return 'bottle';
      if (/atta|flour|rice|dal|sugar|salt|masala|chilli|powder/.test(n)) return 'carton';
      if (/milk|curd|dahi|paneer|butter|cream/.test(n)) return 'cartonSmall';
      return 'box';
    }
    function dimsFor(kind, pack) {
      const big = /kg|l\b|pack/.test(pack || '');
      switch (kind) {
        case 'bottle': return { w: 0.18, h: big ? 0.44 : 0.34, d: 0.18 };
        case 'carton': return { w: big ? 0.28 : 0.22, h: big ? 0.38 : 0.30, d: big ? 0.18 : 0.14 };
        case 'cartonSmall': return { w: 0.18, h: 0.26, d: 0.12 };
        default: return { w: 0.22, h: 0.32, d: 0.14 };
      }
    }

    function resourcesFor(p) {
      let r = productResources.get(p.id);
      if (r) return r;
      const kind = shapeFor(p);
      const img = p.imageUrl && /^https?:|^\//.test(p.imageUrl) ? p.imageUrl : '';
      const bodyColor = new THREE.Color().setHSL(((p.categoryId * 47) % 360) / 360, 0.32, 0.72);
      const matBody = mat(new THREE.MeshLambertMaterial({ color: bodyColor, emissive: 0x000000 }));
      const labelTex = img
        ? productTexture(img, p.name)
        : track(fallbackProductTexture(p.name));
      const matLabel = mat(new THREE.MeshBasicMaterial({ map: labelTex }));
      // soft fallback behind image (label plane shows the image; body colored)
      r = { matBody, matLabel, kind };
      productResources.set(p.id, r);
      return r;
    }

    /* ---------- shelf placement engine ---------- */
    const shelfBoardMat = mat(new THREE.MeshLambertMaterial({ color: COL.board }));
    const shelfFrameMat = mat(new THREE.MeshLambertMaterial({ color: COL.shelf }));
    const shelfBackMat = mat(new THREE.MeshLambertMaterial({ color: 0xe4e7ea }));

    function buildGondola(runLen) {
      const g = new THREE.Group();
      const back = new THREE.Mesh(track(new THREE.BoxGeometry(runLen, 2.3, 0.05)), shelfBackMat);
      back.position.y = 1.15;
      back.castShadow = true;
      g.add(back);
      L.shelfBoards.forEach((y, i) => {
        const b = new THREE.Mesh(track(new THREE.BoxGeometry(runLen, 0.035, L.gondolaD)), shelfBoardMat);
        b.position.set(0, y - 0.017, L.gondolaD / 2 - 0.06);
        b.castShadow = true; b.receiveShadow = true;
        g.add(b);
        const b2 = b.clone();
        b2.position.z = -L.gondolaD / 2 + 0.06;
        g.add(b2);
        if (i === 0) {
          // plinth base
          const pl = new THREE.Mesh(track(new THREE.BoxGeometry(runLen, 0.12, L.gondolaD * 2)), shelfFrameMat);
          pl.position.y = 0.06;
          g.add(pl);
        }
      });
      // end frames
      [-runLen / 2, runLen / 2].forEach((x) => {
        const end = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 2.3, L.gondolaD * 2)), shelfFrameMat);
        end.position.set(x, 1.15, 0);
        end.castShadow = true;
        g.add(end);
      });
      return g;
    }

    /**
     * Place one product along a shelf board like a real supermarket:
     * tight front-by-front facings inside a contiguous segment.
     * `cursor` on each anchor advances so successive products fill the run
     * left → right; when a board runs out, the next board is used.
     */
    function placeProductOnBoards(p, anchors) {
      const res = resourcesFor(p);
      const dims = dimsFor(res.kind, p.packSize);
      const isBottle = res.kind === 'bottle';
      const bodyGeo = isBottle ? cylGeo : boxGeo;
      anchors.forEach((a) => { if (a.cursor === undefined) a.cursor = 0; });
      const spots = [];
      const facings = Math.max(2, Math.min(6, Math.round(1.6 / (dims.w + 0.05)))); // ~1.6 m segment per product
      let remaining = facings;
      for (const a of anchors) {
        const gap = 0.035;
        while (remaining > 0 && a.cursor + dims.w <= a.len) {
          const localX = a.cursor + dims.w / 2 - a.len / 2;
          spots.push({
            x: a.x + (a.ry ? localX : localX),
            y: a.y + dims.h / 2 + 0.02,
            z: a.z,
            ry: a.ry || 0,
          });
          a.cursor += dims.w + gap;
          remaining--;
        }
        if (remaining <= 0) break;
      }
      // any facings that did not fit stay as extras near the segment start
      if (remaining > 0 && spots.length) {
        const a = anchors[0];
        for (let i = 0; i < remaining; i++) {
          spots.push({ x: a.x - a.len / 2 + 0.1 + i * (dims.w + 0.035), y: a.y + dims.h / 2 + 0.02, z: a.z, ry: a.ry || 0 });
        }
      }
      const im = new THREE.InstancedMesh(bodyGeo, res.matBody, spots.length);
      im.castShadow = true;
      const labels = new THREE.InstancedMesh(labelGeo, res.matLabel, spots.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const pos = new THREE.Vector3();
      const scl = new THREE.Vector3();
      spots.forEach((s, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.ry);
        pos.set(s.x, s.y, s.z);
        if (isBottle) scl.set(dims.w, dims.h, dims.w);
        else scl.set(dims.w, dims.h, dims.d);
        m4.compose(pos, q, scl);
        im.setMatrixAt(i, m4);
        // label on the front face
        pos.x += Math.sin(s.ry) * (isBottle ? dims.w / 2 : dims.d / 2 + 0.006) * -1;
        pos.z += Math.cos(s.ry) * (isBottle ? dims.w / 2 : dims.d / 2 + 0.006) * -1;
        pos.y = s.y;
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.ry + Math.PI);
        scl.set(dims.w * 0.95, isBottle ? dims.h * 0.55 : dims.h * 0.8, 1);
        m4.compose(pos, q, scl);
        labels.setMatrixAt(i, m4);
      });
      im.userData = { productId: p.id };
      labels.userData = { productId: p.id };
      im.count = spots.length;
      labels.count = spots.length;
      // CRITICAL: upload the instance matrices to the GPU (setMatrixAt does
      // not flag the buffer by itself) and compute instance-aware bounds.
      im.instanceMatrix.needsUpdate = true;
      labels.instanceMatrix.needsUpdate = true;
      // instances are positioned via instanceMatrix with the mesh at origin —
      // default bounds are wrong, so disable culling to avoid wrong culling.
      im.frustumCulled = false;
      labels.frustumCulled = false;
      im.computeBoundingSphere();
      scene.add(im, labels);
      aimables.push(im, labels);
      // Add a few real mesh facings in front of every instanced shelf segment.
      // These remain visible even on devices with aggressive instancing/culling.
      for (let i = 0; i < spots.length; i += 2) {
        const s = spots[i];
        const visibleBody = new THREE.Mesh(bodyGeo, res.matBody);
        visibleBody.scale.set(dims.w * 1.12, dims.h * 1.12, (isBottle ? dims.w : dims.d) * 1.12);
        visibleBody.position.set(s.x, s.y, s.z);
        visibleBody.rotation.y = s.ry || 0;
        visibleBody.castShadow = true;
        visibleBody.userData = { productId: p.id };
        scene.add(visibleBody);
        aimables.push(visibleBody);

        const visibleLabel = new THREE.Mesh(labelGeo, res.matLabel);
        visibleLabel.position.set(
          s.x - Math.sin(s.ry || 0) * ((isBottle ? dims.w : dims.d) * 1.12 / 2 + 0.008),
          s.y,
          s.z - Math.cos(s.ry || 0) * ((isBottle ? dims.w : dims.d) * 1.12 / 2 + 0.008)
        );
        visibleLabel.rotation.y = (s.ry || 0) + Math.PI;
        visibleLabel.scale.set(dims.w * 1.06, dims.h * 0.88, 1);
        visibleLabel.userData = { productId: p.id };
        scene.add(visibleLabel);
        aimables.push(visibleLabel);

        const labelCanvas = document.createElement('canvas');
        labelCanvas.width = 384;
        labelCanvas.height = 192;
        const ctx = labelCanvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
          ctx.strokeStyle = '#1e8a44';
          ctx.lineWidth = 10;
          ctx.strokeRect(5, 5, labelCanvas.width - 10, labelCanvas.height - 10);
          ctx.fillStyle = '#14532d';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 44px Arial';
          const name = (p.name || 'Product').slice(0, 18);
          ctx.fillText(name, labelCanvas.width / 2, 68);
          ctx.font = '800 48px Arial';
          ctx.fillStyle = '#166534';
          ctx.fillText('Rs ' + Number(p.price || 0).toFixed(0), labelCanvas.width / 2, 132);
        }
        const spriteTexture = track(new THREE.CanvasTexture(labelCanvas));
        spriteTexture.colorSpace = THREE.SRGBColorSpace;
        const sprite = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: spriteTexture, transparent: false })));
        const frontOffset = (isBottle ? dims.w : dims.d) * 1.12 / 2 + 0.16;
        sprite.position.set(
          s.x - Math.sin(s.ry || 0) * frontOffset,
          s.y + 0.05,
          s.z - Math.cos(s.ry || 0) * frontOffset
        );
        sprite.scale.set(0.58, 0.29, 1);
        sprite.userData = { productId: p.id };
        scene.add(sprite);
        aimables.push(sprite);
      }
      productAnchors.set(p.id, new THREE.Vector3(spots[0].x, spots[0].y, spots[0].z));
      return spots.length;
    }

    /** Price tag floating at the shelf edge. */
    function addPriceTag(p, x, y, z, ry) {
      const tag = new THREE.Mesh(
        labelGeo,
        mat(new THREE.MeshBasicMaterial({ map: track(priceLabelTexture(p.name, p.packSize || '', p.price)) }))
      );
      tag.scale.set(0.72, 0.24, 1);
      tag.position.set(x, y, z);
      tag.rotation.y = ry;
      tag.userData = { productId: p.id };
      scene.add(tag);
      aimables.push(tag);
    }

    /* ---------- gondola aisles + categories ---------- */
    const sectionZones = []; // minimap + "current section" HUD + guided tour
    const catList = Q.slice();

    const produceCat = catList.find((c) => /fruit|veg|sabzi|produce/i.test(c.name)) || null;
    const dairyCat = catList.find((c) => /dairy|milk|chilled/i.test(c.name)) || null;
    const aisleCats = catList.filter((c) => c !== produceCat && c !== dairyCat).slice(0, 6);

    function productsOf(catId) {
      return P.filter((p) => p.categoryId === catId && p.stock > 0);
    }

    // gondolas
    aisleCats.forEach((cat, i) => {
      const row = L.rows[Math.floor(i / 2)];
      const sideA = i % 2 === 0;
      const zCenter = row.z + (sideA ? L.gondolaD + 0.06 : -(L.gondolaD + 0.06));
      const runLen = row.x1 - row.x0;
      const g = buildGondola(runLen);
      g.position.set((row.x0 + row.x1) / 2, 0, row.z);
      g.rotation.y = sideA ? 0 : Math.PI;
      scene.add(g);
      addSolid(row.x0 - 0.15, row.x1 + 0.15, row.z - L.gondolaD - 0.1, row.z + L.gondolaD + 0.1);

      const ps = productsOf(cat.id);
      // fill two board levels for a realistic stocked look
      const anchors = [
        { x: (row.x0 + row.x1) / 2, y: L.shelfBoards[1] + 0.005, z: zCenter, len: runLen - 0.6, ry: sideA ? Math.PI : 0 },
        { x: (row.x0 + row.x1) / 2, y: L.shelfBoards[2] + 0.005, z: zCenter, len: runLen - 1.6, ry: sideA ? Math.PI : 0 },
      ];
      let placed = 0;
      ps.forEach((p, i) => { placed += placeProductOnBoards(p, i % 2 === 0 ? anchors : [anchors[0]]); });
      // price tags row along the shelf edge
      ps.forEach((p, idx) => {
        if (idx > 11) return;
        const t = row.x0 + 0.95 + idx * ((runLen - 1.9) / Math.min(12, ps.length));
        const boardY = idx % 2 === 0 ? 0.86 : 1.46;
        addPriceTag(
          p,
          t,
          boardY,
          zCenter + (sideA ? L.gondolaD / 2 + 0.10 : -(L.gondolaD / 2 + 0.10)),
          sideA ? 0 : Math.PI
        );
      });

      // hanging section banner
      const banner = new THREE.Mesh(
        track(new THREE.PlaneGeometry(4.4, 0.85)),
        mat(new THREE.MeshBasicMaterial({
          map: track(signTexture(cat.name, 'aisle ' + (Math.floor(i / 2) + 1), sideA ? '#1e8a44' : '#14532d', '#ffffff')),
          side: THREE.DoubleSide,
        }))
      );
      banner.position.set((row.x0 + row.x1) / 2, 3.15, row.z);
      banner.userData = { categoryId: cat.id };
      scene.add(banner);
      aimables.push(banner);

      sectionZones.push({
        categoryId: cat.id, name: cat.name, kind: 'aisle',
        minX: row.x0, maxX: row.x1, minZ: row.z - 2.2, maxZ: row.z + 2.2,
        walkTo: { x: (row.x0 + row.x1) / 2, z: zCenter + (sideA ? 1.4 : -1.4), yaw: sideA ? 0 : Math.PI },
        count: ps.length,
      });
    });

    /* ---------- fridge wall (dairy) ---------- */
    if (dairyCat) {
      const glassMat = mat(new THREE.MeshPhysicalMaterial({ color: COL.glass, transparent: true, opacity: 0.28, roughness: 0.1 }));
      const chillerMat = mat(new THREE.MeshLambertMaterial({ color: 0xf4f6f8 }));
      const innerGlow = new THREE.PointLight(0xeaf6ff, 0.7, 5, 2);
      innerGlow.position.set(L.fridge.xs[1] + 1, 1.7, L.fridge.z + 1.4);
      if (quality !== 'low') scene.add(innerGlow);

      L.fridge.xs.forEach((fx) => {
        const body = new THREE.Mesh(track(new THREE.BoxGeometry(L.fridge.w, L.fridge.h, L.fridge.d)), chillerMat);
        body.position.set(fx, L.fridge.h / 2, L.fridge.z);
        body.castShadow = true;
        scene.add(body);
        const door = new THREE.Mesh(track(new THREE.PlaneGeometry(L.fridge.w - 0.3, L.fridge.h - 0.45)), glassMat);
        door.position.set(fx, L.fridge.h / 2, L.fridge.z + L.fridge.d / 2 + 0.01);
        scene.add(door);
        // interior shelves glow strip
        const strip = new THREE.Mesh(track(new THREE.PlaneGeometry(L.fridge.w - 0.4, L.fridge.h - 0.6)),
          mat(new THREE.MeshBasicMaterial({ color: 0xe8f4ff, transparent: true, opacity: 0.16 })));
        strip.position.set(fx, L.fridge.h / 2, L.fridge.z + L.fridge.d / 2 + 0.012);
        scene.add(strip);
        addSolid(fx - L.fridge.w / 2, fx + L.fridge.w / 2, L.fridge.z - L.fridge.d / 2, L.fridge.z + L.fridge.d / 2 + 0.15);
      });

      const ps = productsOf(dairyCat.id);
      ps.forEach((p, idx) => {
        const fx = L.fridge.xs[idx % L.fridge.xs.length];
        const shelfY = 0.55 + Math.floor(idx / L.fridge.xs.length) * 0.62;
        const shelfY2 = 1.75;
        if (shelfY > L.fridge.h - 0.6) return;
        placeProductOnBoards(p, idx % 3 === 0
          ? [{ x: fx, y: shelfY, z: L.fridge.z + L.fridge.d / 2 - 0.28, len: L.fridge.w - 0.7, ry: Math.PI },
             { x: fx, y: shelfY2, z: L.fridge.z + L.fridge.d / 2 - 0.28, len: L.fridge.w - 1.2, ry: Math.PI }]
          : [{ x: fx, y: shelfY, z: L.fridge.z + L.fridge.d / 2 - 0.28, len: L.fridge.w - 0.7, ry: Math.PI }]);
      });
      // dairy price tags
      ps.slice(0, 8).forEach((p, idx) => {
        const fx = L.fridge.xs[idx % L.fridge.xs.length];
        addPriceTag(p, fx - 1.0, 1.15, L.fridge.z + L.fridge.d / 2 + 0.08, 0);
      });

      const banner = new THREE.Mesh(
        track(new THREE.PlaneGeometry(5.2, 0.9)),
        mat(new THREE.MeshBasicMaterial({ map: track(signTexture(dairyCat.name, 'chilled · north wall', '#0e7490', '#ffffff')), side: THREE.DoubleSide }))
      );
      banner.position.set(-2.5, 3.2, L.minZ + 0.6);
      banner.userData = { categoryId: dairyCat.id };
      scene.add(banner);
      aimables.push(banner);

      sectionZones.push({
        categoryId: dairyCat.id, name: dairyCat.name, kind: 'fridge',
        minX: L.fridge.xs[0] - 2, maxX: L.fridge.xs[L.fridge.xs.length - 1] + 2, minZ: L.minZ, maxZ: L.minZ + 2.6,
        walkTo: { x: -2.5, z: L.minZ + 2.4, yaw: 0 },
        count: ps.length,
      });
    }

    /* ---------- produce tables (fruits & vegetables) ---------- */
    if (produceCat) {
      const woodMat = mat(new THREE.MeshLambertMaterial({ color: COL.crate }));
      const inMat = mat(new THREE.MeshLambertMaterial({ color: COL.crateIn }));
      const PZ = L.produce;
      const spots = [
        [PZ.cx - 1.7, PZ.cz - 1.3], [PZ.cx + 1.7, PZ.cz - 1.3],
        [PZ.cx - 1.7, PZ.cz + 1.3], [PZ.cx + 1.7, PZ.cz + 1.3],
      ];
      spots.forEach(([sx, sz]) => {
        const table = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 0.85, 1.5)), woodMat);
        table.position.set(sx, 0.425, sz);
        table.castShadow = true; table.receiveShadow = true;
        scene.add(table);
        const bin = new THREE.Mesh(track(new THREE.BoxGeometry(2.3, 0.16, 1.25)), inMat);
        bin.position.set(sx, 0.92, sz);
        scene.add(bin);
        addSolid(sx - 1.35, sx + 1.35, sz - 0.8, sz + 0.8);
      });
      const ps = productsOf(produceCat.id);
      ps.forEach((p, idx) => {
        const [sx, sz] = spots[idx % spots.length];
        const res = resourcesFor(p);
        const dims = dimsFor(res.kind === 'bottle' ? 'box' : res.kind, p.packSize);
        // produce: piles of small boxes in the crate bins
        const n = 4;
        const im = new THREE.InstancedMesh(boxGeo, res.matBody, n);
        im.castShadow = true;
        const labels = new THREE.InstancedMesh(labelGeo, res.matLabel, n);
        const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion();
        const pos = new THREE.Vector3(); const scl = new THREE.Vector3();
        for (let i = 0; i < n; i++) {
          const ox = (i % 2 - 0.5) * 0.35 + (Math.random() - 0.5) * 0.1;
          const oz = (Math.floor(i / 2) - 0.5) * 0.32 + (Math.random() - 0.5) * 0.1;
          // face the labels toward the shopper side (+z)
          q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI + (Math.random() * 0.5 - 0.25));
          pos.set(sx + ox, 1.0 + dims.h / 2, sz + oz);
          scl.set(dims.w * 1.4, dims.h * 0.8, dims.d * 1.4);
          m4.compose(pos, q, scl);
          im.setMatrixAt(i, m4);
          pos.y += dims.h * 0.42;
          scl.set(dims.w * 1.2, dims.h * 0.7, 1);
          m4.compose(pos, q, scl);
          labels.setMatrixAt(i, m4);
        }
        im.userData = { productId: p.id };
        labels.userData = { productId: p.id };
        im.instanceMatrix.needsUpdate = true;
        labels.instanceMatrix.needsUpdate = true;
        im.frustumCulled = false;
        labels.frustumCulled = false;
        im.computeBoundingSphere();
        scene.add(im, labels);
        aimables.push(im, labels);
        if (!productAnchors.has(p.id)) productAnchors.set(p.id, new THREE.Vector3(sx, 1.0, sz));
      });
      // price tags on table fronts
      ps.slice(0, 8).forEach((p, idx) => {
        const [sx, sz] = spots[idx % spots.length];
        addPriceTag(p, sx, 0.62, sz + 0.78, 0);
      });

      const banner = new THREE.Mesh(
        track(new THREE.PlaneGeometry(5.6, 1.0)),
        mat(new THREE.MeshBasicMaterial({ map: track(signTexture(produceCat.name, 'fresh picks · daily stock', '#15803d', '#ffffff')), side: THREE.DoubleSide }))
      );
      banner.position.set(PZ.cx, 3.2, PZ.cz - 1);
      banner.userData = { categoryId: produceCat.id };
      scene.add(banner);
      aimables.push(banner);

      sectionZones.push({
        categoryId: produceCat.id, name: produceCat.name, kind: 'produce',
        minX: PZ.cx - PZ.w / 2, maxX: PZ.cx + PZ.w / 2, minZ: PZ.cz - PZ.d / 2, maxZ: PZ.cz + PZ.d / 2,
        walkTo: { x: PZ.cx, z: PZ.cz + PZ.d / 2 + 1.2, yaw: 0 },
        count: ps.length,
      });
    }

    /* ---------- checkout counters ---------- */
    const counterMat = mat(new THREE.MeshLambertMaterial({ color: 0xdad3c8 }));
    const beltMat = mat(new THREE.MeshLambertMaterial({ color: 0x2b2f33 }));
    const screenMat = mat(new THREE.MeshBasicMaterial({ color: COL.screen }));
    let billingScreenMat = null; // live totals drawn by the UI layer
    let billingTex = null, billingCanvas = null;
    const checkoutBillings = [];
    L.checkout.zs.forEach((cz, i) => {
      const cx = L.checkout.x;
      const desk = new THREE.Mesh(track(new THREE.BoxGeometry(L.checkout.w, 0.92, L.checkout.d)), counterMat);
      desk.position.set(cx, 0.46, cz);
      desk.castShadow = true;
      scene.add(desk);
      const belt = new THREE.Mesh(track(new THREE.BoxGeometry(L.checkout.w * 0.7, 0.06, L.checkout.d * 0.72)), beltMat);
      belt.position.set(cx + 0.18, 0.96, cz);
      scene.add(belt);
      // separator pole + small screen facing customers
      const pole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8)), shelfFrameMat);
      pole.position.set(cx - 0.7, 0.75, cz);
      scene.add(pole);
      const scr = new THREE.Mesh(track(new THREE.PlaneGeometry(0.9, 0.42)), screenMat);
      scr.position.set(cx + 0.4, 1.62, cz);
      scr.rotation.y = Math.PI / 2;
      scene.add(scr);
      if (i === 1) {
        billingScreenMat = scr.material;
        billingCanvas = document.createElement('canvas');
        billingCanvas.width = 256; billingCanvas.height = 120;
        billingTex = new THREE.CanvasTexture(billingCanvas);
        billingTex.colorSpace = THREE.SRGBColorSpace;
        billingScreenMat.map = billingTex;
        billingScreenMat.needsUpdate = true;
        drawBilling(0, 0, 0, 0);
      }
      checkoutBillings.push(scr);
      addSolid(cx - L.checkout.w / 2, cx + L.checkout.w / 2, cz - L.checkout.d / 2, cz + L.checkout.d / 2);
    });

    // big CHECKOUT wall sign
    const coSign = new THREE.Mesh(
      track(new THREE.PlaneGeometry(4.2, 1.1)),
      mat(new THREE.MeshBasicMaterial({ map: track(signTexture('CHECKOUT', 'billing & payment', '#b45309', '#ffffff')), side: THREE.DoubleSide }))
    );
    coSign.position.set(L.minX + 0.6, 3.1, 7.6);
    coSign.rotation.y = Math.PI / 2;
    scene.add(coSign);
    const coSign2 = new THREE.Mesh(coSign.geometry, coSign.material);
    coSign2.position.set(L.minX + 0.7, 3.1, 7.6);
    coSign2.rotation.y = -Math.PI / 2;
    scene.add(coSign2);
    sectionZones.push({
      categoryId: -1, name: 'Checkout', kind: 'checkout',
      minX: L.checkoutZone.minX, maxX: L.checkoutZone.maxX, minZ: L.checkoutZone.minZ, maxZ: L.checkoutZone.maxZ,
      walkTo: { x: -10.2, z: 7.6, yaw: Math.PI / 2 },
      count: 0,
    });

    /* live billing screen (checkout counter) — updated by the UI layer */
    function drawBilling(subtotal, discount, total, count) {
      if (!billingCanvas) return;
      const g = billingCanvas.getContext('2d');
      g.fillStyle = '#0e1a12'; g.fillRect(0, 0, 256, 120);
      g.fillStyle = '#1e8a44'; g.fillRect(0, 0, 256, 26);
      g.fillStyle = '#eafff2'; g.font = '800 17px Inter, system-ui, sans-serif';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText('BACHAT · BILLING', 10, 14);
      g.font = '600 15px Inter, system-ui, sans-serif';
      g.fillStyle = '#9fb8aa';
      g.fillText('Items: ' + Math.round(count), 10, 44);
      g.fillText('Subtotal: ₹' + Number(subtotal).toFixed(2), 10, 66);
      g.fillText('Discount: -₹' + Number(discount).toFixed(2), 10, 88);
      g.fillStyle = '#f7c845'; g.font = '800 19px Inter, system-ui, sans-serif';
      g.fillText('TOTAL: ₹' + Number(total).toFixed(2), 10, 110);
      billingTex.needsUpdate = true;
    }

    /* ---------- trolley parking ---------- */
    {
      const railMat = mat(new THREE.MeshLambertMaterial({ color: 0xc0c6cc }));
      const PZ = L.parking;
      const rail = new THREE.Mesh(track(new THREE.BoxGeometry(PZ.w, 0.09, 0.05)), railMat);
      rail.position.set(PZ.cx, 0.28, PZ.cz - PZ.d / 2);
      scene.add(rail);
      const rail2 = rail.clone(); rail2.position.z = PZ.cz + PZ.d / 2;
      scene.add(rail2);
      addSolid(PZ.cx - PZ.w / 2, PZ.cx + PZ.w / 2, PZ.cz - PZ.d / 2, PZ.cz + PZ.d / 2);
      const parkSign = new THREE.Mesh(
        track(new THREE.PlaneGeometry(2.6, 0.55)),
        mat(new THREE.MeshBasicMaterial({ map: track(signTexture('TROLLEYS', 'parking', '#475569', '#ffffff')) }))
      );
      parkSign.position.set(PZ.cx, 1.7, PZ.cz - PZ.d / 2 - 0.2);
      scene.add(parkSign);
    }

    /* ---------- player ---------- */
    const player = {
      x: 0, z: 11.2, yaw: 0, pitch: -0.14, vx: 0, vz: 0,
      bob: 0, speedRatio: 0,
    };
    const keys = new Set();
    const joy = { x: 0, y: 0 };
    let waypoints = null;
    let locked = false;
    const BOUND = { pad: 0.5 };
    const walkX = (x) => clamp(x, L.minX + BOUND.pad, L.maxX - BOUND.pad);
    const walkZ = (z) => clamp(z, L.minZ + BOUND.pad, L.maxZ - BOUND.pad);
    const SPEED = 3.1, SPRINT = 4.9, TURN = 2.1;

    document.addEventListener('pointerlockchange', () => {
      locked = document.pointerLockElement === renderer.domElement;
      if (opts.onLockChange) opts.onLockChange(locked);
    });

    const MOVEKEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
    function onKeyDown(e) {
      if (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space') {
        if (!e.repeat && opts.onActivate) opts.onActivate();
        if (e.code !== 'KeyE') return; // E also handled; others may scroll
        e.preventDefault();
        return;
      }
      if (!MOVEKEYS.has(e.code)) return;
      keys.add(e.code);
      e.preventDefault();
      waypoints = null;
    }
    function onKeyUp(e) { keys.delete(e.code); }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    /* pointer look + tap select */
    let dragging = false, dragMoved = 0, lastX = 0, lastY = 0, downTime = 0;
    function onPointerDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; downTime = performance.now();
      if (renderer.domElement.setPointerCapture) {
        try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (e.pointerType === 'mouse' && !locked && !opts.touchMode) {
        const p = renderer.domElement.requestPointerLock?.();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    }
    function onPointerMove(e) {
      if (locked && e.pointerType === 'mouse') {
        player.yaw -= e.movementX * 0.0023 * sensitivity;
        player.pitch = clamp(player.pitch - e.movementY * 0.0021 * sensitivity, -1.15, 1.15);
        return;
      }
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      if (!locked) {
        player.yaw -= dx * 0.0042 * sensitivity;
        player.pitch = clamp(player.pitch - dy * 0.0034 * sensitivity, -1.15, 1.15);
      }
    }
    function onPointerUp(e) {
      if (!dragging) return;
      dragging = false;
      const quick = performance.now() - downTime < 350;
      if (dragMoved < 9 && quick && locked && e.pointerType === 'mouse') {
        if (opts.onActivate) opts.onActivate();
        return;
      }
      if (dragMoved < 9 && quick) {
        const rect = renderer.domElement.getBoundingClientRect();
        const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ndcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        const hit = pickTolerant(ndcX, ndcY);
        if (hit && hit.productId !== undefined && opts.onSelectProduct) { opts.onSelectProduct(hit.productId); return; }
        if (hit && hit.categoryId !== undefined && hit.categoryId !== -1 && opts.onFocusCategory) { opts.onFocusCategory(hit.categoryId); return; }
        // tap-to-walk on the floor
        ray.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
        const hits = ray.intersectObject(floor, false);
        if (hits.length && hits[0].distance < 14) {
          walkTo(hits[0].point.x, hits[0].point.z);
        }
      }
    }
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    /* ---------- raycast picking ---------- */
    const ray = new THREE.Raycaster();
    ray.far = 30;
    function pickCore(nx, ny) {
      ray.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = ray.intersectObjects(aimables, false);
      for (const h of hits) {
        const u = h.object.userData || {};
        if (u.productId !== undefined && h.distance <= 4.2) return { productId: u.productId, distance: h.distance };
        if (u.categoryId !== undefined) return { categoryId: u.categoryId, distance: h.distance };
      }
      return null;
    }
    function pickTolerant(nx, ny) {
      const direct = pickCore(nx, ny);
      if (direct) return direct;
      const offs = 0.045, arr = [[offs, 0], [-offs, 0], [0, offs], [0, -offs], [offs * 0.7, offs * 0.7], [-offs * 0.7, offs * 0.7], [offs * 0.7, -offs * 0.7], [-offs * 0.7, -offs * 0.7], [offs * 1.6, 0], [-offs * 1.6, 0], [0, offs * 1.6], [0, -offs * 1.6]];
      for (const [ox, oy] of arr) {
        const h = pickCore(nx + ox, ny + oy);
        if (h && h.productId !== undefined) return h;
      }
      return direct;
    }

    /* ---------- highlight ---------- */
    const highlighted = new Set();
    function setHighlight(hit) {
      productResources.forEach((r) => {
        if (highlighted.has(r)) return;
        r.matBody.emissive.setHex(0x000000);
      });
      highlighted.clear();
      if (hit && hit.productId !== undefined) {
        const r = productResources.get(hit.productId);
        if (r) {
          r.matBody.emissive.setHex(0x0d3a1e);
          highlighted.add(r);
        }
      }
      renderer.domElement.style.cursor = hit ? 'pointer' : 'default';
    }

    /* ---------- trolley (follows the player) ---------- */
    const trolleyMats = {
      metal: mat(new THREE.MeshStandardMaterial({ color: COL.metal, metalness: 0.75, roughness: 0.35 })),
      basket: mat(new THREE.MeshPhysicalMaterial({ color: 0xdfe6ea, transparent: true, opacity: 0.30, roughness: 0.25, side: THREE.DoubleSide })),
      dark: mat(new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.8 })),
    };
    const trolley = buildTrolley(trolleyMats);
    scene.add(trolley.group);
    const trolleyState = { x: 0, z: 12.4, yaw: 0 };
    const trolleyContents = []; // {pid, obj}
    const TR_LIMIT = 18;
    const contentGroup = new THREE.Group();
    trolley.group.add(contentGroup);

    const handleCanvas = document.createElement('canvas');
    handleCanvas.width = 512;
    handleCanvas.height = 128;
    const handleCtx = handleCanvas.getContext('2d');
    const handleTexture = new THREE.CanvasTexture(handleCanvas);
    handleTexture.colorSpace = THREE.SRGBColorSpace;
    const handleStatus = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: handleTexture, transparent: false, depthTest: true })));
    handleStatus.scale.set(0.58, 0.145, 1);
    handleStatus.position.set(0, 1.075, trolley.basketD / 2 + 0.23);
    trolley.group.add(handleStatus);

    function updateHandleStatus(slots) {
      if (!handleCtx) return;
      handleCtx.clearRect(0, 0, handleCanvas.width, handleCanvas.height);
      handleCtx.fillStyle = '#14532d';
      handleCtx.fillRect(0, 0, handleCanvas.width, handleCanvas.height);
      handleCtx.fillStyle = '#f7c845';
      handleCtx.fillRect(0, 0, 18, handleCanvas.height);
      handleCtx.fillStyle = '#ffffff';
      handleCtx.textAlign = 'left';
      handleCtx.textBaseline = 'middle';
      handleCtx.font = '800 34px Arial';
      handleCtx.fillText(slots + ' / ' + TR_LIMIT + ' ITEMS', 38, 64);
      handleCtx.textAlign = 'right';
      handleCtx.font = '800 25px Arial';
      handleCtx.fillStyle = slots >= TR_LIMIT ? '#ffdd6b' : '#bfe7c9';
      handleCtx.fillText(slots >= TR_LIMIT ? 'FULL' : (slots <= 0 ? 'READY' : 'SHOPPING'), 492, 64);
      handleTexture.needsUpdate = true;
    }
    updateHandleStatus(0);

    function contentSlot(i) {
      const perRow = 3;
      const col = i % perRow, row = Math.floor(i / perRow) % 2, layer = Math.floor(i / 6);
      return new THREE.Vector3(
        (col - 1) * 0.17,
        (trolley.basketBottom || 0.34) + 0.04 + layer * 0.14 + row * 0.015,
        (row - 0.5) * 0.15
      );
    }
    function miniProduct(p, scale) {
      const res = resourcesFor(p);
      const dims = dimsFor(res.kind, p.packSize);
      const grp = new THREE.Group();
      const isBottle = res.kind === 'bottle';
      const body = new THREE.Mesh(isBottle ? cylGeo : boxGeo, res.matBody);
      body.scale.set(dims.w * scale, dims.h * scale, (isBottle ? dims.w : dims.d) * scale);
      grp.add(body);
      const lab = new THREE.Mesh(labelGeo, res.matLabel);
      lab.position.z = (isBottle ? dims.w : dims.d) * scale / 2 + 0.004;
      lab.scale.set(dims.w * scale * 0.95, dims.h * scale * 0.8, 1);
      grp.add(lab);
      return grp;
    }
    function countVisual(pid) { return trolleyContents.filter((c) => c.pid === pid).length; }
    function addVisualItem(pid) {
      if (trolleyContents.length >= TR_LIMIT) return;
      const p = P.find((x) => x.id === pid);
      if (!p) return;
      const obj = miniProduct(p, 0.85);
      obj.position.copy(contentSlot(trolleyContents.length));
      obj.rotation.y = Math.random() * Math.PI * 2;
      contentGroup.add(obj);
      trolleyContents.push({ pid, obj });
    }
    function removeVisualItem(pid) {
      for (let i = trolleyContents.length - 1; i >= 0; i--) {
        if (trolleyContents[i].pid === pid) {
          contentGroup.remove(trolleyContents[i].obj);
          trolleyContents.splice(i, 1);
          return;
        }
      }
    }
    /** Sync visuals with the server-confirmed cart {variantId? no—productId: qty}. */
    function syncTrolley(cartMap) {
      // remove stale
      for (let i = trolleyContents.length - 1; i >= 0; i--) {
        if (!cartMap[trolleyContents[i].pid]) { contentGroup.remove(trolleyContents[i].obj); trolleyContents.splice(i, 1); }
      }
      Object.keys(cartMap).forEach((k) => {
        const pid = Number(k);
        const need = Math.min(cartMap[pid], 6); // compact stacking cap per product
        let have = countVisual(pid);
        while (have < need && trolleyContents.length < TR_LIMIT) { addVisualItem(pid); have++; }
        while (have > need) { removeVisualItem(pid); have--; }
      });
      updateHandleStatus(trolleyContents.length);
      if (opts.onTrolleyVisual) opts.onTrolleyVisual({ slots: trolleyContents.length, cap: TR_LIMIT });
    }

    /* quantity badge sprite above the trolley */
    const badgeSpriteMat = mat(new THREE.SpriteMaterial({ map: track(trolleyQtyTexture(0)), transparent: true, depthTest: false }));
    const badge = new THREE.Sprite(badgeSpriteMat);
    badge.scale.set(0.26, 0.26, 1);
    badge.position.set(0, 1.25, 0);
    trolley.group.add(badge);
    function setBadge(n) {
      if (n <= 0) { badge.visible = false; return; }
      badge.visible = true;
      const t = track(trolleyQtyTexture(n));
      badgeSpriteMat.map = t;
      badgeSpriteMat.needsUpdate = true;
    }

    /* add/remove fly animation */
    const flights = [];
    function flyToTrolley(pid) {
      const p = P.find((x) => x.id === pid);
      if (!p) return;
      const from = productAnchors.get(pid) || new THREE.Vector3(player.x, 1.4, player.z);
      const obj = miniProduct(p, 0.85);
      obj.position.copy(from);
      scene.add(obj);
      flights.push({ obj, from: from.clone(), t: 0, pid });
      sfx.add();
    }

    /* ---------- walking (A* over a coarse grid of the store floor) ---------- */
    const GRID = 0.5; // meters per cell
    function freeCell(cx, cz) {
      const x = L.minX + (cx + 0.5) * GRID;
      const z = L.minZ + (cz + 0.5) * GRID;
      return !collide(x, z);
    }
    function cellOf(x, z) {
      return [clamp(Math.floor((x - L.minX) / GRID), 0, Math.ceil(W / GRID) - 1),
              clamp(Math.floor((z - L.minZ) / GRID), 0, Math.ceil(D / GRID) - 1)];
    }
    /** Compact A* (4-dir) with diagonal smoothing; returns world waypoints. */
    function findPath(x0, z0, x1, z1) {
      const NX = Math.ceil(W / GRID), NZ = Math.ceil(D / GRID);
      let [sc, sr] = cellOf(x0, z0);
      let [tc, tr] = cellOf(x1, z1);
      if (!freeCell(sc, sr)) { // nudge start out of any overlap
        outer: for (let r = 1; r <= 3; r++) {
          for (let dc = -r; dc <= r; dc++) for (let dr = -r; dr <= r; dr++) {
            if (freeCell(sc + dc, sr + dr)) { sc += dc; sr += dr; break outer; }
          }
        }
      }
      if (!freeCell(tc, tr)) { // walk to the nearest free cell near the target
        outer2: for (let r = 1; r <= 4; r++) {
          for (let dc = -r; dc <= r; dc++) for (let dr = -r; dr <= r; dr++) {
            if (freeCell(tc + dc, tr + dr)) { tc += dc; tr += dr; break outer2; }
          }
        }
      }
      const key = (c, r) => r * NX + c;
      const open = [{ c: sc, r: sr, g: 0, f: Math.abs(tc - sc) + Math.abs(tr - sr) }];
      const came = new Map(), gScore = new Map([[key(sc, sr), 0]]);
      const closed = new Set();
      const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
      let found = false, guard = 0;
      while (open.length && guard++ < 8000) {
        open.sort((a, b) => a.f - b.f);
        const cur = open.shift();
        const ck = key(cur.c, cur.r);
        if (closed.has(ck)) continue;
        closed.add(ck);
        if (cur.c === tc && cur.r === tr) { found = true; break; }
        for (const [dc, dr] of DIRS) {
          const nc = cur.c + dc, nr = cur.r + dr;
          if (nc < 0 || nr < 0 || nc >= NX || nr >= NZ) continue;
          if (!freeCell(nc, nr)) continue;
          if (dc !== 0 && dr !== 0 && (!freeCell(cur.c + dc, cur.r) || !freeCell(cur.c, cur.r + dr))) continue;
          const ng = cur.g + ((dc !== 0 && dr !== 0) ? 1.41 : 1);
          const nk = key(nc, nr);
          if (ng < (gScore.get(nk) ?? Infinity)) {
            gScore.set(nk, ng);
            came.set(nk, ck);
            open.push({ c: nc, r: nr, g: ng, f: ng + Math.abs(tc - nc) + Math.abs(tr - nr) });
          }
        }
      }
      if (!found) return [{ x: x1, z: z1 }];
      // reconstruct
      const cells = [];
      let k = key(tc, tr);
      while (k !== undefined) {
        cells.push(k);
        k = came.get(k);
      }
      cells.reverse();
      // world points
      const pts = cells.map((kk) => ({
        x: L.minX + ((kk % NX) + 0.5) * GRID,
        z: L.minZ + (Math.floor(kk / NX) + 0.5) * GRID,
      }));
      pts.push({ x: x1, z: z1 });
      // smooth: drop waypoints reachable in a straight line
      const smooth = [];
      let i = 0;
      while (i < pts.length) {
        let j = pts.length - 1;
        for (; j > i + 1; j--) {
          if (lineClear(pts[i], pts[j])) break;
        }
        smooth.push(pts[Math.min(j, pts.length - 1)]);
        if (j <= i) break;
        i = j;
      }
      return smooth.slice(1).length ? smooth : [pts[pts.length - 1]];
    }
    function lineClear(a, b) {
      const dist = Math.hypot(b.x - a.x, b.z - a.z);
      const steps = Math.ceil(dist / (GRID * 0.6));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        if (collide(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)) return false;
      }
      return true;
    }
    function walkTo(x, z, yaw) {
      x = walkX(x); z = walkZ(z);
      if (Math.abs(player.x - x) < 0.4 && Math.abs(player.z - z) < 0.4) {
        if (yaw !== undefined) waypoints = [{ x, z, yaw }];
        return;
      }
      const path = findPath(player.x, player.z, x, z);
      if (yaw !== undefined && path.length) path[path.length - 1].yaw = yaw;
      waypoints = path;
    }

    function nearestSection() {
      for (const s of sectionZones) {
        if (player.x > s.minX && player.x < s.maxX && player.z > s.minZ && player.z < s.maxZ) return s;
      }
      return null;
    }

    let inCheckoutZone = false;
    function updatePlayer(dt) {
      // waypoint following (with stuck detection — never trap the shopper)
      if (waypoints && waypoints.length) {
        const wp = waypoints[0];
        const dx = wp.x - player.x, dz = wp.z - player.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.16) {
          if (wp.yaw !== undefined) {
            player.yaw += shortAngle(player.yaw, wp.yaw) * Math.min(1, dt * 8);
            if (Math.abs(shortAngle(player.yaw, wp.yaw)) < 0.05) {
              waypoints.shift();
              if (player.pitch > -0.3) player.pitch = damp(player.pitch, -0.14, 4, dt);
            }
          } else waypoints.shift();
          stuckT = 0;
        } else {
          const step = Math.min(dist, SPEED * 0.85 * dt);
          const nx = player.x + dx / dist * step;
          const nz = player.z + dz / dist * step;
          const movedBefore = player.x + player.z;
          if (!collide(nx, player.z)) player.x = nx;
          if (!collide(player.x, nz)) player.z = nz;
          if (Math.abs((player.x + player.z) - movedBefore) < 0.002) {
            stuckT += dt;
            if (stuckT > 0.8) { waypoints.shift(); stuckT = 0; }
          } else stuckT = 0;
          player.yaw += shortAngle(player.yaw, Math.atan2(-dx, -dz) + Math.PI) * Math.min(1, dt * 6);
        }
      }

      // keyboard + joystick
      let mx = 0, mz = 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) mz += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) mz -= 1;
      if (keys.has('KeyD')) mx += 1;
      if (keys.has('KeyA')) mx -= 1;
      if (keys.has('ArrowLeft')) player.yaw += TURN * dt * sensitivity;
      if (keys.has('ArrowRight')) player.yaw -= TURN * dt * sensitivity;
      mx += joy.x; mz += joy.y;
      const mag = Math.hypot(mx, mz);
      if (mag > 1) { mx /= mag; mz /= mag; }
      if (mag > 0.01) waypoints = null;

      const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
      const speed = sprint ? SPRINT : SPEED;
      const fwd = { x: -Math.sin(player.yaw), z: -Math.cos(player.yaw) };
      const right = { x: Math.cos(player.yaw), z: -Math.sin(player.yaw) };
      const tx = (fwd.x * mz + right.x * mx) * speed;
      const tz = (fwd.z * mz + right.z * mx) * speed;
      player.vx = damp(player.vx, tx, 11, dt);
      player.vz = damp(player.vz, tz, 11, dt);
      const sp = Math.hypot(player.vx, player.vz);
      if (sp > 0.01) {
        const nx = player.x + player.vx * dt;
        const nz = player.z + player.vz * dt;
        if (!collide(nx, player.z)) player.x = walkX(nx); else player.vx *= 0.2;
        if (!collide(player.x, nz)) player.z = walkZ(nz); else player.vz *= 0.2;
      } else { player.vx *= 0.8; player.vz *= 0.8; }
      player.speedRatio = damp(player.speedRatio, clamp(sp / SPEED, 0, 1.4), 8, dt);
      if (player.speedRatio > 0.06) player.bob += dt * (5.6 + player.speedRatio * 3.2);

      camera.position.set(player.x, L.eye + Math.sin(player.bob * 2) * 0.032 * player.speedRatio, player.z);
      camera.rotation.set(player.pitch, player.yaw, Math.sin(player.bob) * 0.006 * player.speedRatio, 'YXZ');

      // trolley follows with damping + wheel rotation
      const behind = { x: player.x + fwd.x * 1.12, z: player.z + fwd.z * 1.12 };
      trolleyState.x = damp(trolleyState.x, behind.x, 7.5, dt);
      trolleyState.z = damp(trolleyState.z, behind.z, 7.5, dt);
      trolleyState.yaw += shortAngle(trolleyState.yaw, player.yaw) * Math.min(1, dt * 6);
      trolley.group.position.set(trolleyState.x, Math.sin(player.bob * 2 + 0.9) * 0.012 * player.speedRatio, trolleyState.z);
      trolley.group.rotation.y = trolleyState.yaw;
      const wheelSpin = sp * dt * 4.2;
      trolley.wheels.forEach((w) => { w.rotation.x += wheelSpin; });

      // automatic doors
      const nearDoor = player.z > 9.5 && Math.abs(player.x) < 4.5;
      doorOpen = clamp(doorOpen + (nearDoor ? dt * 1.8 : -dt * 1.8), 0, 1);
      const slide = doorOpen * (L.doorHalfW - 0.05);
      doorL.position.x = -L.doorHalfW / 2 - slide;
      doorR.position.x = L.doorHalfW / 2 + slide;
      if (nearDoor && doorOpen < 0.05) sfx.door();

      // checkout zone detection
      const zone = L.checkoutZone;
      const inZone = player.x > zone.minX && player.x < zone.maxX && player.z > zone.minZ && player.z < zone.maxZ;
      if (inZone !== inCheckoutZone) {
        inCheckoutZone = inZone;
        if (opts.onCheckoutZone) opts.onCheckoutZone(inZone);
        if (inZone) sfx.chime();
      }

      // current section
      const sec = nearestSection();
      if (sec && sec.categoryId !== lastSectionId) {
        lastSectionId = sec.categoryId;
        if (opts.onSection) opts.onSection(sec);
      } else if (!sec && lastSectionId !== null) {
        lastSectionId = null;
        if (opts.onSection) opts.onSection(null);
      }
    }
    let lastSectionId = null;
    let stuckT = 0;

    /* ---------- resize ---------- */
    function resize() {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 0.8 ? 76 : 68;
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    /* ---------- FPS autoscaler ---------- */
    const fpsSamples = [];
    let frameAcc = 0, frameN = 0, lastScaleT = 0, slowFlagged = false, elapsed = 0;
    function autoscale(now, dt) {
      frameAcc += dt; frameN++; elapsed += dt;
      if (frameAcc >= 1) {
        fpsSamples.push(frameN);
        if (fpsSamples.length > 8) fpsSamples.shift();
        frameAcc = 0; frameN = 0;
      }
      if (now - lastScaleT < 2500 || fpsSamples.length < 3) return;
      lastScaleT = now;
      const sorted = [...fpsSamples].sort((a, b) => a - b);
      const med = sorted[Math.floor(sorted.length / 2)];
      const pr = renderer.getPixelRatio();
      if (med < 26 && pr > 0.8) { renderer.setPixelRatio(Math.max(0.8, pr * 0.85)); resize(); }
      if (med < 16 && renderer.shadowMap.enabled) {
        renderer.shadowMap.enabled = false;
        key.castShadow = false;
        scene.traverse((o) => { if (o.isMesh && o.material) o.material.needsUpdate = true; });
        resize();
      }
      if (!slowFlagged && elapsed > 9 && med < 22) {
        slowFlagged = true;
        if (opts.onSlowDevice) opts.onSlowDevice();
      }
    }

    /* ---------- render loop ---------- */
    let raf = 0, lastT = performance.now(), running = true;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      updatePlayer(dt);

      // crosshair aim (with vertical aim-assist — shelves sit below eye level)
      if (opts.onAimChange) {
        let hit = pickCore(0, 0);
        if (!hit) {
          for (const oy of [-0.06, -0.13, -0.2, -0.28]) { // shelves sit below eye level
            hit = pickCore(0, oy);
            if (hit) break;
          }
        }
        if (!hit) hit = pickTolerant(0, 0);
        const key = hit ? (hit.productId ?? 'c' + hit.categoryId) : null;
        if (key !== lastAimKey) {
          lastAimKey = key;
          setHighlight(hit);
          opts.onAimChange(hit);
        }
      }

      // fly animations (arc into the trolley)
      for (let i = flights.length - 1; i >= 0; i--) {
        const f = flights[i];
        f.t += dt / 0.72;
        const k = Math.min(1, f.t);
        const target = trolley.group.localToWorld(contentSlot(Math.min(trolleyContents.length, TR_LIMIT - 1)));
        const mid = new THREE.Vector3().lerpVectors(f.from, target, 0.5);
        mid.y += 0.6 + (1 - k) * 0.4;
        const a = new THREE.Vector3().lerpVectors(f.from, mid, k);
        const b = new THREE.Vector3().lerpVectors(mid, target, k);
        f.obj.position.copy(a.lerp(b, k));
        f.obj.rotation.y += dt * 5;
        if (k >= 1) {
          scene.remove(f.obj);
          flights.splice(i, 1);
          addVisualItem(f.pid);
        }
      }

      autoscale(now, dt);
      renderer.render(scene, camera);
    }
    let lastAimKey = undefined;
    raf = requestAnimationFrame(frame);

    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      lastT = performance.now();
    });

    /* ---------- guided tour ---------- */
    let tourIdx = -1, tourOn = false;
    function startTour() {
      const stops = sectionZones.filter((s) => s.kind !== 'checkout');
      if (!stops.length) return;
      tourOn = true;
      tourIdx = -1;
      nextTourStop();
    }
    function nextTourStop() {
      const stops = sectionZones.filter((s) => s.kind !== 'checkout');
      tourIdx++;
      if (tourIdx >= stops.length) { stopTour(); return; }
      const s = stops[tourIdx];
      walkTo(s.walkTo.x, s.walkTo.z, s.walkTo.yaw);
      if (opts.onTourStop) opts.onTourStop(s, tourIdx + 1, stops.length);
    }
    function stopTour() {
      tourOn = false;
      waypoints = null;
      if (opts.onTourStop) opts.onTourStop(null, 0, 0);
    }

    /* ---------- public API ---------- */
    const api = {
      dispose() {
        running = false;
        cancelAnimationFrame(raf);
        ro.disconnect();
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        document.removeEventListener('pointerlockchange', () => {});
        if (document.pointerLockElement === renderer.domElement) document.exitPointerLock?.();
        disposables.forEach((d) => { try { d.dispose(); } catch (_) {} });
        texCache.forEach((t) => { try { t.dispose(); } catch (_) {} });
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      },
      pick: pickCore,
      pickTolerant,
      aimablesCount: () => aimables.length,
      setJoystick(x, y) {
        joy.x = clamp(x, -1, 1); joy.y = clamp(y, -1, 1);
        if (x !== 0 || y !== 0) waypoints = null;
      },
      setQuality(q) {
        if (!QUALITY[q] || q === quality) return;
        quality = q;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY[q].dprCap));
        renderer.shadowMap.enabled = QUALITY[q].shadows;
        key.castShadow = QUALITY[q].shadows;
        scene.traverse((o) => { if (o.isMesh && o.material) o.material.needsUpdate = true; });
      },
      getQuality: () => quality,
      setSensitivity(v) { sensitivity = clamp(v, 0.4, 2.5); },
      setSound(on) { opts.soundEnabled = on; },
      focusCategory(id) {
        const zone = sectionZones.find((s) => s.categoryId === id);
        if (zone) walkTo(zone.walkTo.x, zone.walkTo.z, zone.walkTo.yaw);
        else if (opts.onFocusMissing) opts.onFocusMissing(id);
      },
      overview() { walkTo(0, 11.2, 0); },
      walkToRaw(x, z, yaw) { walkTo(x, z, yaw); }, // exposed for tests/debug
      debugMeshes: () => aimables.slice(),
      debugCamera: () => camera,
      debugPlayer: () => player,
      debugSetPos(x, z, yaw, pitch) {
        player.x = x; player.z = z;
        if (yaw !== undefined) player.yaw = yaw;
        if (pitch !== undefined) player.pitch = pitch;
        waypoints = null;
      },
      debugRay(nx, ny) {
        ray.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const all = ray.intersectObjects(aimables, false);
        return all.slice(0, 8).map((h) => ({
          pid: h.object.userData && h.object.userData.productId,
          cid: h.object.userData && h.object.userData.categoryId,
          d: Math.round(h.distance * 100) / 100,
          inst: !!h.object.isInstancedMesh,
          iid: h.instanceId,
        }));
      },
      debugAimables() {
        return aimables.map((m) => ({
          pid: m.userData && m.userData.productId,
          cid: m.userData && m.userData.categoryId,
          count: m.count || 1,
          inst: !!m.isInstancedMesh,
          pos: m.position.toArray().map((v) => Math.round(v * 10) / 10),
        }));
      },
      flyToTrolley(pid) { flyToTrolley(pid); },
      syncTrolley,
      setBadge,
      startTour, nextTourStop, stopTour,
      isTourOn: () => tourOn,
      isLocked: () => locked,
      playerPos: () => ({ x: player.x, z: player.z, yaw: player.yaw }),
      minimapData: () => ({
        bounds: { minX: L.minX, maxX: L.maxX, minZ: L.minZ, maxZ: L.maxZ },
        zones: sectionZones,
        rows: L.rows,
        checkout: L.checkoutZone,
        produce: L.produce,
        fridge: L.fridge,
        parking: L.parking,
      }),
      inCheckoutZone: () => inCheckoutZone,
      setBillingText(subtotal, discount, total, count) { drawBilling(subtotal, discount, total, count); },
      touchMode: !!opts.touchMode,
    };
    return api;
  }

  /* export */
  if (typeof window !== 'undefined') {
    window.BachatV3D = { createVirtualStore };
  }
})();
