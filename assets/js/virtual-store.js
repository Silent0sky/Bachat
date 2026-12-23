/**
 * Bachat Fresh Mart — FIRST-PERSON 3D virtual store (standalone PHP build).
 * Depends on: assets/js/virtual-store-engine.js (window.BachatV3D, three.js bundled)
 * Data:       GET  <base>/shop/3d/data → { society, categories[], products[], cart:{count, items[]} }
 * Cart:       POST <base>/cart/add|update|remove (variant_id, qty) — server validates everything.
 *
 * Engine contract: createVirtualStore(container, {
 *   products, categories, societyName, reducedMotion, touch,
 *   onProgress, onReady, onFatal, onLockChange, onAimChange, onSlowDevice,
 *   onSelectProduct(variantId|null), onCartClick()
 * }) → { dispose, focusCategory, focusOverview, flyToTrolley, setTrolleyContents, setJoystick, isLocked }
 *
 * Every engine "product" id is a VARIANT id (each pack size is a shelf package).
 * Nothing is faked: the fly-to-trolley animation and the basket contents only
 * update after the server confirmed the cart change (HTTP ok:true).
 */
(function () {
  'use strict';

  var BASE = window.BACHAT_URL || '/';
  var CSRF = window.BACHAT_CSRF || '';
  var engineUrl = (document.currentScript && document.currentScript.dataset.engine)
    || document.documentElement.getAttribute('data-v3d-engine') || '';
  var L = window.V3D_LANG || {};
  var TOUCH = !!window.V3D_FORCE_TOUCH || !(window.matchMedia && window.matchMedia('(hover: hover)').matches);
  var TUT_KEY = 'bachat_v3d_tut_v3';

  function webglOk() {
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return false;
      var lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return true;
    } catch (e) { return false; }
  }
  function money(n) {
    n = Number(n) || 0;
    return '\u20B9' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function el(id) { return document.getElementById(id); }
  function show(node, on) { if (node) node.hidden = !on; }

  var state = {
    data: null, byVariant: {}, byProduct: {}, categories: [],
    cartItems: [], cartCount: 0,
    selectedVariant: null, qty: 1,
    lastAim: null,
    handle: null, busy: false, step: 0, tutOpen: false
  };

  /* ------------------------------- boot ------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var shell = el('v3d-shell');
    if (!shell) return;

    if (!webglOk()) return fallback(L.webgl || 'This device/browser does not support WebGL, so the 3D store cannot render. Quick Shop has the same products, prices and cart.');

    fetch(BASE + 'shop/3d/data', { headers: { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { indexData(d); start(); })
      .catch(function () { return fallback(L.load_fail || 'Could not load the 3D store catalog. Please retry from Quick Shop.'); });
  });

  function fallback(msg) {
    var shell = el('v3d-shell');
    if (!shell) return;
    show(el('v3d-loading'), false);
    el('v3d-shell').insertAdjacentHTML('beforeend',
      '<div class="v3d-center"><div class="v3d-card">' +
      '<h2>' + esc(L.title || 'Bachat Fresh Mart — 3D') + '</h2>' +
      '<p class="v3d-muted">' + esc(msg) + '</p>' +
      '<a class="v3d-btn v3d-btn-primary" href="' + BASE + 'shop">' + esc(L.quick_shop || 'Continue in Quick Shop') + '</a>' +
      '</div></div>');
  }

  /* -------- index server rows: engine id = variantId, group by product ------- */
  function indexData(data) {
    state.data = data;
    state.categories = data.categories || [];
    state.byVariant = {};
    state.byProduct = {};
    (data.products || []).forEach(function (p) {
      /* engine product id = variantId; keep the parent product id for pack siblings */
      var row = Object.assign({}, p, { id: p.variantId, productId: p.id });
      state.byVariant[row.variantId] = row;
      if (!state.byProduct[p.id]) state.byProduct[p.id] = [];
      state.byProduct[p.id].push(row);
    });
    Object.keys(state.byProduct).forEach(function (pid) {
      state.byProduct[pid].sort(function (a, b) { return a.price - b.price; });
    });
    setCart((data.cart && data.cart.items) || [], (data.cart && data.cart.count) || 0);
  }

  function setCart(items, count) {
    state.cartItems = items || [];
    state.cartCount = Number(count) || 0;
    var badge = el('v3d-cart-count');
    if (badge) badge.textContent = String(state.cartCount);
    if (state.handle) {
      var map = {};
      state.cartItems.forEach(function (it) { map[it.variantId] = Number(it.qty) || 0; });
      state.handle.setTrolleyContents(map);
    }
  }

  function syncFromServer() {
    return fetch(BASE + 'shop/3d/data', { headers: { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); })
      .then(function (d) { indexData(d); })
      .catch(function () { /* keep last known state; next action retries */ });
  }

  /* ------------------------------- start ------------------------------- */
  function start() {
    el('v3d-society').textContent = (state.data.society && state.data.society.name) || '';

    bind('v3d-exit', function () { window.location.href = BASE + 'shop'; });
    bind('v3d-cart', openTrolley);
    bind('v3d-overview', function () { if (state.handle) state.handle.focusOverview(); });
    bind('v3d-list', openList);
    bind('v3d-list-close', function () { show(el('v3d-list'), false); });
    bind('v3d-close-sheet', closeSheet);
    bind('v3d-qty-plus', function () { setQty(state.qty + 1); });
    bind('v3d-qty-minus', function () { setQty(state.qty - 1); });
    bind('v3d-add', addSelected);
    bind('v3d-close-trolley', function () { show(el('v3d-trolley'), false); });
    bind('v3d-trolley-go', function () { window.location.href = BASE + 'cart'; });
    bind('v3d-tut-skip', closeTutorial);
    bind('v3d-tut-next', tutorialNext);
    bind('v3d-slow-go', function () { window.location.href = BASE + 'shop'; });
    /* mobile/touch: the green button under the aim chip acts on the current aim */
    bind('v3d-act', function () {
      var aim = state.lastAim;
      if (aim && aim.productId !== undefined) {
        var v = state.byVariant[aim.productId];
        if (v && v.stock > 0) openSheet(aim.productId);
      } else if (aim && aim.categoryId !== undefined && state.handle) {
        state.handle.focusCategory(aim.categoryId);
      } else if (aim && aim.trolley) {
        openTrolley();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!el('v3d-trolley').hidden) { show(el('v3d-trolley'), false); return; }
      if (!el('v3d-list').hidden) { show(el('v3d-list'), false); return; }
      if (!el('v3d-sheet').hidden) { closeSheet(); return; }
      window.location.href = BASE + 'shop';
    });

    initJoystick();
    if (TOUCH) { show(el('v3d-crosshair'), false); }
    setHint(TOUCH ? (L.hint_touch || 'Joystick to walk · drag to look · tap a product or the floor') : (L.hint_desktop || 'Click to look · WASD / arrows to walk (\u2190 \u2192 turn) \u00b7 E to pick up'));

    loadEngineScript(function () {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      state.handle = window.BachatV3D.createVirtualStore(el('v3d-canvas-host'), {
        products: Object.keys(state.byVariant).map(function (k) { return state.byVariant[k]; }),
        categories: state.categories,
        societyName: (state.data.society && state.data.society.name) || '',
        reducedMotion: reduced,
        touch: TOUCH,
        onProgress: function (l, t) {
          var pr = el('v3d-progress');
          if (pr && t > 0) pr.textContent = (l || 0) + ' / ' + t;
        },
        onReady: function () { show(el('v3d-loading'), false); if (!state.tutOpen) maybeTutorial(); },
        onFatal: function () {
          show(el('v3d-loading'), false);
          disposeEngine();
          fallback(L.fatal || 'The 3D scene stopped unexpectedly (WebGL may have run out of memory).');
        },
        onLockChange: function (locked) {
          var hint = el('v3d-hint');
          if (hint && !TOUCH) hint.style.opacity = locked ? '0' : '1';
        },
        onAimChange: onAim,
        onSlowDevice: function () { show(el('v3d-slow'), true); },
        onSelectProduct: function (id) { id === null ? closeSheet() : openSheet(id); },
        onCartClick: openTrolley
      });
    });
  }

  function disposeEngine() {
    if (state.handle) { try { state.handle.dispose(); } catch (e) { /* ignore */ } state.handle = null; }
  }

  function setHint(text) { var h = el('v3d-hint'); if (h) h.textContent = text; }

  /* --------------------------- aim feedback ---------------------------- */
  function onAim(aim) {
    state.lastAim = aim || null;
    var chip = el('v3d-aim');
    var act = el('v3d-act');
    if (!chip) return;
    var html = '';
    if (aim && aim.productId !== undefined) {
      var v = state.byVariant[aim.productId];
      if (v) {
        html = '<strong>' + esc(v.name) + '</strong> <span>' + esc(v.packSize) + ' \u00b7 ' + money(v.price) + '</span>';
        if (act) {
          act.textContent = (v.stock <= 0 ? (L.out_of_stock || 'Out of stock') : (L.tap_view || 'View') + ' \u00b7 ' + money(v.price));
          act.disabled = v.stock <= 0;
          show(act, true);
        }
      }
    } else if (aim && aim.categoryId !== undefined) {
      var c = state.categories.filter(function (x) { return x.id === aim.categoryId; })[0];
      html = '<span>' + esc((c && c.name) || '') + (aim.categoryId ? ' \u00b7 ' + (L.tap_walk || 'tap to walk') : '') + '</span>';
      if (act) show(act, false);
    } else if (aim && aim.trolley) {
      html = '<span>' + esc(L.my_trolley || 'My trolley') + ' \u00b7 ' + state.cartCount + '</span>';
      if (act) show(act, false);
    } else {
      if (act) show(act, false);
    }
    chip.innerHTML = html;
    show(chip, !!html);
  }

  /* --------------------------- product sheet --------------------------- */
  function openSheet(variantId) {
    var v = state.byVariant[variantId];
    if (!v) return;
    state.selectedVariant = v;
    state.qty = 1;
    var img = el('v3d-sheet-img');
    img.src = v.imageUrl || (img.getAttribute('data-fallback') || '');
    img.alt = v.name;
    renderSheet();
    show(el('v3d-sheet'), true);
  }

  function renderSheet() {
    var v = state.selectedVariant;
    if (!v) return;
    var siblings = state.byProduct[v.productId] || [v];
    el('v3d-sheet-name').textContent = v.name;
    el('v3d-sheet-pack').textContent = v.packSize || '';
    el('v3d-sheet-price').textContent = money(v.price);
    var mrpEl = el('v3d-sheet-mrp');
    mrpEl.textContent = v.mrp > v.price ? money(v.mrp) : '';
    mrpEl.style.display = v.mrp > v.price ? '' : 'none';
    var offEl = el('v3d-sheet-off');
    offEl.textContent = v.mrp > v.price ? Math.round(((v.mrp - v.price) / v.mrp) * 100) + '% OFF' : '';
    offEl.style.display = v.mrp > v.price ? '' : 'none';
    var stock = el('v3d-sheet-stock');
    stock.textContent = v.stock > 5 ? (L.in_stock || 'In stock') : (v.stock > 0 ? (L.few_left || 'Hurry! Only :n left').replace(':n', v.stock) : (L.out_of_stock || 'Out of stock'));
    stock.className = 'v3d-stock ' + (v.stock > 0 ? 'ok' : 'bad');
    setQty(state.qty);

    /* pack-size chips (same product, other pack sizes on this shelf) */
    var wrap = el('v3d-sheet-variants');
    if (siblings.length > 1) {
      wrap.innerHTML = '<p class="v3d-var-title">' + esc(L.other_packs || 'Other pack sizes here') + '</p><div class="v3d-var-row">' +
        siblings.map(function (s) {
          return '<button type="button" class="v3d-var' + (s.variantId === v.variantId ? ' on' : '') + (s.stock <= 0 ? ' na' : '') +
            '" data-vid="' + s.variantId + '"' + (s.stock <= 0 ? ' disabled' : '') + '>' +
            esc(s.packSize) + ' \u00b7 ' + money(s.price) + '</button>';
        }).join('') + '</div>';
      Array.prototype.forEach.call(wrap.querySelectorAll('button[data-vid]'), function (b) {
        b.addEventListener('click', function () {
          var s = state.byVariant[Number(b.getAttribute('data-vid'))];
          if (s && s.stock > 0) { state.selectedVariant = s; state.qty = 1; renderSheet(); }
        });
      });
    } else wrap.innerHTML = '';

    var add = el('v3d-add');
    add.disabled = v.stock <= 0;
    updateAddLabel();
  }

  function updateAddLabel() {
    var v = state.selectedVariant;
    if (!v) return;
    el('v3d-add').innerHTML = (v.stock <= 0 ? (L.out_of_stock || 'Out of stock') :
      (L.add_n || 'Add :n to trolley \u00b7 :m').replace(':n', state.qty).replace(':m', money(v.price * state.qty)));
  }

  function setQty(q) {
    var v = state.selectedVariant;
    var max = v && v.maxQty ? v.maxQty : 10;
    state.qty = Math.max(1, Math.min(max, Number(q) || 1));
    var qEl = el('v3d-sheet-qty');
    if (qEl) qEl.textContent = String(state.qty);
    updateAddLabel();
  }

  function closeSheet() {
    show(el('v3d-sheet'), false);
    state.selectedVariant = null;
  }

  /* ---------------------------- cart actions --------------------------- */
  function addSelected() {
    if (!state.selectedVariant) return;
    addToCart(state.selectedVariant.variantId, state.qty, el('v3d-add'));
  }

  function cartPost(action, vid, qty, btn) {
    if (state.busy) return Promise.resolve(false);
    state.busy = true;
    if (btn) btn.disabled = true;
    var body = new URLSearchParams();
    body.set('variant_id', String(vid));
    if (qty !== null) body.set('qty', String(qty));
    return fetch(BASE + 'cart/' + action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-CSRF-Token': CSRF,
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json'
      },
      body: body.toString()
    })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (res) {
        if (res && res.ok) {
          return syncFromServer().then(function () {
            var badge = el('v3d-cart-count');
            badge.classList.remove('v3d-pop');
            void badge.offsetWidth;
            badge.classList.add('v3d-pop');
            return true;
          });
        }
        toast((res && res.message) || (L.error || 'Could not update the cart.'), true);
        return false;
      })
      .catch(function () { toast(L.error || 'Could not update the cart.', true); return false; })
      .then(function (okRes) { state.busy = false; if (btn) btn.disabled = false; return okRes; });
  }

  function addToCart(vid, qty, btn) {
    var v = state.byVariant[vid];
    if (!v || v.stock <= 0) return;
    cartPost('add', vid, qty, btn).then(function (ok) {
      if (!ok) return;
      toast(L.added || 'Added to trolley');
      if (state.handle) state.handle.flyToTrolley(vid); /* visual ONLY after server ok */
      if (!el('v3d-trolley').hidden) renderTrolley();
    });
  }

  function changeQty(vid, qty) {
    var btn = null;
    cartPost(qty <= 0 ? 'remove' : 'update', vid, Math.max(0, qty), btn).then(function (ok) {
      if (ok && !el('v3d-trolley').hidden) renderTrolley();
    });
  }

  /* --------------------------- trolley sheet --------------------------- */
  function openTrolley() {
    renderTrolley();
    show(el('v3d-trolley'), true);
  }

  function renderTrolley() {
    var wrap = el('v3d-trolley-body');
    var items = state.cartItems;
    var total = 0;
    if (!items.length) {
      wrap.innerHTML = '<div class="v3d-trolley-empty">' + esc(L.trolley_empty || 'Your trolley is empty. Walk up to a shelf and tap any product to drop it in.') + '</div>';
    } else {
      wrap.innerHTML = items.map(function (it) {
        total += (Number(it.price) || 0) * (Number(it.qty) || 0);
        var img = it.imageUrl || '';
        return '<div class="v3d-trow">' +
          '<img src="' + esc(img) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
          '<div class="v3d-tinfo"><strong>' + esc(it.name) + '</strong><span>' + esc(it.packSize) + ' \u00b7 ' + money(it.price) + '</span></div>' +
          '<div class="v3d-tqty"><button type="button" data-a="dec" data-vid="' + it.variantId + '" aria-label="\u2212">&minus;</button>' +
          '<span>' + Number(it.qty) + '</span>' +
          '<button type="button" data-a="inc" data-vid="' + it.variantId + '" aria-label="+">+</button></div>' +
          '<button type="button" class="v3d-tdel" data-a="del" data-vid="' + it.variantId + '" aria-label="' + esc(L.remove || 'Remove') + '">&times;</button>' +
          '</div>';
      }).join('');
      Array.prototype.forEach.call(wrap.querySelectorAll('button[data-vid]'), function (b) {
        b.addEventListener('click', function () {
          var vid = Number(b.getAttribute('data-vid'));
          var a = b.getAttribute('data-a');
          var it = state.cartItems.filter(function (x) { return x.variantId === vid; })[0];
          if (!it) return;
          if (a === 'inc') changeQty(vid, Number(it.qty) + 1);
          else if (a === 'dec') changeQty(vid, Number(it.qty) - 1);
          else changeQty(vid, 0);
        });
      });
    }
    el('v3d-trolley-total').textContent = money(total);
    el('v3d-trolley-count').textContent = String(state.cartCount);
    bindTrolleyAim();
  }

  function bindTrolleyAim() { if (state.handle && state.cartItems.length) { /* basket minis already synced by setCart */ } }

  /* ----------------------------- list view ----------------------------- */
  function openList() {
    var wrap = el('v3d-list-body');
    var html = '';
    state.categories.forEach(function (c) {
      var items = Object.keys(state.byVariant).map(function (k) { return state.byVariant[k]; })
        .filter(function (p) { return p.categoryId === c.id; });
      if (!items.length) return;
      html += '<h3 class="v3d-list-cat">' + esc(c.name) + '</h3>';
      items.forEach(function (p) {
        html += '<div class="v3d-list-row">' +
          '<img src="' + esc(p.imageUrl) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
          '<div class="v3d-list-info"><strong>' + esc(p.name) + '</strong>' +
          '<span>' + esc(p.packSize) + ' \u00b7 ' + money(p.price) + '</span></div>' +
          '<button type="button" class="v3d-btn v3d-btn-add" data-vid="' + p.variantId + '"' + (p.stock <= 0 ? ' disabled' : '') + '>' +
          (p.stock <= 0 ? (L.na || 'N/A') : (L.add || 'Add')) + '</button></div>';
      });
    });
    wrap.innerHTML = html || '<p class="v3d-muted">' + esc(L.empty || 'No products are in stock right now.') + '</p>';
    Array.prototype.forEach.call(wrap.querySelectorAll('button[data-vid]'), function (b) {
      b.addEventListener('click', function () { addToCart(Number(b.getAttribute('data-vid')), 1, b); });
    });
    show(el('v3d-list'), true);
  }

  /* ------------------------------ joystick ----------------------------- */
  function initJoystick() {
    var pad = el('v3d-joy');
    var knob = el('v3d-joy-knob');
    if (!pad || !knob || !TOUCH) return;
    var active = false, cx = 0, cy = 0;
    var R = 42;
    function vec(e) {
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      if (state.handle) state.handle.setJoystick(dx / R, -dy / R); /* up = forward */
    }
    pad.addEventListener('pointerdown', function (e) {
      active = true;
      var r = pad.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      try { pad.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      vec(e); e.preventDefault();
    });
    pad.addEventListener('pointermove', function (e) { if (active) vec(e); });
    function end(e) {
      if (!active) return;
      active = false;
      knob.style.transform = 'translate(0,0)';
      if (state.handle) state.handle.setJoystick(0, 0);
    }
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);
  }

  /* ------------------------------ tutorial ----------------------------- */
  var TUT = [
    {
      icon: '\uD83D\uDC41\uFE0F', title: function () { return TOUCH ? (L.tut1_t_t || 'Joystick to walk, drag to look') : (L.tut1_d_t || 'Click to look, walk with WASD / arrows'); },
      body: function () {
        return TOUCH
          ? (L.tut1_t_b || 'Use the left joystick to walk and drag anywhere to look around. Tap the floor to walk there, and tap a product on the shelf to inspect it.')
          : (L.tut1_d_b || 'Click once to capture the mouse and look around (Esc releases it). Walk with WASD or arrow keys \u2014 left/right arrows turn, hold Shift to hurry, and press E or click a product to inspect it.');
      }
    },
    {
      icon: '\uD83D\uDED2', title: function () { return L.tut2_t || 'Your trolley walks with you'; },
      body: function () { return L.tut2_b || 'A real shopping trolley stays in front of you and fills up as you shop. Aim at it and press E (or tap it) any time to review your items.'; }
    },
    {
      icon: '\uD83D\uDC96', title: function () { return L.tut3_t || 'Drop products into your trolley'; },
      body: function () { return L.tut3_b || 'Pick a pack size and quantity, then Add to trolley \u2014 you\u2019ll see it land in the basket. Your trolley IS your Bachat cart: check out as usual when done.'; }
    }
  ];

  function maybeTutorial() {
    var seen = false;
    try { seen = !!window.localStorage.getItem(TUT_KEY); } catch (e) { /* private mode */ }
    if (seen) return;
    state.tutOpen = true;
    state.step = 0;
    renderTutorial();
    show(el('v3d-tut'), true);
  }

  function renderTutorial() {
    var s = TUT[state.step];
    el('v3d-tut-icon').textContent = s.icon;
    el('v3d-tut-title').textContent = s.title();
    el('v3d-tut-body').textContent = s.body();
    el('v3d-tut-dots').innerHTML = TUT.map(function (_, i) {
      return '<span class="' + (i === state.step ? 'on' : '') + '"></span>';
    }).join('');
    el('v3d-tut-next').textContent = state.step === TUT.length - 1 ? (L.tut_done || 'Start shopping') : (L.tut_next || 'Next');
    el('v3d-tut-skip').textContent = state.step === TUT.length - 1 ? (L.tut_skip || 'Skip') : (L.tut_skip || 'Skip');
  }

  function tutorialNext() {
    if (state.step < TUT.length - 1) { state.step++; renderTutorial(); }
    else closeTutorial();
  }

  function closeTutorial() {
    state.tutOpen = false;
    show(el('v3d-tut'), false);
    try { window.localStorage.setItem(TUT_KEY, '1'); } catch (e) { /* ignore */ }
  }

  /* ------------------------------- misc -------------------------------- */
  function loadEngineScript(cb) {
    if (window.BachatV3D) return cb();
    var s = document.createElement('script');
    s.src = engineUrl;
    s.onload = cb;
    s.onerror = function () { fallback(L.engine_fail || 'The 3D engine could not be loaded. Please retry.'); };
    document.head.appendChild(s);
  }

  function bind(id, fn) {
    var n = el(id);
    if (n) n.addEventListener('click', fn);
  }

  function toast(msg, isErr) {
    var t = el('v3d-toast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'v3d-toast show' + (isErr ? ' err' : '');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.className = 'v3d-toast'; }, 2600);
  }

  window.addEventListener('pagehide', disposeEngine);
})();
