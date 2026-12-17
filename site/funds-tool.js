/* Built from site/funds-tool.html by site/build.py. Do not edit by hand. */
(function(){
var root=document.getElementById('nf-root');if(!root)return;
var st=document.createElement('style');st.textContent=".nf{--o:#ff8e0f;--od:#e67800;--cream:#fffbf7;--cream2:#fff5de;--ink:#1e1e1e;--mut:#6b6259;--line:#efe4d6;--up:#16804a;--down:#c0392b;font-family:Poppins,system-ui,sans-serif;color:var(--ink);max-width:1180px;margin:0 auto;box-sizing:border-box;text-align:left}\n.nf *{box-sizing:border-box}\n.nf button,.nf input,.nf select{font-family:inherit}\n.nf-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}\n.nf-eyebrow{margin:0;color:var(--o);font-weight:600;font-size:13px;letter-spacing:.08em;text-transform:uppercase}\n.nf-checked{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:13px;color:var(--mut)}\n.nf-dot{width:8px;height:8px;border-radius:50%;background:#bbb;flex:none}\n.nf-checked.ok .nf-dot{background:#22a35a;box-shadow:0 0 0 4px rgba(34,163,90,.15)}\n.nf-checked.warn .nf-dot{background:#e0a100}\n.nf-panel{background:var(--cream2);border-radius:24px;padding:22px;display:flex;flex-direction:column;gap:16px}\n.nf-top{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}\n.nf-search{flex:1 1 320px;min-width:0;border:2px solid var(--line);border-radius:999px;padding:12px 18px;font-size:15px;background:#fff;outline:0}\n.nf-search:focus{border-color:var(--o)}\n.nf-label{font-size:13.5px;font-weight:600;display:block;margin-bottom:8px}\n.nf-chips,.nf-seg{display:flex;flex-wrap:wrap;gap:8px}\n.nf-chips button,.nf-seg button{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:500;cursor:pointer}\n.nf-chips button:hover,.nf-seg button:hover{border-color:var(--o)}\n.nf-chips button.on,.nf-seg button.on{background:var(--ink);border-color:var(--ink);color:#fff}\n.nf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n.nf-field{display:block;min-width:0}\n.nf-select{appearance:none;-webkit-appearance:none;width:100%;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231e1e1e' stroke-width='2'/%3E%3C/svg%3E\") no-repeat right 14px center;border:1px solid var(--line);border-radius:999px;padding:10px 36px 10px 16px;font-size:14px;color:var(--ink);cursor:pointer}\n.nf-chart-card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:20px 22px;margin-top:16px}\n.nf-chart-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}\n.nf-h3{font-family:'Playfair Display',Georgia,serif;font-size:24px;margin:0 0 4px;color:var(--ink)}\n.nf-sub{margin:0;font-size:13.5px;color:var(--mut)}\n.nf-clear{border:1px solid var(--ink);background:transparent;border-radius:999px;padding:6px 14px;font-size:13px;cursor:pointer}\n.nf-chart-btns{display:flex;gap:8px;align-items:center;flex:none}\n.nf-toggle{border:1px solid var(--line);background:var(--cream);color:var(--ink);border-radius:999px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}\n.nf-toggle:hover{border-color:var(--o)}\n.nf-toggle::after{content:\" \u25be\";font-size:11px}\n.nf-toggle[aria-expanded=\"true\"]::after{content:\" \u25b4\"}\n.nf-corr{margin:12px 0 0;font-size:13px;color:var(--mut)}\n.nf-chart{margin-top:12px;width:100%}\n.nf-chart svg{display:block;width:100%;height:auto}\n.nf-legend{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:8px;font-size:13px}\n.nf-legend span{display:inline-flex;align-items:center;gap:6px}\n.nf-legend i{width:12px;height:12px;border-radius:3px;display:inline-block}\n.nf-summary{margin:20px 4px 10px;font-size:14.5px;color:var(--mut)}\n.nf-summary strong{color:var(--ink)}\n.nf-table-wrap{background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden}\n.nf-table{width:100%;border-collapse:collapse;font-size:14px}\n.nf-table th{background:var(--cream);text-align:left;font-size:12.5px;font-weight:600;color:var(--mut);padding:12px 10px;border-bottom:1px solid var(--line);white-space:nowrap;cursor:pointer;user-select:none}\n.nf-table th.on{color:var(--ink)}\n.nf-table th.on::after{content:\" \u25be\";font-size:10px}\n.nf-table th.on.asc::after{content:\" \u25b4\"}\n.nf-table th.nf-c-pick,.nf-table th.nf-c-more{cursor:default}\n.nf-table td{padding:12px 10px;border-bottom:1px solid var(--line);vertical-align:middle}\n.nf-table tr:last-child td{border-bottom:0}\n.nf-table tbody tr:hover{background:#fffdf9}\n.nf-num{text-align:right!important;white-space:nowrap;font-variant-numeric:tabular-nums}\n.nf-up{color:var(--up);font-weight:600}\n.nf-down{color:var(--down);font-weight:600}\n.nf-na{color:#b4aa9f;font-size:12.5px}\n.nf-old{color:var(--mut);font-size:12.5px}\n.nf-fund b{display:block;font-weight:600;font-size:14.5px;line-height:1.3}\n.nf-fundrow{display:flex;align-items:flex-start;gap:12px}\n.nf-fundrow>div{min-width:0}\n.nf-logo{flex:none;width:38px;height:38px;border-radius:10px;background:#fff;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;overflow:hidden;margin-top:1px}\n.nf-logo img{width:28px;height:28px;object-fit:contain;display:block}\n.nf-logo.nf-mark{font-size:13px;font-weight:700;color:#000;letter-spacing:-.02em}\n.nf-logo.nf-ini{background:var(--cream);font-size:13px;font-weight:600;color:var(--mut)}\n.nf-meta{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}\n.nf-tag{font-size:11px;font-weight:500;background:var(--cream);border:1px solid var(--line);border-radius:999px;padding:2px 8px;white-space:nowrap;color:#4d453d}\n.nf-tag.t-Equity{background:#fff1dc}.nf-tag.t-Sukuk{background:#e7f3ec}.nf-tag.t-Commodity{background:#fff7cc}.nf-tag.t-REIT{background:#e9d4ff}.nf-tag.t-Crypto{background:#e3ecff}.nf-tag.t-Mix{background:#f1e9e0}\n.nf-pick{width:18px;height:18px;accent-color:var(--o);cursor:pointer}\n.nf-more{border:0;background:transparent;color:var(--od);font-weight:600;font-size:13px;cursor:pointer;padding:4px 0;white-space:nowrap}\n.nf-detail td{background:#fffdf9;font-size:13px;color:#4d453d}\n.nf-dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 18px}\n.nf-dl div span{display:block;font-size:11.5px;color:var(--mut)}\n.nf-tag.nf-fs{color:var(--od);border-color:#ffd9ad;background:#fff;text-decoration:none;font-weight:600}\n.nf-tag.nf-fs:hover{background:#fff1dc}\n.nf-link{color:var(--od);font-weight:600;text-decoration:none}\n.nf-link:hover{text-decoration:underline}\n.nf-empty{padding:28px;text-align:center;color:var(--mut)}\n.nf-small{font-size:12px;color:var(--mut);margin:18px 4px 0;line-height:1.6}\n.nf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n@media (max-width:900px){\n  .nf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .nf-table thead{display:none}\n  .nf-table,.nf-table tbody,.nf-table tr,.nf-table td{display:block;width:100%}\n  .nf-table tr.nf-row-main{display:grid;grid-template-columns:28px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);grid-template-areas:\"pick fund fund fund fund\" \". m6 ytd y1 fee\" \". more more more more\";padding:14px 12px 6px;border-bottom:1px solid var(--line);gap:4px 6px}\n  .nf-table tr.nf-row-main td{border:0;padding:2px 0;text-align:left!important}\n  .nf-table td.c-pick{grid-area:pick}.nf-table td.c-fund{grid-area:fund}.nf-table td.c-1d,.nf-table td.c-1m{display:none}\n  .nf-table td.c-6m{grid-area:m6}.nf-table td.c-ytd{grid-area:ytd}.nf-table td.c-1y{grid-area:y1}.nf-table td.c-fee{grid-area:fee}.nf-table td.c-more{grid-area:more}\n  .nf-table td[data-l]::before{content:attr(data-l);display:block;font-size:11px;color:var(--mut);font-weight:500}\n  .nf-dl{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media (max-width:560px){\n  .nf-panel{padding:16px;border-radius:20px}\n  .nf-grid{grid-template-columns:1fr 1fr;gap:10px}\n  .nf-chart-card{padding:16px}\n}\n.ng-tease{filter:blur(5px);pointer-events:none;user-select:none;-webkit-user-select:none}\n.ng-tease.ng-t2{opacity:.6}.ng-tease.ng-t3{opacity:.3}\n.ng-gate{position:relative;z-index:2;margin-top:-170px;padding-top:110px;background:linear-gradient(to bottom,rgba(255,251,247,0),var(--ng-bg,#fffbf7) 105px);font-family:Poppins,system-ui,sans-serif;color:#1e1e1e;text-align:center}\n.ng-card{max-width:560px;margin:0 auto;background:#fff;border:2px solid #ff8e0f;border-radius:24px;padding:26px 26px 20px;box-shadow:0 18px 40px rgba(30,30,30,.10)}\n.ng-eyebrow{margin:0 0 6px;color:#ff8e0f;font-weight:600;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase}\n.ng-h{font-family:'Playfair Display',Georgia,serif;font-size:28px;line-height:1.15;margin:0 0 8px;font-weight:700;color:#1e1e1e}\n.ng-p{margin:0 auto 16px;font-size:14.5px;color:#6b6259;max-width:440px;line-height:1.5}\n.ng-form{display:grid;grid-template-columns:1fr 1.3fr;gap:10px}\n.ng-form input{font-family:inherit;font-size:15px;border:2px solid #efe4d6;border-radius:999px;padding:12px 18px;outline:0;background:#fff;color:#1e1e1e;min-width:0;width:100%;box-sizing:border-box}\n.ng-form input:focus{border-color:#ff8e0f}\n.ng-form input.ng-bad{border-color:#c0392b}\n.ng-form button{grid-column:1/-1;font-family:inherit;background:#ff8e0f;color:#fff;border:0;border-radius:999px;padding:14px 22px;font-size:15.5px;font-weight:600;cursor:pointer;transition:background .15s}\n.ng-form button:hover{background:#e67800}\n.ng-form button[disabled]{opacity:.7;cursor:default}\n.ng-err{margin:10px 0 0;font-size:13px;color:#c0392b}\n.ng-fine{margin:12px auto 0;font-size:11.5px;color:#8a8178;line-height:1.5;max-width:460px}\n.ng-fine a{color:#8a8178;text-decoration:underline}\n.ng-done{margin:14px 0 0;font-size:13.5px;color:#16804a;font-weight:500;text-align:center}\n@media (max-width:640px){\n  .ng-gate{margin-top:-140px;padding-top:90px}\n  .ng-card{padding:22px 16px 16px;border-radius:20px}\n  .ng-h{font-size:24px}\n  .ng-form{grid-template-columns:1fr}\n}";document.head.appendChild(st);
root.innerHTML="<div id=\"nf-app\" class=\"nf\">\n  <div class=\"nf-head\">\n    <p class=\"nf-eyebrow\">Live comparison</p>\n    <div class=\"nf-checked\" id=\"nf-checked\"><span class=\"nf-dot\"></span><span>Loading today's prices\u2026</span></div>\n  </div>\n\n  <div class=\"nf-panel\">\n    <div class=\"nf-top\">\n      <input id=\"nf-q\" class=\"nf-search\" type=\"search\" placeholder=\"Search a fund, ETF or ticker\" aria-label=\"Search funds\">\n      <div class=\"nf-seg\" id=\"nf-ccy\" role=\"group\" aria-label=\"Show returns in\">\n        <button type=\"button\" data-v=\"gbp\" class=\"on\">Returns in \u00a3</button>\n        <button type=\"button\" data-v=\"local\">Fund currency</button>\n      </div>\n    </div>\n    <div class=\"nf-row\">\n      <span class=\"nf-label\">Asset type</span>\n      <div class=\"nf-chips\" id=\"nf-asset\"></div>\n    </div>\n    <div class=\"nf-grid\">\n      <label class=\"nf-field\"><span class=\"nf-label\">Region</span><select id=\"nf-geo\" class=\"nf-select\"></select></label>\n      <label class=\"nf-field\"><span class=\"nf-label\">Platform</span><select id=\"nf-plat\" class=\"nf-select\"></select></label>\n      <label class=\"nf-field\"><span class=\"nf-label\">Income</span>\n        <select id=\"nf-acc\" class=\"nf-select\"><option value=\"\">Any</option><option value=\"Accumulation\">Accumulation</option><option value=\"Income\">Income</option></select></label>\n      <label class=\"nf-field\"><span class=\"nf-label\">Max yearly fee</span>\n        <select id=\"nf-fee\" class=\"nf-select\"><option value=\"9\">Any</option><option value=\"0.3\">Up to 0.30%</option><option value=\"0.4\">Up to 0.40%</option><option value=\"0.5\">Up to 0.50%</option><option value=\"0.75\">Up to 0.75%</option></select></label>\n    </div>\n  </div>\n\n  <div class=\"nf-chart-card\" id=\"nf-chart-card\">\n    <div class=\"nf-chart-head\">\n      <div>\n        <h3 class=\"nf-h3\">Compare performance</h3>\n        <p class=\"nf-sub\" id=\"nf-chart-sub\">Tick up to 5 funds in the list to compare growth of \u00a3100 over the last year.</p>\n      </div>\n      <div class=\"nf-chart-btns\">\n        <button type=\"button\" class=\"nf-clear\" id=\"nf-clear\" hidden>Clear</button>\n        <button type=\"button\" class=\"nf-toggle\" id=\"nf-toggle\" aria-expanded=\"false\" aria-controls=\"nf-chart-body\">Show chart</button>\n      </div>\n    </div>\n    <div id=\"nf-chart-body\" hidden>\n      <div id=\"nf-chart\" class=\"nf-chart\"></div>\n      <div id=\"nf-legend\" class=\"nf-legend\"></div>\n    </div>\n    <p class=\"nf-corr\">Want to see which funds tend to move together? Try the <a class=\"nf-link\" href=\"/correlations\">fund correlations tool</a>.</p>\n  </div>\n\n  <div class=\"nf-summary\" id=\"nf-summary\"></div>\n  <div class=\"nf-table-wrap\">\n    <table class=\"nf-table\" id=\"nf-table\">\n      <thead><tr>\n        <th class=\"nf-c-pick\"><span class=\"nf-sr\">Compare</span></th>\n        <th data-s=\"name\">Fund</th>\n        <th data-s=\"1d\" class=\"nf-num\">1D</th>\n        <th data-s=\"1m\" class=\"nf-num\">1M</th>\n        <th data-s=\"6m\" class=\"nf-num\">6M</th>\n        <th data-s=\"ytd\" class=\"nf-num\">YTD</th>\n        <th data-s=\"1y\" class=\"nf-num on desc\">1Y</th>\n        <th data-s=\"fee\" class=\"nf-num\">Fee</th>\n        <th class=\"nf-c-more\">Details</th>\n      </tr></thead>\n      <tbody id=\"nf-body\"></tbody>\n    </table>\n  </div>\n  <div id=\"nf-gate\"></div>\n  <p class=\"nf-small\">Returns are price returns from daily closing prices, shown in pounds by default (US dollar funds converted at the daily exchange rate). Fees are the ongoing charge per year. * means the fund's latest price is from the date shown, so its 1 day move is left out to keep comparisons fair. \"n/a\" means the fund is too new for that period or we do not have a daily price feed for it yet. Past performance is not a guide to future returns. Check the fund's own factsheet and Shariah certification before investing. Education only, not personalised financial advice.</p>\n</div>";
})();
(function(){
  if (window.NisbaGate) return;
  var KEY = 'nisba_tools_unlocked';
  var FORM_ID = '2149770749'; // Kajabi form "Unlock Savings & Funds tables (site gate)"
  var VISIBLE = 5;
  var open = false, subs = [];
  try { open = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (/[?&]unlocked(=|&|$)/.test(location.search)) unlock();

  function unlock(){
    open = true;
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
  }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function html(tool, total, noun, sub){
    return '<div class="ng-gate" data-tool="' + esc(tool) + '"><div class="ng-card">' +
      '<p class="ng-eyebrow">Free with your email</p>' +
      '<h3 class="ng-h">See all ' + total + ' ' + esc(noun) + '</h3>' +
      '<p class="ng-p">' + sub + '</p>' +
      '<form class="ng-form" novalidate action="javascript:void(0)">' +
        '<input name="name" type="text" placeholder="First name" autocomplete="given-name" aria-label="First name">' +
        '<input name="email" type="email" placeholder="Email address" autocomplete="email" aria-label="Email address">' +
        '<button type="submit">Show me the full list</button>' +
      '</form>' +
      '<p class="ng-err" hidden></p>' +
      '<p class="ng-fine">We will email you when rates change, plus new halal funds and free Nisba guidance. Unsubscribe any time. <a href="/privacy-policy" target="_blank" rel="noopener">Privacy policy</a></p>' +
    '</div></div>';
  }

  function track(tool){
    try { if (window.gtag) window.gtag('event', 'generate_lead', { lead_source: 'tools_gate', tool: tool }); } catch (e) {}
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'tools_unlock', tool: tool }); } catch (e) {}
  }

  function send(name, email){
    var token = document.querySelector('meta[name="csrf-token"]');
    if (!/nisba\.co\.uk$/.test(location.hostname) || !token) return Promise.resolve();
    var fd = new FormData();
    fd.append('authenticity_token', token.content);
    fd.append('website_url', '');
    fd.append('kjb_fk_checksum', '');
    try { fd.append('kjb_visitor_time_zone', Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
    fd.append('thank_you_url', location.pathname);
    fd.append('form_submission[name]', name);
    fd.append('form_submission[email]', email);
    return fetch('/forms/' + FORM_ID + '/form_submissions', { method: 'POST', body: fd, credentials: 'same-origin', keepalive: true })
      .catch(function(){});
  }

  function handle(e){
    var f = e.target && e.target.closest ? e.target.closest('.ng-form') : null;
    if (!f) return;
    e.preventDefault();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    try { submitGate(f); } catch (x) { unlock(); subs.forEach(function(cb){ try { cb(); } catch (y) {} }); }
  }
  // Capture phase so no other script on the page can swallow the event first.
  document.addEventListener('submit', handle, true);
  document.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('.ng-form button')) handle(e);
  }, true);

  function submitGate(f){
    var gate = f.closest('.ng-gate'), err = gate.querySelector('.ng-err');
    var el = f.elements, nm = el['name'], em = el['email'];
    var name = nm.value.trim(), email = em.value.trim();
    nm.classList.toggle('ng-bad', !name);
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    em.classList.toggle('ng-bad', !okEmail);
    if (!name || !okEmail){ err.textContent = !name ? 'Please add your first name.' : 'Please check your email address.'; err.hidden = false; return; }
    err.hidden = true;
    var tool = gate.getAttribute('data-tool');
    // Send in the background (keepalive survives navigation) and open the list straight away.
    unlock();
    try { send(name, email); } catch (x) {}
    track(tool);
    subs.forEach(function(cb){ try { cb(); } catch (x) {} });
  }

  window.NisbaGate = {
    VISIBLE: VISIBLE,
    isOpen: function(){ return open; },
    onUnlock: function(cb){ subs.push(cb); },
    html: html
  };
})();
(function(){
  var DATA = [
    'https://raw.githubusercontent.com/nisbacode/nisba-rates/main/docs/funds.json',
    'https://cdn.jsdelivr.net/gh/nisbacode/nisba-rates@main/docs/funds.json'
  ];
  // Fund manager logos (site/logos, fetched by the "Fund manager logos" workflow), matched on the fund name.
  var LOGOS = (function(){ var s = document.currentScript && document.currentScript.src; return s && /funds-tool\.js/.test(s) ? s.replace(/funds-tool\.js.*$/, 'logos/') : 'https://cdn.jsdelivr.net/gh/nisbacode/nisba-rates@main/site/logos/'; })();
  var MANAGERS = [
    [/^iShares/i, 'ishares', 'iShares by BlackRock'], [/^HSBC/i, 'hsbc', 'HSBC Asset Management'], [/^Invesco/i, 'invesco', 'Invesco'],
    [/^Schroder/i, 'schroders', 'Schroders'], [/^Franklin/i, 'franklin', 'Franklin Templeton'], [/^WisdomTree/i, 'wisdomtree', 'WisdomTree'],
    [/^BNP/i, 'bnp', 'BNP Paribas Asset Management'], [/^Baillie/i, '', 'Baillie Gifford', 'BG'], [/^Xtrackers/i, 'xtrackers', 'Xtrackers by Deutsche AM'],
    [/^Royal Mint/i, 'royalmint', 'The Royal Mint'], [/^Wahed/i, 'wahed', 'Wahed'], [/^Saturna/i, 'saturna', 'Saturna Capital'],
    [/Oasis Crescent/i, 'oasis', 'Oasis Crescent'], [/^Mayar/i, 'mayar', 'Mayar Capital']
  ];
  function manager(f){ for (var i = 0; i < MANAGERS.length; i++) if (MANAGERS[i][0].test(f.name)) return {key:MANAGERS[i][1], name:MANAGERS[i][2], mark:MANAGERS[i][3]}; return null; }
  function logo(f){
    var m = manager(f), ini = esc((m ? m.name : f.name).charAt(0));
    if (!m) return '<span class="nf-logo nf-ini" aria-hidden="true">' + ini + '</span>';
    // A manager whose only logo is a wordmark too wide for the tile shows its own monogram instead.
    if (!m.key) return '<span class="nf-logo nf-mark" title="' + esc(m.name) + '" role="img" aria-label="' + esc(m.name) + '">' + esc(m.mark || ini) + '</span>';
    return '<span class="nf-logo" title="' + esc(m.name) + '"><img src="' + LOGOS + m.key + '.png" alt="' + esc(m.name) + '" width="28" height="28" loading="lazy" onerror="this.parentNode.className=\'nf-logo nf-ini\';this.parentNode.textContent=\'' + ini + '\'"></span>';
  }
  var COLORS = ['#ff8e0f','#7c3aed','#16804a','#2563eb','#c0392b'];
  var $ = function(id){ return document.getElementById(id); };
  var S = { q:'', asset:'', geo:'', plat:'', acc:'', fee:9, ccy:'gbp', sort:'1y', dir:-1, picks:[], open:{} };
  var data = null, funds = [];

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function perf(f){
    var p = (S.ccy === 'gbp' ? f.perf_gbp : f.perf) || {};
    // A fund whose latest price is older than most of the page has a 1 day move from an earlier day, so hide it.
    if (behind(f)) { var c = {}; for (var k in p) c[k] = p[k]; c['1d'] = null; return c; }
    return p;
  }
  var mainDate = null;
  function behind(f){ return !!(f.as_of && mainDate && f.as_of < mainDate); }
  function shortDate(iso){ return new Date(iso).toLocaleDateString('en-GB', {day:'numeric', month:'short'}); }
  function pct(v){
    if (v == null || isNaN(v)) return '<span class="nf-na">n/a</span>';
    var cls = v > 0 ? 'nf-up' : (v < 0 ? 'nf-down' : '');
    return '<span class="' + cls + '">' + (v > 0 ? '+' : '') + v.toFixed(1) + '%</span>';
  }
  function when(iso){
    var d = new Date(iso), now = new Date();
    var t = d.toLocaleTimeString('en-GB', {hour:'numeric', minute:'2-digit', hour12:true, timeZone:'Europe/London'}).replace(/\s/g,'').toLowerCase();
    var same = d.toLocaleDateString('en-GB', {timeZone:'Europe/London'}) === now.toLocaleDateString('en-GB', {timeZone:'Europe/London'});
    return same ? 'today at ' + t : d.toLocaleDateString('en-GB', {day:'numeric', month:'short', timeZone:'Europe/London'}) + ' at ' + t;
  }
  function label(f){ return f.name + (f.currency ? ' (' + f.currency + ')' : ''); }

  function load(i){
    i = i || 0;
    if (i >= DATA.length) return fail();
    fetch(DATA[i] + '?t=' + Math.floor(Date.now()/300000), {cache:'no-store'})
      .then(function(r){ if(!r.ok) throw 0; return r.json(); })
      .then(function(j){
        data = j; funds = j.funds;
        // The price date most funds share (usually the last trading day).
        var n = {}; funds.forEach(function(f){ if (f.as_of) n[f.as_of] = (n[f.as_of] || 0) + 1; });
        mainDate = Object.keys(n).sort(function(a, b){ return n[b] - n[a] || (b < a ? -1 : 1); })[0] || null;
        ready();
      })
      .catch(function(){ load(i+1); });
  }
  function fail(){
    $('nf-checked').className = 'nf-checked warn';
    $('nf-checked').lastChild.textContent = 'Prices unavailable right now';
    $('nf-body').innerHTML = '<tr><td colspan="9" class="nf-empty">We could not load today\'s fund prices. Please refresh in a minute.</td></tr>';
  }
  function uniq(key, split){
    var m = {};
    funds.forEach(function(f){ var v = f[key]; (split && Array.isArray(v) ? v : [v]).forEach(function(x){ if (x) m[x] = (m[x]||0) + 1; }); });
    return Object.keys(m).sort();
  }
  function ready(){
    var c = $('nf-checked');
    c.className = 'nf-checked ok';
    c.lastChild.textContent = 'Prices updated ' + when(data.checked_at);
    var assets = uniq('asset_class');
    $('nf-asset').innerHTML = '<button type="button" data-v="" class="on">All</button>' + assets.map(function(a){ return '<button type="button" data-v="' + esc(a) + '">' + esc(a === 'Mix' ? 'Multi-asset' : a) + '</button>'; }).join('');
    $('nf-geo').innerHTML = '<option value="">Anywhere</option>' + uniq('geo_focus').map(function(g){ return '<option>' + esc(g) + '</option>'; }).join('');
    $('nf-plat').innerHTML = '<option value="">Any platform</option>' + uniq('platforms', true).map(function(p){ return '<option>' + esc(p) + '</option>'; }).join('');
    render();
  }

  function filtered(){
    var q = S.q.toLowerCase();
    return funds.filter(function(f){
      if (q && (f.name + ' ' + f.ticker + ' ' + ((manager(f) || {}).name || '')).toLowerCase().indexOf(q) < 0) return false;
      if (S.asset && f.asset_class !== S.asset) return false;
      if (S.geo && f.geo_focus !== S.geo) return false;
      if (S.plat && (f.platforms || []).indexOf(S.plat) < 0) return false;
      if (S.acc && f.accumulation_income !== S.acc && f.accumulation_income !== 'Both') return false;
      if (f.fee > S.fee) return false;
      return true;
    });
  }

  function render(){
    if (!data) return;
    var list = filtered();
    if (S.sort !== 'name' && S.sort !== 'fee') {
      list.sort(function(a, b){
        var x = perf(a)[S.sort], y = perf(b)[S.sort];
        if (x == null && y == null) return a.name.localeCompare(b.name);
        if (x == null) return 1; if (y == null) return -1;
        return S.dir < 0 ? y - x : x - y;
      });
    } else if (S.sort === 'fee') {
      list.sort(function(a, b){ return S.dir < 0 ? b.fee - a.fee : a.fee - b.fee; });
    } else {
      list.sort(function(a, b){ return S.dir < 0 ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name); });
    }
    var withData = list.filter(function(f){ return perf(f)['1y'] != null; });
    var best = withData.slice().sort(function(a,b){ return perf(b)['1y'] - perf(a)['1y']; })[0];
    $('nf-summary').innerHTML = '<strong>' + list.length + ' fund' + (list.length === 1 ? '' : 's') + '</strong> match' + (list.length === 1 ? 'es' : '') +
      (best ? '. Best 1 year return here: <strong>' + esc(best.name) + '</strong> at <strong>' + (perf(best)['1y'] > 0 ? '+' : '') + perf(best)['1y'].toFixed(1) + '%</strong>' + (S.ccy === 'gbp' ? ' in pounds.' : ' in its own currency.') : '.');

    if (!list.length){ $('nf-gate').innerHTML = ''; $('nf-body').innerHTML = '<tr><td colspan="9" class="nf-empty">No funds match these filters. Try clearing the search or widening the fee limit.</td></tr>'; drawChart(); return; }
    var G = window.NisbaGate, locked = G && !G.isOpen() && list.length > G.VISIBLE;
    var total = list.length;
    if (locked) list = list.slice(0, G.VISIBLE + 3);
    $('nf-body').innerHTML = list.map(function(f, i){
      var p = perf(f), id = esc(f.ticker), picked = S.picks.indexOf(f.ticker) >= 0;
      var tease = locked && i >= G.VISIBLE;
      var canPick = f.hist_gbp && f.hist_gbp.length > 2;
      var row = '<tr class="nf-row-main' + (tease ? ' ng-tease ng-t' + (i - G.VISIBLE + 1) + '" aria-hidden="true' : '') + '">' +
        '<td class="c-pick">' + (canPick ? '<input type="checkbox" class="nf-pick" data-t="' + id + '"' + (picked ? ' checked' : '') + ' aria-label="Compare ' + esc(f.name) + '">' : '') + '</td>' +
        '<td class="c-fund nf-fund"><div class="nf-fundrow">' + logo(f) + '<div><b>' + esc(f.name) + '</b><div class="nf-meta">' +
          '<span class="nf-tag t-' + esc(f.asset_class) + '">' + esc(f.asset_class === 'Mix' ? 'Multi-asset' : f.asset_class) + '</span>' +
          '<span class="nf-tag">' + esc(f.category) + '</span>' +
          '<span class="nf-tag">' + esc(f.currency) + '</span>' +
          '<span class="nf-tag">' + esc(f.ticker) + '</span>' +
          (f.factsheet ? '<a class="nf-tag nf-fs" href="' + esc(f.factsheet) + '" target="_blank" rel="noopener">Factsheet ↗</a>' : '') + '</div></div></div></td>' +
        '<td class="c-1d nf-num" data-l="1D">' + (behind(f) ? '<span class="nf-old" title="Latest price is from ' + esc(shortDate(f.as_of)) + '">*' + esc(shortDate(f.as_of)) + '</span>' : pct(p['1d'])) + '</td>' +
        '<td class="c-1m nf-num" data-l="1M">' + pct(p['1m']) + '</td>' +
        '<td class="c-6m nf-num" data-l="6M">' + pct(p['6m']) + '</td>' +
        '<td class="c-ytd nf-num" data-l="YTD">' + pct(p['ytd']) + '</td>' +
        '<td class="c-1y nf-num" data-l="1Y">' + pct(p['1y']) + '</td>' +
        '<td class="c-fee nf-num" data-l="Fee">' + f.fee.toFixed(2) + '%</td>' +
        '<td class="c-more"><button type="button" class="nf-more" data-t="' + id + '">' + (S.open[f.ticker] ? 'Hide' : 'More') + '</button></td></tr>';
      if (S.open[f.ticker] && !tease) {
        row += '<tr class="nf-detail"><td colspan="9"><div class="nf-dl">' +
          '<div><span>Fund manager</span>' + esc((manager(f) || {}).name || 'n/a') + '</div>' +
          '<div><span>Region</span>' + esc(f.geo_focus) + '</div>' +
          '<div><span>Accumulation or income</span>' + esc(f.accumulation_income) + '</div>' +
          '<div><span>Purification needed</span>' + esc(f.purification || 'n/a') + '</div>' +
          '<div><span>Prices as of</span>' + (f.as_of ? new Date(f.as_of).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : 'No daily price feed yet') + '</div>' +
          '<div style="grid-column:1/-1"><span>Available on</span>' + ((f.platforms||[]).length ? esc(f.platforms.join(', ')) : 'Not listed') + '</div>' +
          '<div style="grid-column:1/-1"><span>Fund documents</span>' + (f.factsheet ? '<a class="nf-link" href="' + esc(f.factsheet) + '" target="_blank" rel="noopener">Open the provider’s factsheet ↗</a>' : 'Factsheet link coming soon') + '</div>' +
          '</div></td></tr>';
      }
      return row;
    }).join('');
    $('nf-gate').innerHTML = locked ? G.html('funds', total, 'halal funds', 'You are seeing the top ' + G.VISIBLE + '. Pop in your email to see every fund that matches, with fees, platforms and factsheets side by side.') : '';
    drawChart();
  }

  function drawChart(){
    var picks = S.picks.map(function(t){ return funds.filter(function(f){ return f.ticker === t; })[0]; }).filter(Boolean);
    $('nf-clear').hidden = !picks.length;
    if (!picks.length){
      // Default view: the three largest-return equity funds, so the chart is never empty.
      picks = funds.filter(function(f){ return f.hist_gbp && f.hist_gbp.length > 40 && f.asset_class === 'Equity' && f.currency === 'GBP'; })
        .sort(function(a,b){ return (b.perf_gbp||{})['1y'] - (a.perf_gbp||{})['1y']; }).slice(0, 3);
      $('nf-chart-sub').textContent = 'Growth of £100 over the last year. Tick up to 5 funds in the list to compare your own picks.';
    } else {
      $('nf-chart-sub').textContent = 'Growth of £100 over the last year, in pounds.';
    }
    var narrow = ($('nf-chart').clientWidth || 900) < 600;
    var W = narrow ? 420 : 900, H = narrow ? 240 : 220, P = {l:narrow ? 40 : 46, r:10, t:12, b:28};
    var series = picks.map(function(f){
      var h = f.hist_gbp, base = h[0][1];
      return { f:f, pts: h.map(function(r){ return [new Date(r[0]).getTime(), r[1] / base * 100]; }) };
    });
    if (!series.length){ $('nf-chart').innerHTML = ''; $('nf-legend').innerHTML = ''; return; }
    var xs = [], ys = [];
    series.forEach(function(s){ s.pts.forEach(function(p){ xs.push(p[0]); ys.push(p[1]); }); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min.apply(null, ys.concat([100])), y1 = Math.max.apply(null, ys.concat([100]));
    var pad = (y1 - y0) * 0.08 || 5; y0 -= pad; y1 += pad;
    var X = function(v){ return P.l + (v - x0) / (x1 - x0 || 1) * (W - P.l - P.r); };
    var Y = function(v){ return P.t + (1 - (v - y0) / (y1 - y0)) * (H - P.t - P.b); };
    var step = Math.pow(10, Math.floor(Math.log10((y1 - y0) / 4))); var nice = [1,2,2.5,5,10].map(function(m){ return m*step; }).filter(function(s){ return (y1-y0)/s <= 6; })[0] || step*10;
    var g = '';
    for (var v = Math.ceil(y0 / nice) * nice; v <= y1; v += nice) {
      g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + (Math.abs(v-100) < 1e-6 ? '#cbbfb2' : '#f0e8de') + '"/>' +
           '<text x="' + (P.l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="12" fill="#8a8178">£' + Math.round(v) + '</text>';
    }
    var months = [];
    var d = new Date(x0); d.setDate(1); d.setMonth(d.getMonth() + 1);
    for (; d.getTime() <= x1; d.setMonth(d.getMonth() + (narrow ? 3 : 2))) months.push(new Date(d));
    months.forEach(function(m){ g += '<text x="' + X(m.getTime()) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="#8a8178">' + m.toLocaleDateString('en-GB',{month:'short'}) + '</text>'; });
    series.forEach(function(s, i){
      var dpath = s.pts.map(function(p, k){ return (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
      g += '<path d="' + dpath + '" fill="none" stroke="' + COLORS[i % COLORS.length] + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    });
    $('nf-chart').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Growth of £100 over the last year">' + g + '</svg>';
    $('nf-legend').innerHTML = series.map(function(s, i){
      var last = s.pts[s.pts.length - 1][1];
      return '<span><i style="background:' + COLORS[i % COLORS.length] + '"></i>' + esc(label(s.f)) + ': £' + last.toFixed(0) + '</span>';
    }).join('');
  }

  // Events
  $('nf-q').addEventListener('input', function(){ S.q = this.value.trim(); render(); });
  $('nf-asset').addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(this.children, function(x){ x.classList.toggle('on', x === b); }); S.asset = b.dataset.v; render(); });
  $('nf-ccy').addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(this.children, function(x){ x.classList.toggle('on', x === b); }); S.ccy = b.dataset.v; render(); });
  $('nf-geo').addEventListener('change', function(){ S.geo = this.value; render(); });
  $('nf-plat').addEventListener('change', function(){ S.plat = this.value; render(); });
  $('nf-acc').addEventListener('change', function(){ S.acc = this.value; render(); });
  $('nf-fee').addEventListener('change', function(){ S.fee = Number(this.value); render(); });
  $('nf-clear').addEventListener('click', function(){ S.picks = []; render(); });
  // The chart starts collapsed; it opens on the button or when a fund is ticked.
  var chartOpen = false;
  function setChart(open){
    chartOpen = open;
    $('nf-chart-body').hidden = !open;
    $('nf-toggle').textContent = open ? 'Hide chart' : 'Show chart';
    $('nf-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && data) drawChart();
  }
  $('nf-toggle').addEventListener('click', function(){ setChart(!chartOpen); });
  var lastW = window.innerWidth;
  window.addEventListener('resize', function(){ if (Math.abs(window.innerWidth - lastW) > 80) { lastW = window.innerWidth; if (data) drawChart(); } });
  document.querySelector('#nf-table thead').addEventListener('click', function(e){
    var th = e.target.closest('th[data-s]'); if (!th) return;
    var k = th.dataset.s;
    if (S.sort === k) S.dir = -S.dir; else { S.sort = k; S.dir = (k === 'name' || k === 'fee') ? 1 : -1; }
    [].forEach.call(this.querySelectorAll('th'), function(x){ x.classList.remove('on','asc','desc'); });
    th.classList.add('on', S.dir > 0 ? 'asc' : 'desc');
    render();
  });
  $('nf-body').addEventListener('click', function(e){
    var m = e.target.closest('.nf-more');
    if (m) { var t = m.dataset.t; S.open[t] = !S.open[t]; render(); return; }
  });
  $('nf-body').addEventListener('change', function(e){
    var c = e.target.closest('.nf-pick'); if (!c) return;
    var t = c.dataset.t, i = S.picks.indexOf(t);
    if (c.checked && i < 0) { if (S.picks.length >= 5) { c.checked = false; return; } S.picks.push(t); }
    if (!c.checked && i >= 0) S.picks.splice(i, 1);
    if (S.picks.length && !chartOpen) setChart(true); else drawChart();
    $('nf-chart-card').scrollIntoView && window.innerWidth < 900 && S.picks.length === 1 && $('nf-chart-card').scrollIntoView({behavior:'smooth', block:'start'});
  });
  if (window.NisbaGate) window.NisbaGate.onUnlock(render);
  load();
})();
