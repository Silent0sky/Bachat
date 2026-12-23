/**
 * Bachat Fresh Mart — 3D store UI layer (v4 rebuild).
 * ---------------------------------------------------------------------------
 * Owns every DOM element of the 3D experience and talks to the REAL backend:
 *   GET  /shop/3d/data   → society catalog + live cart (+ family payload)
 *   POST /cart/add       → server-validated add (same endpoint as 2D shop)
 *   POST /cart/update    → set quantity (qty<=0 removes)
 *   POST /cart/remove    → remove line
 *   GET  /cart/state     → JSON checkout summary (server totals)
 *   POST /cart/coupon    → apply/remove coupon (server validation)
 *   POST /checkout       → real order placement (order_token guards doubles)
 *   GET  /family/state   → family shared-cart live polling
 *
 * The 3D trolley is always re-synced from the server response cart — never
 * from local guesses — so 2D shop, 3D store and family members stay in sync.
 * Depends on: THREE-loaded engine (window.BachatV3D) + V3D_LANG + BACHAT_CSRF.
 */
(function () {
  'use strict';

  const LANG = window.V3D_LANG || {};
  const $ = (sel) => document.querySelector(sel);
  const L = (k, fallback) => LANG[k] || fallback || k;
  const money = (n) => '₹' + (Number(n) % 1 === 0 ? Number(n) : Number(n).toFixed(2));
  const csrf = () => window.BACHAT_CSRF || '';

  const state = {
    api: null,
    society: '',
    categories: [],
    products: [],
    cart: { count: 0, items: [], version: 1, family: null },
    features: {},
    selectedId: null,
    selectedVariant: null,
    qty: 1,
    quality: null,
    soundOn: true,
    sensitivity: 1.0,
    familyTimer: null,
    lastFamilyVersion: null,
    checkoutBusy: false,
    touchMode: ('ontouchstart' in window) && window.matchMedia('(pointer: coarse)').matches,
    guided: false,
  };

  /* ======================================================================
   *  Backend helpers
   * ==================================================================== */
  async function jfetch(url, opts) {
    const res = await fetch(url, Object.assign({
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json', 'X-CSRF-Token': csrf() },
    }, opts || {}));
    const ct = res.headers.get('Content-Type') || '';
    if (!ct.includes('json')) throw new Error(L('load_fail', 'Could not load data'));
    const j = await res.json();
    if (j && j.feature) throw new Error(L('feature_off', 'This feature is disabled.'));
    return j;
  }
  const postForm = (url, data) => jfetch(url, { method: 'POST', body: new URLSearchParams(data) });

  /* ======================================================================
   *  Boot
   * ==================================================================== */
  document.addEventListener('DOMContentLoaded', boot);

  async function boot() {
    const host = $('#v3d-canvas-host');
    if (!window.BachatV3D || !window.THREE) {
      fatal(L('engine_fail', 'The 3D engine could not be loaded.'));
      return;
    }
    if (!webglAvailable()) {
      fatal(L('webgl', 'WebGL is not available on this device.'));
      return;
    }

    /* load catalog + live cart */
    let data;
    try {
      data = await jfetch(window.BACHAT_URL + 'shop/3d/data');
    } catch (e) {
      fatal(L('load_fail', 'Could not load the store catalog.'));
      return;
    }
    state.society = (data.society && data.society.name) || '';
    state.categories = data.categories || [];
    state.products = data.products || [];
    state.cart = Object.assign({ count: 0, items: [], version: 1, family: null }, data.cart || {});
    state.features = data.features || {};

    /* quality: auto by device, remember manual choice */
    const savedQ = localStorage.getItem('v3d_quality');
    const isMobile = state.touchMode || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    state.quality = savedQ || (isMobile ? 'medium' : 'high');
    state.soundOn = localStorage.getItem('v3d_sound') !== '0';
    const savedSens = parseFloat(localStorage.getItem('v3d_sensitivity') || '1');
    if (!isNaN(savedSens)) state.sensitivity = savedSens;

    /* create the engine */
    let api;
    try {
      api = window.BachatV3D.createVirtualStore(host, {
        categories: state.categories,
        products: state.products,
        features: {
          v3d_sound: state.features.v3d_sound !== false && state.soundOn,
          v3d_first_person: state.features.v3d_first_person !== false,
          v3d_hq_graphics: state.features.v3d_hq_graphics !== false,
        },
        quality: state.quality,
        sensitivity: state.sensitivity,
        soundEnabled: state.soundOn && state.features.v3d_sound !== false,
        touchMode: state.touchMode,
        lang: { welcome_sub: LANG.welcome_sub },
        onAimChange: onAim,
        onSelectProduct: openProductSheet,
        onFocusCategory: (id) => state.api && state.api.focusCategory(id),
        onCartClick: openTrolley,
        onActivate: () => {
          const hit = state.lastAim || state.api.pickTolerant(0, 0);
          if (!hit) return;
          if (hit.productId !== undefined) openProductSheet(hit.productId);
          else if (hit.categoryId !== undefined && hit.categoryId !== -1) state.api.focusCategory(hit.categoryId);
        },
        onCheckoutZone: (inZone) => $('#v3d-checkout-cta').hidden = !inZone,
        onSection: (sec) => updateSection(sec),
        onSlowDevice: () => { $('#v3d-slow').hidden = false; },
        onTrolleyVisual: (info) => updateTrolleyMeter(info),
        onFatal: (err) => fatal(L('fatal', 'The 3D scene stopped unexpectedly.')),
      });
    } catch (e) {
      fatal(L('engine_fail', 'The 3D engine could not start.'));
      return;
    }
    state.api = api;
    window.__v3d = state; // debug/verification handle

    /* trolley initial sync from server-confirmed cart */
    syncTrolleyFromCart();

    $('#v3d-loading').hidden = true;
    bindHud();
    refreshCartBadge();
    drawMinimap();
    updateFamilyBadge();
    if (state.cart.family) startFamilyPolling();
    applyFeatureFlags();

    window.addEventListener('focus', () => { softRefreshCart(); });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) softRefreshCart();
    });
  }

  function webglAvailable() {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (e) { return false; }
  }

  function fatal(msg) {
    const box = $('#v3d-fatal');
    $('#v3d-loading').hidden = true;
    if (box) { $('#v3d-fatal-msg').textContent = msg; box.hidden = false; }
  }

  function applyFeatureFlags() {
    if (state.features.v3d_first_person === false) {
      // guided/overview only: hide free-walk hints, force tap-to-walk
      $('#v3d-hint').textContent = L('hint_guided', 'Use section buttons or the minimap to move between sections.');
    }
    if (state.features.v3d_sound === false) {
      const t = $('#v3d-sound');
      if (t) { t.hidden = true; }
    }
    if (state.features.v3d_hq_graphics === false) {
      state.quality = state.quality === 'high' ? 'medium' : state.quality;
      const sel = $('#v3d-quality');
      if (sel) [...sel.options].forEach((o) => { if (o.value === 'high') o.disabled = true; });
    }
    if (state.features.family_shopping === false) {
      const familyBtn = $('#v3d-family-btn');
      if (familyBtn) familyBtn.hidden = true;
    }
  }

  /* ======================================================================
   *  HUD bindings
   * ==================================================================== */
  function bindHud() {
    $('#v3d-exit').addEventListener('click', () => { window.location.href = window.BACHAT_URL + 'shop'; });
    $('#v3d-family-btn').addEventListener('click', openFamilyInvite);
    $('#v3d-family-close').addEventListener('click', closeFamilyInvite);
    $('#v3d-family-create-btn').addEventListener('click', createFamilyFrom3D);
    $('#v3d-family-link-btn').addEventListener('click', createFamilyLink);
    $('#v3d-family-copy').addEventListener('click', copyFamilyLink);
    $('#v3d-family-share').addEventListener('click', shareFamilyLink);
    $('#v3d-cart').addEventListener('click', openTrolley);
    $('#v3d-overview').addEventListener('click', () => { state.api.overview(); stopGuided(); });
    $('#v3d-list').addEventListener('click', openListView);
    $('#v3d-list-close').addEventListener('click', () => { $('#v3d-list').hidden = true; });

    /* search */
    const searchInput = $('#v3d-search');
    const searchBox = $('#v3d-search-results');
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) { searchBox.hidden = true; return; }
      const hits = state.products.filter((p) => (p.name + ' ' + p.brand).toLowerCase().includes(q)).slice(0, 8);
      searchBox.innerHTML = hits.length ? hits.map((p) =>
        '<button class="v3d-sr" data-pid="' + p.id + '">' +
        '<img src="' + (p.imageUrl || fallbackImg()) + '" alt="" onerror="this.src=\'' + fallbackImg() + '\'">' +
        '<span class="v3d-sr-name">' + esc(p.name) + '</span>' +
        '<span class="v3d-sr-price">' + money(p.price) + '</span></button>'
      ).join('') : '<div class="v3d-sr-none">' + esc(L('no_results', 'No products found')) + '</div>';
      searchBox.hidden = false;
      searchBox.querySelectorAll('[data-pid]').forEach((b) => {
        b.addEventListener('click', () => {
          searchBox.hidden = true; searchInput.value = '';
          openProductSheet(Number(b.dataset.pid));
        });
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#v3d-search-wrap')) searchBox.hidden = true;
    });

    /* category shortcuts */
    const catBar = $('#v3d-cats');
    catBar.innerHTML = state.categories.map((c) =>
      '<button class="v3d-cat" data-cid="' + c.id + '">' + esc(c.name) + '</button>').join('');
    catBar.querySelectorAll('[data-cid]').forEach((b) => {
      b.addEventListener('click', () => state.api.focusCategory(Number(b.dataset.cid)));
    });

    /* settings menu */
    $('#v3d-settings-btn').addEventListener('click', () => {
      const m = $('#v3d-settings');
      m.hidden = !m.hidden;
    });
    const qsel = $('#v3d-quality');
    qsel.value = state.quality;
    qsel.addEventListener('change', () => {
      state.quality = qsel.value;
      localStorage.setItem('v3d_quality', state.quality);
      state.api.setQuality(state.quality);
    });
    const sens = $('#v3d-sensitivity');
    sens.value = String(state.sensitivity);
    sens.addEventListener('input', () => {
      state.sensitivity = parseFloat(sens.value) || 1;
      localStorage.setItem('v3d_sensitivity', String(state.sensitivity));
      state.api.setSensitivity(state.sensitivity);
    });
    const snd = $('#v3d-sound-toggle');
    snd.checked = state.soundOn;
    snd.addEventListener('change', () => {
      state.soundOn = snd.checked;
      localStorage.setItem('v3d_sound', state.soundOn ? '1' : '0');
      state.api.setSound(state.soundOn && state.features.v3d_sound !== false);
    });
    $('#v3d-fullscreen').addEventListener('click', toggleFullscreen);
    $('#v3d-mobile-toggle').addEventListener('click', () => {
      const joy = $('#v3d-joy');
      const show = joy.hidden || getComputedStyle(joy).display === 'none';
      joy.style.display = show ? 'block' : 'none';
      state.touchMode = show;
      $('#v3d-mobile-toggle').classList.toggle('on', show);
    });

    /* guided tour */
    $('#v3d-tour-btn').addEventListener('click', startGuided);
    $('#v3d-tour-next').addEventListener('click', () => state.api.nextTourStop());
    $('#v3d-tour-stop').addEventListener('click', stopGuided);

    /* product sheet */
    $('#v3d-close-sheet').addEventListener('click', closeProductSheet);
    $('#v3d-qty-minus').addEventListener('click', () => setQty(state.qty - 1));
    $('#v3d-qty-plus').addEventListener('click', () => setQty(state.qty + 1));
    $('#v3d-add').addEventListener('click', addSelected);
    $('#v3d-sheet-cart').addEventListener('click', openTrolley);

    /* trolley drawer */
    $('#v3d-close-trolley').addEventListener('click', () => { $('#v3d-trolley').hidden = true; });
    $('#v3d-trolley-go').addEventListener('click', openCheckoutModal);

    /* checkout CTA + modal */
    $('#v3d-checkout-cta').addEventListener('click', openCheckoutModal);
    $('#v3d-co-close').addEventListener('click', () => { $('#v3d-checkout').hidden = true; });
    $('#v3d-co-2d').addEventListener('click', () => { window.location.href = window.BACHAT_URL + 'checkout'; });
    $('#v3d-co-confirm').addEventListener('click', placeOrder);
    $('#v3d-co-coupon-apply').addEventListener('click', applyCoupon);
    $('#v3d-co-coupon-remove').addEventListener('click', removeCoupon);

    /* slow banner */
    $('#v3d-slow-go').addEventListener('click', () => { window.location.href = window.BACHAT_URL + 'shop'; });

    /* joystick */
    bindJoystick();

    /* Tutorial kept optional: shopping starts directly without blocking the scene. */
    closeTut();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fallbackImg() { return window.V3D_FALLBACK_IMG || ''; }

  function toggleFullscreen() {
    const el = document.getElementById('v3d-shell');
    if (!document.fullscreenElement) {
      (el.requestFullscreen?.() || Promise.reject()).catch?.(() => {});
    } else document.exitFullscreen?.();
  }

  /* ======================================================================
   *  Joystick (touch)
   * ==================================================================== */
  function bindJoystick() {
    const joy = $('#v3d-joy'), knob = $('#v3d-joy-knob');
    let active = false, jid = null;
    const R = 44;
    function setFromEvent(e) {
      const r = joy.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      state.api.setJoystick(dx / R, -dy / R);
    }
    joy.addEventListener('pointerdown', (e) => {
      active = true; jid = e.pointerId;
      joy.setPointerCapture?.(jid);
      setFromEvent(e);
      e.preventDefault();
    });
    joy.addEventListener('pointermove', (e) => { if (active && e.pointerId === jid) setFromEvent(e); });
    const end = (e) => {
      if (!active || e.pointerId !== jid) return;
      active = false;
      knob.style.transform = 'translate(0,0)';
      state.api.setJoystick(0, 0);
    };
    joy.addEventListener('pointerup', end);
    joy.addEventListener('pointercancel', end);
    if (!state.touchMode) joy.style.display = 'none';
  }

  /* ======================================================================
   *  Aim chip + act button
   * ==================================================================== */
  function onAim(hit) {
    state.lastAim = hit;
    const chip = $('#v3d-aim');
    const act = $('#v3d-act');
    if (!hit || hit.productId === undefined) {
      chip.hidden = true;
      if (hit && hit.categoryId !== undefined && hit.categoryId !== -1) {
        const cat = state.categories.find((c) => c.id === hit.categoryId);
        if (cat) {
          chip.hidden = false;
          chip.innerHTML = '<strong>' + esc(cat.name) + '</strong><span>' + esc(L('tap_walk', 'tap to walk here')) + '</span>';
        }
      }
      act.hidden = true;
      return;
    }
    const p = state.products.find((x) => x.id === hit.productId);
    if (!p) { chip.hidden = true; act.hidden = true; return; }
    chip.hidden = false;
    const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
    chip.innerHTML =
      '<strong>' + esc(p.name) + '</strong>' +
      '<span>' + esc(p.packSize || '') + ' · ' + money(p.price) + (off ? ' · ' + off + '% off' : '') + '</span>';
    if (!state.touchMode) {
      act.hidden = false;
      act.textContent = L('view_product', 'View product');
    }
  }

  /* ======================================================================
   *  Product sheet
   * ==================================================================== */
  function openProductSheet(pid) {
    const p = state.products.find((x) => x.id === pid);
    if (!p) return;
    state.selectedId = pid;
    state.selectedVariant = p;
    state.qty = Math.max(1, Math.min(p.maxQty || 10, 1));
    $('#v3d-sheet-img').src = p.imageUrl || fallbackImg();
    $('#v3d-sheet-name').textContent = p.name;
    $('#v3d-sheet-brand').textContent = p.brand ? ('Brand: ' + p.brand) : '';
    $('#v3d-sheet-desc').textContent = p.desc || '';
    $('#v3d-sheet-pack').textContent = p.packSize + (p.sku ? (' · ' + p.sku) : '');
    $('#v3d-sheet-price').textContent = money(p.price);
    $('#v3d-sheet-mrp').textContent = p.mrp > p.price ? money(p.mrp) : '';
    const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
    $('#v3d-sheet-off').textContent = off ? (off + '% OFF') : '';
    $('#v3d-sheet-off').hidden = !off;
    const stock = $('#v3d-sheet-stock');
    if (p.stock <= 0) { stock.textContent = L('out_of_stock', 'Out of stock'); stock.className = 'v3d-stock bad'; }
    else if (p.stock <= 5) { stock.textContent = (L('few_left', 'Hurry! Only :n left') || '').replace(':n', p.stock); stock.className = 'v3d-stock ok'; }
    else { stock.textContent = L('in_stock', 'In stock'); stock.className = 'v3d-stock ok'; }

    /* variants of the same product (other pack sizes) */
    const variants = state.products.filter((x) => x.id === pid);
    const varBox = $('#v3d-sheet-variants');
    if (variants.length > 1) {
      varBox.innerHTML = '<div class="v3d-var-title">' + esc(L('other_packs', 'Other pack sizes')) + '</div>' +
        '<div class="v3d-var-row">' + variants.map((v, i) =>
          '<button class="v3d-var ' + (v.variantId === p.variantId ? 'on' : '') + (v.stock <= 0 ? ' na' : '') + '" data-vid="' + v.variantId + '">' +
          esc(v.packSize) + ' · ' + money(v.price) + '</button>').join('') + '</div>';
      varBox.querySelectorAll('[data-vid]').forEach((b) => {
        b.addEventListener('click', () => {
          const v = variants.find((x) => x.variantId === Number(b.dataset.vid));
          if (v && v.stock > 0) openProductSheet(pid, v);
        });
      });
    } else varBox.innerHTML = '';
    setQty(1);
    $('#v3d-sheet').hidden = false;
  }
  function closeProductSheet() { $('#v3d-sheet').hidden = true; state.selectedId = null; }
  function setQty(n) {
    const p = state.selectedVariant;
    const max = p ? (p.maxQty || 10) : 10;
    state.qty = Math.max(1, Math.min(max, Math.round(n) || 1));
    $('#v3d-sheet-qty').textContent = String(state.qty);
  }

  /* ======================================================================
   *  Cart operations (server-authoritative; syncs the 3D trolley)
   * ==================================================================== */
  function syncTrolleyFromCart() {
    const map = {};
    (state.cart.items || []).forEach((i) => {
      const p = state.products.find((x) => x.variantId === i.variantId);
      if (p) map[p.id] = (map[p.id] || 0) + i.qty;
    });
    state.api.syncTrolley(map);
    const totalQty = (state.cart.items || []).reduce((s, i) => s + i.qty, 0);
    state.api.setBadge(Math.round(totalQty));
  }

  function updateTrolleyMeter(info) {
    const meter = $('#v3d-trolley-meter');
    if (!meter) return;
    const pct = Math.min(100, Math.round((info.slots / info.cap) * 100));
    meter.style.width = pct + '%';
    meter.parentElement.title = L('trolley_full', 'Trolley capacity') + ': ' + info.slots + '/' + info.cap;
  }

  async function addSelected() {
    const p = state.selectedVariant;
    if (!p) return;
    if (p.stock <= 0) { toast(L('out_of_stock'), true); return; }
    const btn = $('#v3d-add');
    btn.disabled = true;
    try {
      const j = await postForm(window.BACHAT_URL + 'cart/add', { variant_id: p.variantId, qty: state.qty });
      if (j.ok) {
        toast(L('added', 'Added to trolley'));
        state.cart.version = j.cart_version ?? state.cart.version;
        if (typeof j.cart_count === 'number') state.cart.count = j.cart_count;
        refreshCartBadge();
        await softRefreshCart(true);
        state.api.flyToTrolley(p.id);
        closeProductSheet();
      } else toast(j.message || L('error'), true);
    } catch (e) {
      toast(e.message || L('error'), true);
    }
    btn.disabled = false;
  }

  /** Re-fetch /shop/3d/data cart part; keeps the trolley server-true. */
  async function softRefreshCart(skipTrolley) {
    try {
      const d = await jfetch(window.BACHAT_URL + 'shop/3d/data');
      state.cart = Object.assign(state.cart, d.cart || {});
      refreshCartBadge();
      if (!skipTrolley) syncTrolleyFromCart();
      updateFamilyBadge();
    } catch (e) { /* silent — next poll will recover */ }
  }

  function refreshCartBadge() {
    const c = $('#v3d-cart-count');
    const n = Math.round(state.cart.count || 0);
    c.textContent = String(n);
    c.classList.remove('v3d-pop');
    void c.offsetWidth;
    c.classList.add('v3d-pop');
    const t = $('#v3d-cart-total');
    if (t) {
      const total = (state.cart.items || []).reduce((s, i) => s + i.price * i.qty, 0);
      t.textContent = money(total);
    }
  }

  function updateFamilyBadge() {
    const b = $('#v3d-family-badge');
    if (!b) return;
    const fam = state.cart.family;
    if (fam) {
      b.hidden = false;
      b.innerHTML = '👨‍👩‍👧 ' + esc(fam.name) + ' · ' + esc(L('shared_cart', 'shared cart')) +
        (fam.canShop ? '' : ' · ' + esc(L('view_only', 'view only')));
    } else b.hidden = true;
  }

  /* ======================================================================
   *  Family live sync (polling)
   * ==================================================================== */
  function startFamilyPolling() {
    stopFamilyPolling();
    state.familyTimer = setInterval(async () => {
      if (document.hidden) return;
      try {
        const j = await jfetch(window.BACHAT_URL + 'family/state');
        if (!j.familyMode) { stopFamilyPolling(); return; }
        if (state.lastFamilyVersion !== null && j.version !== state.lastFamilyVersion) {
          state.cart.items = j.cart.items;
          state.cart.count = j.cart.count;
          refreshCartBadge();
          syncTrolleyFromCart();
          toast(L('family_synced', 'Family cart updated'), false, true);
        }
        state.lastFamilyVersion = j.version;
      } catch (e) { /* transient */ }
    }, 6000);
  }
  function stopFamilyPolling() {
    if (state.familyTimer) clearInterval(state.familyTimer);
    state.familyTimer = null;
    state.lastFamilyVersion = null;
  }

  /* ======================================================================
   *  Trolley drawer
   * ==================================================================== */
  function openTrolley() {
    const body = $('#v3d-trolley-body');
    const items = state.cart.items || [];
    if (!items.length) {
      body.innerHTML = '<div class="v3d-trolley-empty">' + esc(L('trolley_empty', 'Your trolley is empty.')) + '</div>';
    } else {
      body.innerHTML = items.map((i) =>
        '<div class="v3d-trow" data-vid="' + i.variantId + '">' +
        '<img src="' + (i.imageUrl || fallbackImg()) + '" alt="" onerror="this.src=\'' + fallbackImg() + '\'">' +
        '<div class="v3d-tinfo"><strong>' + esc(i.name) + '</strong><span>' + esc(i.packSize || '') + ' · ' + money(i.price) + '</span></div>' +
        '<span class="v3d-tqty"><button class="v3d-tq-minus">−</button><span>' + i.qty + '</span><button class="v3d-tq-plus">+</button></span>' +
        '<button class="v3d-tdel" title="' + esc(L('remove', 'Remove')) + '">×</button>' +
        '</div>').join('');
      body.querySelectorAll('.v3d-trow').forEach((row) => {
        const vid = Number(row.dataset.vid);
        row.querySelector('.v3d-tq-plus').addEventListener('click', () => changeQty(vid, 1));
        row.querySelector('.v3d-tq-minus').addEventListener('click', () => changeQty(vid, -1));
        row.querySelector('.v3d-tdel').addEventListener('click', () => removeLine(vid));
      });
    }
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    $('#v3d-trolley-total').textContent = money(total);
    $('#v3d-trolley-count').textContent = String(items.length);
    $('#v3d-trolley-go').disabled = !items.length;
    $('#v3d-trolley').hidden = false;
  }

  async function changeQty(vid, delta) {
    const item = (state.cart.items || []).find((i) => i.variantId === vid);
    if (!item) return;
    const newQty = Math.max(0, item.qty + delta);
    try {
      await postForm(window.BACHAT_URL + 'cart/update', { variant_id: vid, qty: newQty });
      await softRefreshCart();
      openTrolley(); // re-render with server state
    } catch (e) { toast(L('error'), true); }
  }
  async function removeLine(vid) {
    try {
      await postForm(window.BACHAT_URL + 'cart/remove', { variant_id: vid });
      await softRefreshCart();
      openTrolley();
    } catch (e) { toast(L('error'), true); }
  }

  /* ======================================================================
   *  Product list view (quick find without walking)
   * ==================================================================== */
  function openListView() {
    const body = $('#v3d-list-body');
    const byCat = {};
    state.products.forEach((p) => { (byCat[p.categoryId] = byCat[p.categoryId] || []).push(p); });
    body.innerHTML = state.categories.map((c) => {
      const ps = byCat[c.id] || [];
      if (!ps.length) return '';
      return '<div class="v3d-list-cat">' + esc(c.name) + '</div>' + ps.map((p) =>
        '<div class="v3d-list-row" data-pid="' + p.id + '">' +
        '<img src="' + (p.imageUrl || fallbackImg()) + '" alt="" onerror="this.src=\'' + fallbackImg() + '\'">' +
        '<div class="v3d-list-info"><strong>' + esc(p.name) + '</strong><span>' + esc(p.packSize || '') + '</span></div>' +
        '<span class="v3d-price-s">' + money(p.price) + '</span>' +
        '<button class="v3d-btn v3d-btn-primary v3d-btn-add" data-add="' + p.variantId + '" ' + (p.stock <= 0 ? 'disabled' : '') + '>' + esc(L('add', 'Add')) + '</button>' +
        '</div>').join('');
    }).join('');
    body.querySelectorAll('[data-pid]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-add]')) return;
        $('#v3d-list').hidden = true;
        openProductSheet(Number(row.dataset.pid));
      });
    });
    body.querySelectorAll('[data-add]').forEach((b) => {
      b.addEventListener('click', async (e) => {
        e.stopPropagation();
        const vid = Number(b.dataset.add);
        b.disabled = true;
        try {
          const j = await postForm(window.BACHAT_URL + 'cart/add', { variant_id: vid, qty: 1 });
          if (j.ok) {
            toast(L('added'));
            await softRefreshCart(true);
            const p = state.products.find((x) => x.variantId === vid);
            if (p) state.api.flyToTrolley(p.id);
          } else toast(j.message || L('error'), true);
        } catch (err) { toast(L('error'), true); }
        b.disabled = false;
      });
    });
    $('#v3d-list').hidden = false;
  }

  /* ======================================================================
   *  Checkout modal — the 3D interface of the REAL checkout
   * ==================================================================== */
  async function openCheckoutModal() {
    $('#v3d-trolley').hidden = true;
    let s;
    try {
      s = await jfetch(window.BACHAT_URL + 'cart/state');
    } catch (e) { toast(e.message || L('error'), true); return; }
    if (!s.items || !s.items.length) { toast(L('trolley_empty'), true); return; }

    const fam = s.family;
    const box = $('#v3d-co-items');
    box.innerHTML = s.items.map((i) =>
      '<div class="v3d-co-row' + (i.inStock ? '' : ' oos') + '">' +
      '<img src="' + (i.imageUrl || fallbackImg()) + '" alt="" onerror="this.src=\'' + fallbackImg() + '\'">' +
      '<div class="v3d-co-info"><strong>' + esc(i.name) + '</strong><span>' + esc(i.packSize || '') + ' × ' + i.qty +
      (i.inStock ? '' : ' · ' + esc(L('out_of_stock'))) + '</span></div>' +
      '<span>' + money(i.lineTotal) + '</span></div>').join('');

    $('#v3d-co-subtotal').textContent = money(s.subtotal);
    $('#v3d-co-discount-row').hidden = !s.discount;
    $('#v3d-co-discount').textContent = '−' + money(s.discount);
    $('#v3d-co-delivery-row').hidden = true; // pickup by default in-store
    $('#v3d-co-total').textContent = money(Math.max(0, s.subtotal - s.discount));
    const cup = $('#v3d-co-coupon-code');
    cup.value = s.coupon || '';
    $('#v3d-co-coupon-apply').hidden = !!s.coupon;
    $('#v3d-co-coupon-remove').hidden = !s.coupon;
    $('#v3d-co-coupon-msg').textContent = '';

    const confirm = $('#v3d-co-confirm');
    const sharedBlocked = fam && !fam.canCheckout;
    confirm.disabled = sharedBlocked;
    $('#v3d-co-note').textContent = sharedBlocked
      ? L('family_checkout_blocked', 'View-only access — ask a shopping member to checkout.')
      : (fam ? L('family_checkout_note', 'This order uses the SHARED family cart.') : '');

    $('#v3d-co-contact-name').value = (s.contact && s.contact.name) || '';
    $('#v3d-co-contact-phone').value = (s.contact && s.contact.phone) || '';

    /* live billing screen in the 3D scene */
    setBillingScreen(s);

    $('#v3d-checkout').hidden = false;
    state.checkoutBusy = false;
  }

  async function applyCoupon() {
    const code = $('#v3d-co-coupon-code').value.trim();
    if (!code) return;
    try {
      const j = await postForm(window.BACHAT_URL + 'cart/coupon', { action: 'apply', code });
      $('#v3d-co-coupon-msg').textContent = j.message || '';
      await openCheckoutModal();
    } catch (e) {
      $('#v3d-co-coupon-msg').textContent = e.message || L('error');
    }
  }
  async function removeCoupon() {
    try {
      await postForm(window.BACHAT_URL + 'cart/coupon', { action: 'remove' });
      await openCheckoutModal();
    } catch (e) { /* ignore */ }
  }

  async function placeOrder() {
    if (state.checkoutBusy) return;   // prevent double submissions
    state.checkoutBusy = true;
    const btn = $('#v3d-co-confirm');
    const err = $('#v3d-co-error');
    err.textContent = '';
    btn.disabled = true;
    btn.textContent = L('placing', 'Placing order…');
    const token = 'v3d-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
    try {
      const res = await fetch(window.BACHAT_URL + 'checkout', {
        method: 'POST',
        redirect: 'follow',
        headers: { 'X-CSRF-Token': csrf(), 'X-Requested-With': 'XMLHttpRequest' },
        body: new URLSearchParams({
          _token: csrf(),
          order_token: token,
          confirm: '1',
          fulfilment: 'pickup',
          payment_method: 'cod',
          contact_name: $('#v3d-co-contact-name').value || 'Customer',
          contact_phone: $('#v3d-co-contact-phone').value || '',
        }),
      });
      const url = res.url || '';
      if (url.includes('/orders/')) {
        showOrderConfirmation(url);
      } else if (url.includes('/cart') || url.includes('/checkout')) {
        err.textContent = L('checkout_error', 'Could not place the order — check your cart and contact details.');
        state.checkoutBusy = false;
        btn.disabled = false;
        btn.textContent = L('confirm_order', 'Confirm order');
      } else {
        showOrderConfirmation(url);
      }
    } catch (e) {
      err.textContent = e.message || L('checkout_error');
      state.checkoutBusy = false;
      btn.disabled = false;
      btn.textContent = L('confirm_order', 'Confirm order');
    }
  }

  function showOrderConfirmation(url) {
    $('#v3d-co-form').hidden = true;
    const done = $('#v3d-co-done');
    done.hidden = false;
    if (window.BachatSFX && window.BachatSFX.checkout) window.BachatSFX.checkout();
    $('#v3d-co-done-link').onclick = () => { window.location.href = url; };
  }

  function setBillingScreen(s) {
    // the engine exposes a screen material via the api when available
    if (!state.api || !state.api.setBillingText) return;
    state.api.setBillingText(s.subtotal, s.discount, Math.max(0, s.subtotal - s.discount), s.count);
  }

  /* ======================================================================
   *  Minimap
   * ==================================================================== */
  function drawMinimap() {
    const cv = $('#v3d-minimap');
    if (!cv || !state.api) return;
    const data = state.api.minimapData();
    const ctx = cv.getContext('2d');
    const W = cv.width = 148, H = cv.height = 122;
    const b = data.bounds;
    const sx = (x) => (x - b.minX) / (b.maxX - b.minX) * W;
    const sz = (z) => (z - b.minZ) / (b.maxZ - b.minZ) * H;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(246,251,244,0.92)';
    ctx.strokeStyle = '#1e8a44';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.rect(1, 1, W - 2, H - 2); ctx.fill(); ctx.stroke();
    // zones
    data.zones.forEach((z) => {
      ctx.fillStyle = z.kind === 'checkout' ? 'rgba(180,83,9,0.30)'
        : z.kind === 'produce' ? 'rgba(21,128,61,0.30)'
        : z.kind === 'fridge' ? 'rgba(14,116,144,0.30)' : 'rgba(30,138,68,0.16)';
      ctx.fillRect(sx(z.minX), sz(z.minZ), sx(z.maxX) - sx(z.minX), sz(z.maxZ) - sz(z.minZ));
      ctx.fillStyle = '#33443a';
      ctx.font = '7px system-ui';
      ctx.textAlign = 'center';
      const label = z.name.length > 12 ? z.name.slice(0, 11) + '…' : z.name;
      ctx.fillText(label, (sx(z.minX) + sx(z.maxX)) / 2, (sz(z.minZ) + sz(z.maxZ)) / 2 + 2);
    });
    // player arrow
    const p = state.api.playerPos();
    const px = sx(p.x), pz = sz(p.z);
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-p.yaw);
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(-4.5, 5);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    requestAnimationFrame(() => {
      if (!$('#v3d-shell').hidden) setTimeout(drawMinimap, 500);
    });
  }

  /* ======================================================================
   *  Section / guided tour / tutorial / toast
   * ==================================================================== */
  function updateSection(sec) {
    const el = $('#v3d-section');
    el.textContent = sec ? sec.name : '';
    el.parentElement.hidden = !sec;
  }

  function startGuided() {
    state.guided = true;
    $('#v3d-tour-bar').hidden = false;
    $('#v3d-tour-btn').hidden = true;
    state.api.startTour();
  }
  function stopGuided() {
    if (!state.guided) return;
    state.guided = false;
    state.api.stopTour();
    $('#v3d-tour-bar').hidden = true;
    $('#v3d-tour-btn').hidden = false;
  }

  function openFamilyInvite() {
    const modal = $('#v3d-family-modal');
    const fam = state.cart.family;
    modal.hidden = false;
    $('#v3d-family-error').hidden = true;
    $('#v3d-family-link-box').hidden = true;
    $('#v3d-family-create').hidden = !!fam;
    $('#v3d-family-invite').hidden = !fam;
  }

  function closeFamilyInvite() {
    $('#v3d-family-modal').hidden = true;
  }

  async function createFamilyFrom3D() {
    const input = $('#v3d-family-name');
    const name = input.value.trim();
    const error = $('#v3d-family-error');
    error.hidden = true;
    if (name.length < 2) {
      error.textContent = 'Enter a group name with at least 2 characters.';
      error.hidden = false;
      input.focus();
      return;
    }
    try {
      const created = await postForm(window.BACHAT_URL + 'family/group', { name });
      if (!created.ok) throw new Error(created.message || 'Could not create the group.');
      await postForm(window.BACHAT_URL + 'family/mode', { group_id: String(created.group_id) });
      state.cart.family = { id: created.group_id, name: created.name, canShop: true };
      updateFamilyBadge();
      $('#v3d-family-create').hidden = true;
      $('#v3d-family-invite').hidden = false;
      toast('Family shopping group created.');
    } catch (e) {
      error.textContent = e.message || 'Could not create the group.';
      error.hidden = false;
    }
  }

  async function createFamilyLink() {
    const fam = state.cart.family;
    const error = $('#v3d-family-error');
    error.hidden = true;
    if (!fam || !fam.id) {
      error.textContent = 'Create a family shopping group first.';
      error.hidden = false;
      return;
    }
    try {
      const j = await postForm(window.BACHAT_URL + 'family/invite', {
        group_id: String(fam.id),
        role: $('#v3d-family-role').value,
      });
      if (!j.ok || !j.join_url) throw new Error(j.message || 'Could not create invite link.');
      const input = $('#v3d-family-link');
      input.value = j.join_url;
      $('#v3d-family-link-box').hidden = false;
      toast('Single-person invite link created.');
    } catch (e) {
      error.textContent = e.message || 'Could not create invite link.';
      error.hidden = false;
    }
  }

  async function copyFamilyLink() {
    const input = $('#v3d-family-link');
    try {
      await navigator.clipboard.writeText(input.value);
      toast('Invite link copied.');
    } catch (e) {
      input.select();
      document.execCommand('copy');
      toast('Invite link copied.');
    }
  }

  async function shareFamilyLink() {
    const input = $('#v3d-family-link');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Join our Bachat shared shopping group', text: 'Use this link to join our shared grocery cart.', url: input.value });
        return;
      } catch (e) {}
    }
    await copyFamilyLink();
  }

  const TUT = [
    { icon: '🛒', k1: 'tut1_t', b1: 'tut1_b' },
    { icon: '🥦', k1: 'tut2_t', b1: 'tut2_b' },
    { icon: '✅', k1: 'tut3_t', b1: 'tut3_b' },
  ];
  let tutIdx = 0;
  function showTutorial() {
    tutIdx = 0;
    renderTut();
    $('#v3d-tut').hidden = false;
  }
  function renderTut() {
    const t = TUT[tutIdx];
    $('#v3d-tut-icon').textContent = t.icon;
    $('#v3d-tut-title').textContent = L(t.k1, '');
    $('#v3d-tut-body').textContent = L(t.b1, '');
    const dots = $('#v3d-tut-dots');
    dots.innerHTML = TUT.map((_, i) => '<span class="' + (i === tutIdx ? 'on' : '') + '"></span>').join('');
    $('#v3d-tut-next').textContent = tutIdx === TUT.length - 1 ? L('tut_done', 'Start shopping') : L('tut_next', 'Next');
    $('#v3d-tut-skip').textContent = L('tut_skip', 'Skip');
  }
  function bindTutorialOnce() {
    $('#v3d-tut-next').addEventListener('click', () => {
      if (tutIdx < TUT.length - 1) { tutIdx++; renderTut(); }
      else closeTut();
    });
    $('#v3d-tut-skip').addEventListener('click', closeTut);
  }
  function closeTut() {
    $('#v3d-tut').hidden = true;
    localStorage.setItem('v3d_tut_done', '1');
  }

  let toastTimer = null;
  function toast(msg, isError, silent) {
    const el = $('#v3d-toast');
    el.textContent = msg;
    el.classList.toggle('err', !!isError);
    el.classList.add('show');
    if (!silent && !isError && window.BachatSFX && window.BachatSFX.add) window.BachatSFX.add();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  bindTutorialOnce();
})();
