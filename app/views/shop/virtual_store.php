<?php
/**
 * Bachat Fresh Mart — 3D virtual supermarket (v4 rebuild).
 * ShopController@virtualStore. Immersive first-person store wired to the REAL
 * PHP backend: same cart, same checkout, same family shared cart as the 2D shop.
 *
 *   assets/js/v3d/three.min.js     → three.js r158 (locally bundled, MIT)
 *   assets/js/v3d/store-engine.js  → procedural supermarket + player + trolley
 *   assets/js/v3d/store-ui.js      → HUD, product sheet, trolley, checkout, family sync
 */
use App\Core\Features;
$features = [
    'v3d_first_person' => Features::enabled('v3d_first_person'),
    'v3d_sound'        => Features::enabled('v3d_sound'),
    'v3d_hq_graphics'  => Features::enabled('v3d_hq_graphics'),
];
?>
<style>
  /* --- Bachat Fresh Mart 3D shell (scoped) --- */
  .v3d-shell { position: fixed; inset: 0; z-index: 1050; background: #f6fbf4; }
  .v3d-host { position: absolute; inset: 0; }
  .v3d-host canvas { display: block; }
  .v3d-loading { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 12px; align-items: center; justify-content: center; background: #f6fbf4; z-index: 20; }
  .v3d-spinner { width: 44px; height: 44px; border-radius: 12px; background: #1E8A44; opacity: .9; animation: v3d-pulse 1.1s ease-in-out infinite; }
  @keyframes v3d-pulse { 0%,100% { transform: scale(1); opacity: .85; } 50% { transform: scale(1.18); opacity: 1; } }
  .v3d-loading p { margin: 0; font-weight: 800; color: #14532d; }
  .v3d-loading small { color: #6b7f72; }
  .v3d-topbar { position: absolute; top: 0; left: 0; right: 0; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; background: linear-gradient(to bottom, rgba(0,0,0,.42), transparent); flex-wrap: wrap; }
  .v3d-chipbtn, .v3d-iconbtn { display: inline-flex; align-items: center; gap: 6px; height: 42px; padding: 0 14px; border: 0; border-radius: 999px; background: rgba(255,255,255,.96); color: #14532d; font-weight: 800; font-size: 14px; box-shadow: 0 6px 18px rgba(0,0,0,.18); cursor: pointer; }
  .v3d-iconbtn { width: 42px; padding: 0; justify-content: center; }
  .v3d-title { text-align: center; color: #fff; min-width: 0; }
  .v3d-title strong { display: block; font-size: 14px; letter-spacing: .08em; text-shadow: 0 1px 4px rgba(0,0,0,.5); }
  .v3d-title span { display: block; font-size: 11px; opacity: .9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .v3d-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  #v3d-family-badge { display: inline-flex; align-items: center; height: 42px; padding: 0 14px; border-radius: 999px; background: #ecfdf3; color: #14532d; font-weight: 800; font-size: 12.5px; border: 1.5px solid #1E8A44; }
  #v3d-family-btn { display: inline-flex; align-items: center; height: 42px; padding: 0 14px; border: 0; border-radius: 999px; background: #ecfdf3; color: #14532d; font-weight: 850; font-size: 12.5px; box-shadow: 0 6px 18px rgba(0,0,0,.18); cursor: pointer; }
  .v3d-cartbtn { position: relative; display: inline-flex; align-items: center; gap: 6px; height: 42px; padding: 0 14px; border: 0; border-radius: 999px; background: #F7C845; color: #14532d; font-weight: 900; font-size: 14px; text-decoration: none; box-shadow: 0 6px 18px rgba(0,0,0,.2); cursor: pointer; }
  .v3d-cartbtn:hover { filter: brightness(1.05); color: #14532d; }
  #v3d-cart-count { background: #1E8A44; color: #fff; border-radius: 999px; min-width: 20px; height: 20px; display: inline-grid; place-items: center; font-size: 11px; padding: 0 5px; }
  #v3d-cart-count.v3d-pop { animation: v3d-pop .3s ease-out; }
  @keyframes v3d-pop { 0% { transform: scale(.6); } 60% { transform: scale(1.25); } 100% { transform: scale(1); } }
  #v3d-cart-total { font-size: 12px; font-weight: 800; }
  .v3d-hint { display: none; }
  /* crosshair + aim */
  #v3d-crosshair { position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; transform: translate(-50%, -50%); z-index: 10; pointer-events: none; }
  #v3d-crosshair::before { content: ""; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 999px; background: rgba(255,255,255,.95); box-shadow: 0 0 0 2px rgba(0,0,0,.35); }
  #v3d-crosshair::after { content: ""; position: absolute; inset: 0; border: 1.5px solid rgba(255,255,255,.55); border-radius: 999px; }
  #v3d-aim { position: absolute; left: 50%; top: 55%; transform: translateX(-50%); z-index: 12; pointer-events: none; max-width: min(78vw, 440px); text-align: center; background: rgba(0,0,0,.55); color: #fff; padding: 7px 14px; border-radius: 14px; backdrop-filter: blur(4px); font-size: 13px; line-height: 1.35; }
  #v3d-aim strong { font-weight: 800; }
  #v3d-aim span { opacity: .85; margin-left: 6px; font-size: 12px; white-space: nowrap; }
  #v3d-act { position: absolute; left: 50%; top: 63%; transform: translateX(-50%); z-index: 13; height: 46px; min-width: 170px; padding: 0 22px; border: 0; border-radius: 999px; background: #1E8A44; color: #fff; font-weight: 900; font-size: 14px; box-shadow: 0 10px 26px rgba(0,0,0,.35); cursor: pointer; }
  #v3d-act:disabled { opacity: .55; }
  @media (hover: hover) and (pointer: fine) { #v3d-act { display: none; } }
  /* joystick */
  #v3d-joy { position: absolute; left: 18px; bottom: 26px; width: 112px; height: 112px; border-radius: 999px; background: rgba(255,255,255,.28); border: 2px solid rgba(255,255,255,.5); z-index: 25; touch-action: none; backdrop-filter: blur(3px); }
  #v3d-joy-knob { position: absolute; left: 50%; top: 50%; width: 48px; height: 48px; margin: -24px 0 0 -24px; border-radius: 999px; background: rgba(255,255,255,.92); box-shadow: 0 4px 14px rgba(0,0,0,.3); pointer-events: none; }
  @media (hover: hover) and (pointer: fine) { #v3d-joy { display: none; } }
  /* search + categories */
  #v3d-search-wrap { position: absolute; top: 64px; left: 12px; z-index: 28; width: min(78vw, 320px); }
  #v3d-search { width: 100%; height: 42px; border: 0; border-radius: 999px; padding: 0 18px; font-size: 13.5px; font-weight: 600; color: #14532d; background: rgba(255,255,255,.96); box-shadow: 0 6px 18px rgba(0,0,0,.18); outline: none; }
  #v3d-search-results { margin-top: 6px; background: #fff; border-radius: 16px; box-shadow: 0 14px 40px rgba(0,0,0,.25); overflow: hidden; max-height: 320px; overflow-y: auto; }
  .v3d-sr { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 12px; border: 0; background: none; cursor: pointer; text-align: left; }
  .v3d-sr:hover { background: #f2faf5; }
  .v3d-sr img { width: 34px; height: 34px; border-radius: 8px; object-fit: cover; background: #f4f6f4; }
  .v3d-sr-name { flex: 1; font-size: 13px; font-weight: 700; color: #1a2b20; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .v3d-sr-price { font-size: 12.5px; font-weight: 800; color: #166534; }
  .v3d-sr-none { padding: 12px; font-size: 12.5px; color: #6b7f72; text-align: center; }
  #v3d-cats { position: absolute; top: 112px; left: 12px; z-index: 28; display: flex; gap: 5px; flex-wrap: nowrap; max-width: 340px; overflow-x: auto; scrollbar-width: none; }
  #v3d-cats::-webkit-scrollbar { display: none; }
  .v3d-cat { flex: 0 0 auto; }
  .v3d-cat { height: 30px; padding: 0 12px; border: 0; border-radius: 999px; background: rgba(255,255,255,.9); color: #14532d; font-size: 11.5px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.15); }
  .v3d-cat:hover { background: #ecfdf3; }
  /* section + minimap */
  #v3d-section-wrap { position: absolute; top: 64px; right: 12px; z-index: 28; text-align: right; }
  #v3d-section-wrap .v3d-sec-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #fff; opacity: .85; text-shadow: 0 1px 3px rgba(0,0,0,.5); margin-bottom: 4px; }
  #v3d-section { display: inline-block; background: rgba(255,255,255,.95); border-radius: 12px; padding: 7px 14px; font-weight: 900; font-size: 13px; color: #14532d; box-shadow: 0 6px 18px rgba(0,0,0,.18); }
  #v3d-minimap-box { margin-top: 6px; background: rgba(255,255,255,.92); border-radius: 12px; padding: 4px; box-shadow: 0 6px 16px rgba(0,0,0,.16); width: 112px; margin-left: auto; }
  #v3d-minimap { display: block; width: 104px; height: 82px; }
  #v3d-minimap-box figcaption { font-size: 9.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #6b7f72; text-align: center; padding-top: 3px; }
  /* settings menu */
  #v3d-settings { position: absolute; top: 64px; right: 12px; z-index: 34; width: min(86vw, 280px); background: #fff; border-radius: 18px; padding: 14px; box-shadow: 0 18px 50px rgba(0,0,0,.3); display: grid; gap: 12px; }
  #v3d-settings label { font-size: 12px; font-weight: 800; color: #14532d; display: block; margin-bottom: 4px; }
  #v3d-settings select, #v3d-settings input[type="range"] { width: 100%; }
  .v3d-set-row { display: flex; gap: 8px; }
  .v3d-set-btn { flex: 1; height: 38px; border: 0; border-radius: 10px; background: #f2f5f2; color: #14532d; font-weight: 800; font-size: 12.5px; cursor: pointer; }
  .v3d-set-btn.on { background: #ecfdf3; color: #166534; }
  /* checkout CTA */
  #v3d-checkout-cta { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); z-index: 26; height: 52px; padding: 0 26px; border: 0; border-radius: 999px; background: #b45309; color: #fff; font-weight: 900; font-size: 15px; box-shadow: 0 12px 30px rgba(0,0,0,.4); cursor: pointer; animation: v3d-cta 1.6s ease-in-out infinite; }
  @keyframes v3d-cta { 0%,100% { transform: translateX(-50%) scale(1); } 50% { transform: translateX(-50%) scale(1.05); } }
  /* guided tour bar */
  #v3d-tour-bar { position: absolute; top: 64px; left: 50%; transform: translateX(-50%); z-index: 30; display: flex; gap: 8px; align-items: center; background: rgba(255,255,255,.96); border-radius: 999px; padding: 6px 8px 6px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.25); font-size: 13px; font-weight: 800; color: #14532d; }
  #v3d-tour-bar button { height: 34px; padding: 0 14px; border: 0; border-radius: 999px; font-weight: 800; font-size: 12px; cursor: pointer; }
  #v3d-tour-next { background: #1E8A44; color: #fff; }
  #v3d-tour-stop { background: #fee2e2; color: #b91c1c; }
  /* trolley meter */
  #v3d-meter-wrap { display: none; }
  #v3d-meter-wrap small { font-size: 10px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #6b7f72; display: block; margin-bottom: 4px; }
  .v3d-meter-track { height: 7px; background: #e2e8e4; border-radius: 999px; overflow: hidden; }
  #v3d-trolley-meter { height: 100%; width: 0%; background: linear-gradient(90deg, #1E8A44, #F7C845); transition: width .3s; }
  /* slow-device banner */
  #v3d-slow { position: absolute; top: 160px; left: 50%; transform: translateX(-50%); z-index: 45; width: min(92vw, 460px); background: #fff; border-radius: 16px; padding: 14px 16px; box-shadow: 0 18px 50px rgba(0,0,0,.28); display: flex; align-items: center; gap: 12px; }
  #v3d-slow p { margin: 0; font-size: 13px; font-weight: 700; color: #7a4a00; flex: 1; }
  #v3d-family-modal { position: absolute; inset: 0; z-index: 42; display: grid; place-items: center; padding: 12px; background: rgba(10,36,22,.46); backdrop-filter: blur(3px); }
  .v3d-family-card { width: min(92vw, 420px); background: #fff; border-radius: 20px; padding: 18px; box-shadow: 0 24px 60px rgba(0,0,0,.32); }
  .v3d-family-head { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px; }
  .v3d-family-head h2 { margin:0; font-size:17px; font-weight:900; color:#14532d; }
  .v3d-family-card label { display:block; font-size:12px; font-weight:800; color:#14532d; margin-bottom:5px; }
  .v3d-family-card input, .v3d-family-card select { width:100%; height:42px; border:1.5px solid #d9e2db; border-radius:11px; padding:0 12px; margin-bottom:10px; }
  .v3d-family-link { display:flex; gap:6px; margin-top:10px; }
  .v3d-family-link input { margin:0; min-width:0; font-size:12px; }
  /* product sheet */
  #v3d-sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 35; display: flex; justify-content: center; padding: 10px; }
  #v3d-sheet .v3d-sheet-card { width: 100%; max-width: 420px; max-height: 84vh; overflow-y: auto; background: #fff; border-radius: 22px; padding: 16px; box-shadow: 0 18px 50px rgba(0,0,0,.3); text-align: center; }
  .v3d-sheet-imgwrap { position: relative; width: 132px; margin: 0 auto 8px; }
  .v3d-sheet-imgwrap img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 16px; background: #f4f6f4; }
  .v3d-off { position: absolute; top: 8px; left: 8px; background: #1E8A44; color: #fff; font-size: 10px; font-weight: 900; padding: 3px 7px; border-radius: 7px; }
  #v3d-sheet h3 { margin: 2px 0 2px; font-size: 17px; font-weight: 900; color: #1a2b20; }
  .v3d-pack { font-size: 12px; color: #7a8a80; margin: 0 0 4px; }
  #v3d-sheet-brand { font-size: 12px; font-weight: 700; color: #1e8a44; margin: 0; }
  #v3d-sheet-desc { font-size: 12px; color: #5c6f66; margin: 4px 0 6px; line-height: 1.5; }
  .v3d-price { font-size: 22px; font-weight: 900; color: #166534; }
  .v3d-mrp { font-size: 13px; color: #9aa89e; text-decoration: line-through; margin-left: 6px; }
  .v3d-stock { font-size: 12px; font-weight: 700; margin: 2px 0 10px; }
  .v3d-stock.ok { color: #1E8A44; }
  .v3d-stock.bad { color: #d64545; }
  .v3d-var-title { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; color: #1E8A44; margin: 10px 0 6px; }
  .v3d-var-row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 12px; }
  .v3d-var { border: 2px solid #d9e2db; background: #fff; color: #14532d; border-radius: 12px; height: 40px; padding: 0 12px; font-size: 12.5px; font-weight: 800; cursor: pointer; }
  .v3d-var.on { border-color: #1E8A44; background: #ecfdf3; }
  .v3d-var.na { opacity: .45; cursor: not-allowed; text-decoration: line-through; }
  .v3d-sheet-actions { display: flex; gap: 10px; justify-content: center; align-items: center; flex-wrap: wrap; }
  .v3d-qty { display: inline-flex; align-items: center; border: 1px solid #d9e2db; border-radius: 12px; overflow: hidden; }
  .v3d-qty button { width: 38px; height: 44px; border: 0; background: #fff; font-size: 18px; font-weight: 800; cursor: pointer; }
  .v3d-qty span { min-width: 30px; font-weight: 800; }
  .v3d-ghost { background: #fff; border: 2px solid #1E8A44; color: #1E8A44; }
  /* trolley sheet */
  #v3d-trolley { position: absolute; inset: 0; z-index: 36; background: rgba(0,0,0,.42); display: flex; align-items: flex-end; justify-content: center; padding: 8px; }
  @media (min-width: 640px) { #v3d-trolley { align-items: center; } }
  .v3d-trolley-card { width: 100%; max-width: 460px; max-height: 80vh; display: flex; flex-direction: column; background: #fff; border-radius: 20px; overflow: hidden; }
  .v3d-trolley-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid #eef2ee; gap: 10px; }
  .v3d-trolley-head h2 { font-size: 15px; font-weight: 900; margin: 0; color: #1a2b20; }
  .v3d-trolley-head .v3d-trolley-n { background: #1E8A44; color: #fff; border-radius: 999px; min-width: 22px; height: 22px; display: inline-grid; place-items: center; font-size: 11.5px; padding: 0 6px; }
  .v3d-trolley-body { overflow-y: auto; padding: 4px 12px; }
  .v3d-trolley-empty { text-align: center; color: #6b7f72; font-size: 13.5px; padding: 26px 18px; }
  .v3d-trow { display: flex; align-items: center; gap: 10px; padding: 9px 4px; border-bottom: 1px solid #f1f5f1; }
  .v3d-trow:last-child { border-bottom: 0; }
  .v3d-trow img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; background: #f4f6f4; flex: 0 0 auto; }
  .v3d-tinfo { min-width: 0; flex: 1; }
  .v3d-tinfo strong { display: block; font-size: 13.5px; color: #1a2b20; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .v3d-tinfo span { font-size: 11.5px; color: #7a8a80; }
  .v3d-tqty { display: inline-flex; align-items: center; border: 1px solid #d9e2db; border-radius: 10px; overflow: hidden; flex: 0 0 auto; }
  .v3d-tqty button { width: 30px; height: 34px; border: 0; background: #fff; font-weight: 800; font-size: 15px; cursor: pointer; }
  .v3d-tqty span { min-width: 24px; text-align: center; font-weight: 800; font-size: 13px; }
  .v3d-tdel { border: 0; background: none; color: #d64545; font-size: 18px; cursor: pointer; padding: 4px 6px; flex: 0 0 auto; }
  .v3d-trolley-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; border-top: 1px solid #eef2ee; background: #fbfdfb; }
  .v3d-trolley-foot .v3d-total strong { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #7a8a80; }
  .v3d-trolley-foot .v3d-total span { font-size: 18px; font-weight: 900; color: #166534; }
  /* list view */
  #v3d-list { position: absolute; inset: 0; z-index: 38; background: rgba(0,0,0,.42); display: flex; align-items: flex-end; justify-content: center; padding: 8px; }
  @media (min-width: 640px) { #v3d-list { align-items: center; } }
  .v3d-list-card { width: 100%; max-width: 480px; max-height: 80vh; display: flex; flex-direction: column; background: #fff; border-radius: 20px; overflow: hidden; }
  .v3d-list-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid #eef2ee; }
  .v3d-list-head h2 { font-size: 15px; font-weight: 900; margin: 0; color: #1a2b20; }
  .v3d-list-body { overflow-y: auto; padding: 6px 10px 14px; max-height: 70vh; }
  .v3d-list-cat { font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; color: #1E8A44; margin: 12px 6px 4px; }
  .v3d-list-row { display: flex; align-items: center; gap: 12px; padding: 8px 6px; border-radius: 12px; cursor: pointer; }
  .v3d-list-row:hover { background: #f6faf7; }
  .v3d-list-row img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; background: #f4f6f4; flex: 0 0 auto; }
  .v3d-list-info { min-width: 0; flex: 1; }
  .v3d-list-info strong { display: block; font-size: 13.5px; color: #1a2b20; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .v3d-list-info span { font-size: 11.5px; color: #7a8a80; }
  .v3d-price-s { font-size: 13px; font-weight: 800; color: #166534; }
  .v3d-btn-add { height: 36px; padding: 0 16px; border-radius: 10px; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; flex: 0 0 auto; }
  /* checkout modal */
  #v3d-checkout { position: absolute; inset: 0; z-index: 40; background: rgba(0,0,0,.5); display: flex; align-items: flex-end; justify-content: center; padding: 8px; }
  @media (min-width: 640px) { #v3d-checkout { align-items: center; } }
  .v3d-co-card { width: 100%; max-width: 500px; max-height: 86vh; overflow-y: auto; background: #fff; border-radius: 22px; padding: 18px; box-shadow: 0 24px 60px rgba(0,0,0,.35); }
  .v3d-co-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
  .v3d-co-head h2 { font-size: 17px; font-weight: 900; color: #14532d; margin: 0; }
  .v3d-co-head small { color: #b45309; font-weight: 800; }
  #v3d-co-items { max-height: 180px; overflow-y: auto; border: 1px solid #eef2ee; border-radius: 14px; padding: 6px; margin: 10px 0; }
  .v3d-co-row { display: flex; align-items: center; gap: 10px; padding: 6px 4px; border-bottom: 1px solid #f4f6f4; font-size: 13px; }
  .v3d-co-row:last-child { border-bottom: 0; }
  .v3d-co-row.oos { opacity: .55; }
  .v3d-co-row img { width: 38px; height: 38px; border-radius: 9px; object-fit: cover; background: #f4f6f4; }
  .v3d-co-info { flex: 1; min-width: 0; }
  .v3d-co-info strong { display: block; font-size: 13px; color: #1a2b20; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .v3d-co-info span { font-size: 11.5px; color: #7a8a80; }
  .v3d-co-sums { display: grid; gap: 6px; font-size: 13.5px; margin-bottom: 10px; }
  .v3d-co-sums .row { display: flex; justify-content: space-between; color: #4a5c50; }
  .v3d-co-sums .row.total { font-weight: 900; font-size: 16px; color: #166534; border-top: 1px dashed #d9e2db; padding-top: 8px; }
  .v3d-co-coupon { display: flex; gap: 6px; margin-bottom: 10px; }
  .v3d-co-coupon input { flex: 1; height: 40px; border: 1.5px solid #d9e2db; border-radius: 10px; padding: 0 12px; font-weight: 700; text-transform: uppercase; }
  .v3d-co-coupon button { height: 40px; padding: 0 14px; border: 0; border-radius: 10px; background: #14532d; color: #fff; font-weight: 800; cursor: pointer; }
  .v3d-co-coupon button.remove { background: #fee2e2; color: #b91c1c; }
  #v3d-co-coupon-msg { font-size: 12px; font-weight: 700; color: #166534; min-height: 14px; margin: -6px 0 8px; }
  .v3d-co-contact { display: grid; gap: 8px; margin-bottom: 10px; }
  .v3d-co-contact input { height: 42px; border: 1.5px solid #d9e2db; border-radius: 10px; padding: 0 12px; font-size: 14px; }
  #v3d-co-note { font-size: 12px; font-weight: 700; color: #1e8a44; margin-bottom: 8px; }
  #v3d-co-error { font-size: 12.5px; font-weight: 700; color: #b91c1c; margin-bottom: 8px; }
  .v3d-co-actions { display: flex; gap: 10px; }
  .v3d-co-actions .v3d-btn { flex: 1; }
  #v3d-co-done { text-align: center; padding: 18px 6px; }
  #v3d-co-done .big { font-size: 44px; line-height: 1; }
  #v3d-co-done h3 { margin: 10px 0 4px; font-size: 18px; font-weight: 900; color: #14532d; }
  #v3d-co-done p { color: #5c6f66; font-size: 13.5px; margin: 0 0 16px; }
  /* tutorial */
  #v3d-tut { position: absolute; inset: 0; z-index: 40; display: grid; place-items: center; padding: 16px; background: rgba(6,42,22,.55); backdrop-filter: blur(2px); }
  .v3d-tut-card { width: 100%; max-width: 400px; background: #fff; border-radius: 22px; padding: 22px 20px 18px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,.35); }
  .v3d-tut-icon { font-size: 40px; line-height: 1; margin-bottom: 10px; }
  .v3d-tut-card h2 { margin: 0 0 8px; font-size: 17px; font-weight: 900; color: #14532d; }
  .v3d-tut-card p { margin: 0 0 14px; font-size: 13.5px; color: #4a5c50; line-height: 1.55; }
  .v3d-tut-dots { display: flex; gap: 6px; justify-content: center; margin-bottom: 16px; }
  .v3d-tut-dots span { width: 8px; height: 8px; border-radius: 999px; background: #d9e2db; }
  .v3d-tut-dots span.on { background: #1E8A44; width: 20px; }
  .v3d-tut-actions { display: flex; gap: 10px; justify-content: center; }
  /* toast */
  .v3d-toast { position: absolute; top: 64px; left: 50%; transform: translateX(-50%) translateY(-8px); z-index: 50; background: #ecfdf3; color: #14532d; border: 1px solid #b7e4c7; font-weight: 700; font-size: 13px; padding: 9px 18px; border-radius: 999px; opacity: 0; pointer-events: none; transition: all .25s; max-width: 88vw; text-align: center; }
  .v3d-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  .v3d-toast.err { background: #fef2f2; color: #b91c1c; border-color: #fecaca; }
  /* fatal card */
  .v3d-center { position: absolute; inset: 0; display: grid; place-items: center; padding: 16px; z-index: 40; }
  .v3d-card { background: #fff; border-radius: 20px; padding: 28px; max-width: 380px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,.25); }
  .v3d-card h2 { font-size: 18px; font-weight: 900; color: #14532d; margin: 0 0 8px; }
  .v3d-muted { color: #6b7f72; font-size: 14px; }
  .v3d-btn { display: inline-flex; align-items: center; justify-content: center; height: 44px; padding: 0 20px; border-radius: 12px; font-weight: 800; font-size: 14px; border: 0; cursor: pointer; text-decoration: none; }
  .v3d-btn-primary { background: #1E8A44; color: #fff; }
  .v3d-btn-primary:hover { background: #186f36; color: #fff; }
  .v3d-btn[disabled] { opacity: .45; cursor: not-allowed; }
  @media (prefers-reduced-motion: reduce) { .v3d-spinner, #v3d-cart-count.v3d-pop, #v3d-checkout-cta { animation: none; } .v3d-hint, .v3d-toast { transition: none; } }
  /* narrow screens: compact topbar, push side panels below the wrapped rows */
  body:has(.v3d-shell) > header,
  body:has(.v3d-shell) > .b-footer,
  body:has(.v3d-shell) > .b-bottomnav,
  body:has(.v3d-shell) #mobileNav { display: none !important; }
  body:has(.v3d-shell) { overflow: hidden; }
  @media (max-width: 560px) {
    .v3d-shell { font-family: Inter, "Noto Sans Devanagari", system-ui, -apple-system, sans-serif; -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; }
    .v3d-topbar { flex-wrap: nowrap; padding: 7px 8px; }
    .v3d-chipbtn, .v3d-iconbtn, .v3d-cartbtn { border-radius: 12px; box-shadow: 0 3px 10px rgba(0,0,0,.14); }
    .v3d-title { display: none; }
    .v3d-actions { gap: 4px; margin-left: auto; }
    #v3d-overview, #v3d-list { display: none; }
    #v3d-family-badge { display: none !important; }
    #v3d-tour-btn { display: none; }
    #v3d-family-btn { width: 38px; padding: 0; justify-content: center; font-size: 0; }
    #v3d-family-btn::before { content: "👥"; font-size: 16px; }
    .v3d-chipbtn, .v3d-iconbtn, .v3d-cartbtn { height: 38px; font-size: 12.5px; padding: 0 11px; }
    .v3d-iconbtn { width: 38px; }
    #v3d-cart-total, #v3d-section-wrap-inner { display: none !important; }
    #v3d-title, .v3d-title strong { font-size: 12px; }
    .v3d-title span { max-width: 30vw; }
    #v3d-section-wrap { top: auto; right: 8px; bottom: 8px; }
    #v3d-section-wrap #v3d-minimap-box { width: 82px; padding: 3px; border-radius: 9px; }
    #v3d-section-wrap #v3d-minimap { width: 76px; height: 60px; }
    #v3d-section-wrap figcaption { display: none; }
    #v3d-search-wrap { top: 58px; left: 8px; width: min(62vw, 238px); }
    #v3d-search { height: 38px; border-radius: 11px; font-size: 12.5px; box-shadow: 0 3px 10px rgba(0,0,0,.13); }
    #v3d-cats { top: 102px; left: 8px; right: 8px; max-width: calc(100% - 16px); flex-wrap: nowrap; overflow-x: auto; padding: 0; scrollbar-width: none; }
    #v3d-cats::-webkit-scrollbar { display: none; }
    #v3d-cats .v3d-cat { flex: 0 0 auto; }
    #v3d-cats .v3d-cat:nth-child(n+4) { display: none; }
    #v3d-tour-bar { top: 210px; left: 8px; transform: none; max-width: calc(100% - 16px); font-size: 11px; }
    #v3d-tour-bar button { height: 32px; padding: 0 10px; }
    #v3d-settings { top: 118px; }
    #v3d-tour-bar { top: 118px; }
    .v3d-hint { bottom: 150px; font-size: 11px; }
    #v3d-checkout-cta { bottom: 150px; }
    #v3d-meter-wrap { bottom: 12px; right: 8px; width: 82px; padding: 6px 8px; }
  }
</style>

<div id="v3d-shell" class="v3d-shell">
  <div id="v3d-canvas-host" class="v3d-host" role="application" aria-label="<?= e(t('v3d.aria')) ?>"></div>

  <div id="v3d-loading" class="v3d-loading">
    <div class="v3d-spinner" aria-hidden="true"></div>
    <p><?= e(t('v3d.loading')) ?></p>
    <small><?= e(t('v3d.loading_sub')) ?></small>
    <small id="v3d-progress" aria-hidden="true"></small>
  </div>

  <div class="v3d-topbar">
    <button type="button" id="v3d-exit" class="v3d-chipbtn">&larr; <?= e(t('v3d.exit')) ?></button>
    <div class="v3d-title">
      <strong>BACHAT FRESH MART</strong>
      <span id="v3d-society"><?= e(!empty($society['name']) ? $society['name'] : '') ?></span>
    </div>
    <div class="v3d-actions">
      <span id="v3d-family-badge" hidden></span>
      <button type="button" id="v3d-family-btn" title="Invite partner or family member">Partner / Family</button>
      <button type="button" id="v3d-settings-btn" class="v3d-iconbtn" title="<?= e(t('v3d.settings')) ?>" aria-label="<?= e(t('v3d.settings')) ?>">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      </button>
      <button type="button" id="v3d-overview" class="v3d-iconbtn" title="<?= e(t('v3d.overview')) ?>" aria-label="<?= e(t('v3d.overview')) ?>">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
      </button>
      <button type="button" id="v3d-tour-btn" class="v3d-chipbtn" title="<?= e(t('v3d.guided_tour')) ?>"><?= e(t('v3d.guided_tour')) ?></button>
      <button type="button" id="v3d-list" class="v3d-iconbtn" title="<?= e(t('v3d.list_view')) ?>" aria-label="<?= e(t('v3d.list_view')) ?>">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
      </button>
      <button type="button" id="v3d-cart" class="v3d-cartbtn" aria-label="<?= e(t('v3d.trolley_title')) ?>">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <span id="v3d-cart-count">0</span>
        <span id="v3d-cart-total">₹0</span>
      </button>
    </div>
  </div>

  <div id="v3d-search-wrap">
    <input id="v3d-search" type="search" placeholder="<?= e(t('v3d.search_placeholder')) ?>" autocomplete="off" aria-label="<?= e(t('v3d.search_placeholder')) ?>">
    <div id="v3d-search-results" hidden></div>
  </div>
  <div id="v3d-cats" aria-label="Sections"></div>

  <div id="v3d-section-wrap">
    <div id="v3d-section-wrap-inner" hidden>
      <div class="v3d-sec-label"><?= e(t('v3d.current_section')) ?></div>
      <span id="v3d-section"></span>
    </div>
    <figure id="v3d-minimap-box">
      <canvas id="v3d-minimap" width="148" height="122" aria-label="<?= e(t('v3d.minimap')) ?>"></canvas>
      <figcaption><?= e(t('v3d.minimap')) ?></figcaption>
    </figure>
  </div>

  <div id="v3d-settings" hidden>
    <div>
      <label for="v3d-quality"><?= e(t('v3d.quality')) ?></label>
      <select id="v3d-quality">
        <option value="low">Low (budget phones)</option>
        <option value="medium">Medium (phones / laptops)</option>
        <option value="high">High (desktops)</option>
      </select>
    </div>
    <div>
      <label for="v3d-sensitivity"><?= e(t('v3d.sensitivity')) ?></label>
      <input type="range" id="v3d-sensitivity" min="0.4" max="2.5" step="0.1" value="1">
    </div>
    <div>
      <label for="v3d-sound-toggle"><?= e(t('v3d.sound')) ?></label>
      <input type="checkbox" id="v3d-sound-toggle" checked>
    </div>
    <div class="v3d-set-row">
      <button type="button" id="v3d-fullscreen" class="v3d-set-btn"><?= e(t('v3d.fullscreen')) ?></button>
      <button type="button" id="v3d-mobile-toggle" class="v3d-set-btn"><?= e(t('v3d.mobile_controls')) ?></button>
    </div>
  </div>

  <div id="v3d-tour-bar" hidden>
    <span id="v3d-tour-label"><?= e(t('v3d.guided_tour')) ?></span>
    <button type="button" id="v3d-tour-next"><?= e(t('v3d.tour_next')) ?></button>
    <button type="button" id="v3d-tour-stop"><?= e(t('v3d.tour_stop')) ?></button>
  </div>

  <div id="v3d-crosshair" aria-hidden="true"></div>
  <div id="v3d-aim" hidden aria-live="polite"></div>
  <button type="button" id="v3d-act" hidden></button>
  <button type="button" id="v3d-checkout-cta" hidden>🛒 <?= e(t('v3d.checkout_title')) ?></button>

  <p class="v3d-hint" id="v3d-hint"><?= e(t('v3d.hint')) ?></p>

  <div id="v3d-joy" aria-hidden="true"><div id="v3d-joy-knob"></div></div>

  <div id="v3d-meter-wrap">
    <small><?= e(t('v3d.trolley_meter')) ?></small>
    <div class="v3d-meter-track"><div id="v3d-trolley-meter"></div></div>
  </div>

  <div id="v3d-slow" hidden>
    <p><?= e(t('v3d.slow_title')) ?></p>
    <button type="button" id="v3d-slow-go" class="v3d-btn v3d-ghost" style="height:40px;"><?= e(t('v3d.slow_go')) ?></button>
  </div>

  <div id="v3d-family-modal" hidden>
    <div class="v3d-family-card" role="dialog" aria-modal="true" aria-label="Invite family or partner">
      <div class="v3d-family-head">
        <h2>Partner / Family Shopping</h2>
        <button type="button" id="v3d-family-close" class="v3d-iconbtn" style="box-shadow:none;background:#f2f5f2;" aria-label="Close">&times;</button>
      </div>
      <div id="v3d-family-create">
        <label for="v3d-family-name">Shared shopping group name</label>
        <input id="v3d-family-name" maxlength="80" placeholder="e.g. My Family">
        <button type="button" id="v3d-family-create-btn" class="v3d-btn v3d-btn-primary" style="width:100%;">Create group</button>
      </div>
      <div id="v3d-family-invite" hidden>
        <label for="v3d-family-role">Invite one person as</label>
        <select id="v3d-family-role">
          <option value="shopping">Can shop and add items</option>
          <option value="viewer">View shared cart only</option>
        </select>
        <button type="button" id="v3d-family-link-btn" class="v3d-btn v3d-btn-primary" style="width:100%;">Generate one-person invite link</button>
        <div id="v3d-family-link-box" class="v3d-family-link" hidden>
          <input id="v3d-family-link" readonly aria-label="Invite link">
          <button type="button" id="v3d-family-copy" class="v3d-btn v3d-ghost">Copy</button>
          <button type="button" id="v3d-family-share" class="v3d-btn v3d-btn-primary">Share</button>
        </div>
      </div>
      <p id="v3d-family-error" class="small text-danger mt-2 mb-0" hidden></p>
    </div>
  </div>

  <div id="v3d-sheet" hidden>
    <div class="v3d-sheet-card" role="dialog" aria-label="<?= e(t('v3d.product')) ?>">
      <div class="v3d-sheet-imgwrap">
        <span id="v3d-sheet-off" class="v3d-off" hidden></span>
        <img id="v3d-sheet-img" src="" alt="" data-fallback="<?= e(asset('img/logo.svg')) ?>">
      </div>
      <h3 id="v3d-sheet-name"></h3>
      <p id="v3d-sheet-brand"></p>
      <p id="v3d-sheet-desc"></p>
      <p class="v3d-pack" id="v3d-sheet-pack"></p>
      <div><span class="v3d-price" id="v3d-sheet-price"></span><span class="v3d-mrp" id="v3d-sheet-mrp"></span></div>
      <p class="v3d-stock ok" id="v3d-sheet-stock"></p>
      <div id="v3d-sheet-variants"></div>
      <div class="v3d-sheet-actions">
        <span class="v3d-qty">
          <button type="button" id="v3d-qty-minus" aria-label="&minus;">&minus;</button>
          <span id="v3d-sheet-qty">1</span>
          <button type="button" id="v3d-qty-plus" aria-label="+">+</button>
        </span>
        <button type="button" id="v3d-add" class="v3d-btn v3d-btn-primary"><?= e(t('v3d.add')) ?></button>
        <button type="button" id="v3d-sheet-cart" class="v3d-btn v3d-ghost"><?= e(t('v3d.go_cart')) ?></button>
        <button type="button" id="v3d-close-sheet" class="v3d-iconbtn" style="box-shadow:none;background:#f2f5f2;" aria-label="<?= e(t('common.close')) ?>">&times;</button>
      </div>
    </div>
  </div>

  <div id="v3d-trolley" hidden>
    <div class="v3d-trolley-card" role="dialog" aria-label="<?= e(t('v3d.trolley_title')) ?>">
      <div class="v3d-trolley-head">
        <h2><?= e(t('v3d.trolley_title')) ?> <span id="v3d-trolley-count" class="v3d-trolley-n">0</span></h2>
        <button type="button" id="v3d-close-trolley" class="v3d-iconbtn" style="box-shadow:none;background:#f2f5f2;" aria-label="<?= e(t('common.close')) ?>">&times;</button>
      </div>
      <div id="v3d-trolley-body" class="v3d-trolley-body"></div>
      <div class="v3d-trolley-foot">
        <div class="v3d-total"><strong><?= e(t('v3d.trolley_total')) ?></strong><span id="v3d-trolley-total">&rupee;0</span></div>
        <button type="button" id="v3d-trolley-go" class="v3d-btn v3d-btn-primary"><?= e(t('v3d.trolley_checkout')) ?></button>
      </div>
    </div>
  </div>

  <div id="v3d-list" hidden>
    <div class="v3d-list-card" role="dialog" aria-label="<?= e(t('v3d.list_view')) ?>">
      <div class="v3d-list-head">
        <h2><?= e(t('v3d.all_products')) ?></h2>
        <button type="button" id="v3d-list-close" class="v3d-iconbtn" style="box-shadow:none;background:#f2f5f2;" aria-label="<?= e(t('common.close')) ?>">&times;</button>
      </div>
      <div id="v3d-list-body" class="v3d-list-body"></div>
    </div>
  </div>

  <div id="v3d-checkout" hidden>
    <div class="v3d-co-card" role="dialog" aria-label="<?= e(t('v3d.checkout_title')) ?>">
      <div id="v3d-co-form">
        <div class="v3d-co-head">
          <h2><?= e(t('v3d.checkout_title')) ?></h2>
          <small>COD · <?= e(t('shop.pickup')) ?></small>
          <button type="button" id="v3d-co-close" class="v3d-iconbtn" style="box-shadow:none;background:#f2f5f2;" aria-label="<?= e(t('common.close')) ?>">&times;</button>
        </div>
        <div id="v3d-co-items"></div>
        <div class="v3d-co-sums">
          <div class="row"><span><?= e(t('v3d.co_subtotal')) ?></span><span id="v3d-co-subtotal">₹0</span></div>
          <div class="row" id="v3d-co-discount-row" hidden><span><?= e(t('v3d.co_discount')) ?></span><span id="v3d-co-discount"></span></div>
          <div class="row" id="v3d-co-delivery-row" hidden><span><?= e(t('checkout.delivery_fee')) ?></span><span id="v3d-co-delivery">₹0</span></div>
          <div class="row total"><span><?= e(t('v3d.co_total')) ?></span><span id="v3d-co-total">₹0</span></div>
        </div>
        <div class="v3d-co-coupon">
          <input id="v3d-co-coupon-code" placeholder="<?= e(t('v3d.co_coupon')) ?>" maxlength="30">
          <button type="button" id="v3d-co-coupon-apply"><?= e(t('v3d.coupon_apply')) ?></button>
          <button type="button" id="v3d-co-coupon-remove" class="remove" hidden><?= e(t('v3d.coupon_remove')) ?></button>
        </div>
        <div id="v3d-co-coupon-msg"></div>
        <div class="v3d-co-contact">
          <input id="v3d-co-contact-name" placeholder="<?= e(t('checkout.contact_name')) ?>" maxlength="120">
          <input id="v3d-co-contact-phone" placeholder="<?= e(t('checkout.contact_phone')) ?>" maxlength="20" inputmode="tel">
        </div>
        <div id="v3d-co-note"></div>
        <div id="v3d-co-error"></div>
        <div class="v3d-co-actions">
          <button type="button" id="v3d-co-2d" class="v3d-btn v3d-ghost"><?= e(t('v3d.continue_2d')) ?></button>
          <button type="button" id="v3d-co-confirm" class="v3d-btn v3d-btn-primary"><?= e(t('v3d.confirm_order')) ?></button>
        </div>
      </div>
      <div id="v3d-co-done" hidden>
        <div class="big">✅</div>
        <h3><?= e(t('v3d.order_done_title')) ?></h3>
        <p><?= e(t('v3d.order_done_sub')) ?></p>
        <button type="button" id="v3d-co-done-link" class="v3d-btn v3d-btn-primary"><?= e(t('v3d.order_done_link')) ?></button>
      </div>
    </div>
  </div>

  <div id="v3d-tut" hidden>
    <div class="v3d-tut-card" role="dialog" aria-label="<?= e(t('v3d.tut_aria')) ?>">
      <div class="v3d-tut-icon" id="v3d-tut-icon" aria-hidden="true"></div>
      <h2 id="v3d-tut-title"></h2>
      <p id="v3d-tut-body"></p>
      <div class="v3d-tut-dots" id="v3d-tut-dots" aria-hidden="true"></div>
      <div class="v3d-tut-actions">
        <button type="button" id="v3d-tut-skip" class="v3d-btn v3d-ghost"></button>
        <button type="button" id="v3d-tut-next" class="v3d-btn v3d-btn-primary"></button>
      </div>
    </div>
  </div>

  <div id="v3d-toast" class="v3d-toast" role="status" aria-live="polite"></div>

  <div id="v3d-fatal" class="v3d-center" hidden>
    <div class="v3d-card">
      <h2><?= e(t('v3d.title')) ?></h2>
      <p class="v3d-muted" id="v3d-fatal-msg"></p>
      <a class="v3d-btn v3d-btn-primary" href="<?= e(url('/shop')) ?>"><?= e(t('v3d.quick_shop')) ?></a>
    </div>
  </div>

  <noscript>
    <div class="v3d-center"><div class="v3d-card">
      <h2><?= e(t('v3d.title')) ?></h2>
      <p class="v3d-muted"><?= e(t('v3d.no_js')) ?></p>
      <a class="v3d-btn v3d-btn-primary" href="<?= e(url('/shop')) ?>"><?= e(t('v3d.quick_shop')) ?></a>
    </div></div>
  </noscript>
</div>

<script>
  window.V3D_LANG = <?= json_encode([
      'title'          => t('v3d.title'),
      'quick_shop'     => t('v3d.quick_shop'),
      'add'            => t('v3d.add'),
      'added'          => t('v3d.added'),
      'error'          => t('v3d.error'),
      'go_cart'        => t('v3d.go_cart'),
      'in_stock'       => t('v3d.in_stock'),
      'few_left'       => t('v3d.few_left'),
      'out_of_stock'   => t('v3d.out_of_stock'),
      'na'             => t('v3d.na'),
      'empty'          => t('v3d.empty'),
      'webgl'          => t('v3d.webgl'),
      'load_fail'      => t('v3d.load_fail'),
      'fatal'          => t('v3d.fatal'),
      'engine_fail'    => t('v3d.engine_fail'),
      'feature_off'    => t('v3d.feature_off'),
      'hint_touch'     => t('v3d.hint_touch'),
      'hint_desktop'   => t('v3d.hint_desktop'),
      'hint_guided'    => t('v3d.hint_guided'),
      'tap_view'       => t('v3d.tap_view'),
      'tap_walk'       => t('v3d.tap_walk'),
      'view_product'   => t('v3d.view_product'),
      'my_trolley'     => t('v3d.my_trolley'),
      'other_packs'    => t('v3d.other_packs'),
      'add_n'          => t('v3d.add_n'),
      'trolley_empty'  => t('v3d.trolley_empty'),
      'trolley_full'   => t('v3d.trolley_full'),
      'remove'         => t('v3d.remove'),
      'welcome_sub'    => t('v3d.welcome_sub'),
      'no_results'     => t('v3d.no_results'),
      'shared_cart'    => t('v3d.shared_cart'),
      'view_only'      => t('v3d.view_only'),
      'family_synced'  => t('v3d.family_synced'),
      'placing'        => t('v3d.placing'),
      'confirm_order'  => t('v3d.confirm_order'),
      'checkout_error' => t('v3d.checkout_error'),
      'family_checkout_blocked' => t('v3d.family_checkout_blocked'),
      'family_checkout_note'    => t('v3d.family_checkout_note'),
      'tut1_t'         => t('v3d.tut1_t'),
      'tut1_b'         => t('v3d.tut1_b'),
      'tut2_t'         => t('v3d.tut2_t'),
      'tut2_b'         => t('v3d.tut2_b'),
      'tut3_t'         => t('v3d.tut3_t'),
      'tut3_b'         => t('v3d.tut3_b'),
      'tut_done'       => t('v3d.tut_done'),
      'tut_next'       => t('v3d.tut_next'),
      'tut_skip'       => t('v3d.tut_skip'),
  ], JSON_UNESCAPED_UNICODE) ?>;
  window.V3D_FALLBACK_IMG = <?= json_encode(asset('img/logo.svg')) ?>;
  window.V3D_FEATURES = <?= json_encode($features) ?>;
</script>
<script src="<?= e(asset('js/v3d/three.min.js')) ?>" defer></script>
<script src="<?= e(asset('js/v3d/store-engine.js')) ?>" defer></script>
<script src="<?= e(asset('js/v3d/store-ui.js')) ?>" defer></script>
