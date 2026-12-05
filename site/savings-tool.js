/* Built from site/savings-tool.html by site/build.py. Do not edit by hand. */
(function(){
var root=document.getElementById('nr-root');if(!root)return;
var st=document.createElement('style');st.textContent=".nr{--o:#ff8e0f;--od:#e67800;--cream:#fffbf7;--cream2:#fff5de;--ink:#1e1e1e;--mut:#6b6259;--line:#efe4d6;font-family:Poppins,system-ui,sans-serif;color:var(--ink);max-width:1120px;margin:0 auto;padding:32px;background:var(--cream);border-radius:28px;box-sizing:border-box;text-align:left}\n.nr *{box-sizing:border-box}\n.nr button{font-family:inherit}\n.nr-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:18px}\n.nr-eyebrow{margin:0 0 4px;color:var(--o);font-weight:600;font-size:13px;letter-spacing:.08em;text-transform:uppercase}\n.nr-title{font-family:'Playfair Display',Georgia,serif;font-size:clamp(28px,4vw,40px);line-height:1.1;margin:0;font-weight:700;color:var(--ink)}\n.nr-checked{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:13px;color:var(--mut)}\n.nr-dot{width:8px;height:8px;border-radius:50%;background:#bbb;flex:none}\n.nr-checked.ok .nr-dot{background:#22a35a;box-shadow:0 0 0 4px rgba(34,163,90,.15)}\n.nr-checked.warn .nr-dot{background:#e0a100}\n.nr-panel{background:var(--cream2);border-radius:24px;padding:22px 24px;display:flex;flex-direction:column;gap:14px}\n.nr-top{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:16px 28px;align-items:end}\n.nr .nr-seg-lg button{padding:12px 22px;font-size:15px}\n.nr-toggle{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;background:transparent;border:0;padding:4px 0;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}\n.nr-toggle:hover{color:var(--od)}\n.nr-toggle-sum{font-weight:400;color:var(--mut)}\n.nr-chev{width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:-3px 0 0 2px;transition:transform .15s}\n.nr-toggle[aria-expanded=\"true\"] .nr-chev{transform:rotate(-135deg);margin-top:3px}\n.nr-extra{display:flex;flex-direction:column;gap:16px;padding-top:4px}\n.nr-extra[hidden]{display:none}\n.nr-help{margin:18px 4px 0;font-size:14px;color:var(--mut)}\n.nr-help a{color:var(--ink)!important;font-weight:600;text-decoration:underline!important;text-decoration-color:var(--o)!important;text-underline-offset:3px}\n.nr-how{margin:8px 4px 0;font-size:12px;color:var(--mut)}\n.nr-how summary{cursor:pointer;font-weight:600;color:var(--ink)}\n.nr-how p{margin:6px 0 0;line-height:1.6}\n.nr-row{display:flex;flex-direction:column;gap:8px;min-width:0}\n.nr-label{font-size:14px;font-weight:600}\n.nr-amount-wrap{display:flex;align-items:center;background:#fff;border:1px solid var(--line);border-radius:999px;padding:0 16px;max-width:220px;transition:border-color .15s}\n.nr-amount-wrap:focus-within{border-color:var(--o)}\n.nr-pound{font-size:15px;font-weight:600;color:var(--mut);margin-right:4px}\n.nr-amount{border:0;outline:0;background:transparent;font:600 15px/1 Poppins,sans-serif;color:var(--ink);width:100%;padding:12px 0;min-width:0}\n.nr-chips{display:flex;flex-wrap:wrap;gap:8px}\n.nr-chips button,.nr-seg button{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:500;cursor:pointer;transition:all .15s}\n.nr-chips button:hover,.nr-seg button:hover{border-color:var(--o)}\n.nr-seg{display:flex;flex-wrap:wrap;gap:8px}\n.nr-seg button.on,.nr-chips button.on{background:var(--ink);border-color:var(--ink);color:#fff}\n.nr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 24px}\n.nr-select{appearance:none;-webkit-appearance:none;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231e1e1e' stroke-width='2'/%3E%3C/svg%3E\") no-repeat right 14px center;border:1px solid var(--line);border-radius:999px;padding:10px 38px 10px 16px;font:500 14px Poppins,sans-serif;color:var(--ink);max-width:280px;cursor:pointer}\n.nr-check{display:flex;align-items:center;gap:10px;font-size:14px;cursor:pointer}\n.nr-check input{width:18px;height:18px;accent-color:var(--o)}\n.nr-summary{margin:20px 4px 12px;font-size:15px;color:var(--mut);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px}\n.nr-summary .nr-checked{padding:6px 12px;font-size:12.5px}\n.nr-summary strong{color:var(--ink)}\n.nr-fscs{background:#fff;border-left:4px solid var(--o);border-radius:12px;padding:12px 16px;font-size:13px;margin-bottom:12px}\n.nr-list{display:flex;flex-direction:column;gap:12px;--ng-bg:#fffbf7}\n.nr-list .ng-gate{margin-top:-182px}\n.nr-card{display:grid;grid-template-columns:72px minmax(0,1fr) 170px 190px 180px;align-items:center;gap:20px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:18px 22px;transition:box-shadow .15s,transform .15s}\n.nr-card:hover{box-shadow:0 10px 30px rgba(30,30,30,.07);transform:translateY(-1px)}\n.nr-card.best{border:2px solid var(--o)}\n.nr-card.off{opacity:.55}\n.nr-card.pick{border:2px solid var(--o);box-shadow:0 0 0 5px rgba(255,140,0,.14)}\n.nr-tag.pick{background:#fff1dd;border-color:#ffd9a6;color:#7a3d00;font-weight:600}\n.nr-logo{width:72px;height:48px;display:flex;align-items:center;justify-content:center}\n.nr-logo img{max-width:72px;max-height:48px;object-fit:contain}\n.nr-name{min-width:0}\n.nr-bank{font-size:13px;color:var(--mut);margin:0 0 2px}\n.nr-acc{font-weight:600;font-size:16px;margin:0 0 8px;line-height:1.3}\n.nr-tags{display:flex;flex-wrap:wrap;gap:6px}\n.nr-tag{font-size:11.5px;font-weight:500;background:var(--cream);border:1px solid var(--line);border-radius:999px;padding:3px 9px;white-space:nowrap}\n.nr-tag.isa{background:#e9d4ff;border-color:#e9d4ff}\n.nr-tag.best{background:var(--o);border-color:var(--o);color:#fff}\n.nr-rate b{display:block;font-family:'Playfair Display',Georgia,serif;font-size:32px;line-height:1;color:var(--ink)}\n.nr-rate span,.nr-profit span{font-size:12px;color:var(--mut)}\n.nr-profit b{display:block;font-size:18px;font-weight:600}\n.nr-why{display:block;font-size:12px;color:#b45309;margin-top:2px}\n.nr-stale{display:block;font-size:11.5px;color:var(--mut);margin-top:4px}\n.nr-cta{display:inline-flex;align-items:center;justify-content:center;background:#fff;border:1.5px solid var(--ink);color:var(--ink)!important;text-decoration:none!important;font-weight:600;font-size:14px;border-radius:999px;padding:12px 20px;white-space:nowrap;transition:background .15s}\n.nr-cta:hover,.nr-card.best .nr-cta{background:var(--ink);color:#fff!important}\n.nr-card.best .nr-cta:hover{background:#000}\n.nr-card.off .nr-cta{border-color:#d8cfc4;color:var(--mut)!important;background:#fff}\n.nr.btn-purple .nr-cta{background:#2e1a47;border-color:#2e1a47;color:#fff!important}\n.nr.btn-purple .nr-cta:hover{background:#45296a}\n.nr.btn-tint .nr-cta{background:#ffe9cc;border-color:#ffe9cc;color:#7a3d00!important}\n.nr.btn-tint .nr-cta:hover,.nr.btn-tint .nr-card.best .nr-cta{background:#ffd9a6;border-color:#ffd9a6;color:#7a3d00!important}\n.nr.btn-orangeline .nr-cta{background:#fff;border-color:var(--o);color:var(--ink)!important}\n.nr.btn-orangeline .nr-cta:hover,.nr.btn-orangeline .nr-card.best .nr-cta{background:#fff1df;color:var(--ink)!important}\n.nr.btn-purple .nr-card.off .nr-cta,.nr.btn-tint .nr-card.off .nr-cta,.nr.btn-orangeline .nr-card.off .nr-cta{background:#fff;border-color:#d8cfc4;color:var(--mut)!important}\n.nr-alt{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;border-top:1px dashed var(--line);padding-top:12px;margin-top:-4px;font-size:13px}\n.nr-alt-h{font-weight:600;color:var(--mut);margin-right:2px}\n.nr-alt-o{display:inline-flex;align-items:baseline;flex-wrap:wrap;gap:4px 6px;background:var(--cream);border:1px solid var(--line);border-radius:999px;padding:5px 12px;color:var(--ink)!important;text-decoration:none!important;transition:border-color .15s}\n.nr-alt-o:hover{border-color:var(--o)}\n.nr-alt-o b{font-weight:600}\n.nr-alt-o span{font-size:11.5px;color:var(--mut)}\n.nr-alt-o.off{opacity:.7}\n.nr-empty{background:#fff;border-radius:20px;padding:28px;text-align:center;color:var(--mut)}\n.nr-small{font-size:12px;color:var(--mut);margin:14px 4px 0;line-height:1.6}\n.nr-more{align-self:center;margin-top:6px;border:1px solid var(--ink);background:transparent;border-radius:999px;padding:10px 22px;font-weight:600;cursor:pointer}\n@media (max-width:860px){\n  .nr-card{grid-template-columns:56px minmax(0,1fr) minmax(0,1fr);grid-template-areas:\"logo name name\" \"rate rate profit\" \"cta cta cta\";gap:14px 16px;padding:16px}\n  .nr-logo{grid-area:logo;width:56px}.nr-logo img{max-width:56px}\n  .nr-name{grid-area:name}.nr-rate{grid-area:rate}.nr-profit{grid-area:profit}\n  .nr-cta{grid-area:cta;width:100%}\n}\n@media (max-width:640px){\n  .nr{padding:20px 14px;border-radius:20px}\n  .nr-panel{padding:18px;border-radius:20px}\n  .nr-grid,.nr-top{grid-template-columns:1fr}\n  .nr-top{gap:14px}\n  .nr-amount-wrap{max-width:none}\n  .nr .nr-seg-lg{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n  .nr .nr-seg-lg button{padding:11px 10px;font-size:14px}\n  .nr-summary{font-size:14px}\n  .nr-chips{gap:6px}.nr-chips button,.nr-seg button{padding:7px 11px;font-size:12.5px}\n  .nr-select{max-width:none;width:100%}\n  .nr-amount-wrap{max-width:none}\n  .nr-head{align-items:flex-start}\n}\n.ng-tease{filter:blur(5px);pointer-events:none;user-select:none;-webkit-user-select:none}\n.ng-tease.ng-t2{opacity:.6}.ng-tease.ng-t3{opacity:.3}\n.ng-gate{position:relative;z-index:2;margin-top:-170px;padding-top:110px;background:linear-gradient(to bottom,rgba(255,251,247,0),var(--ng-bg,#fffbf7) 105px);font-family:Poppins,system-ui,sans-serif;color:#1e1e1e;text-align:center}\n.ng-card{max-width:560px;margin:0 auto;background:#fff;border:2px solid #ff8e0f;border-radius:24px;padding:26px 26px 20px;box-shadow:0 18px 40px rgba(30,30,30,.10)}\n.ng-eyebrow{margin:0 0 6px;color:#ff8e0f;font-weight:600;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase}\n.ng-h{font-family:'Playfair Display',Georgia,serif;font-size:28px;line-height:1.15;margin:0 0 8px;font-weight:700;color:#1e1e1e}\n.ng-p{margin:0 auto 16px;font-size:14.5px;color:#6b6259;max-width:440px;line-height:1.5}\n.ng-form{display:grid;grid-template-columns:1fr 1.3fr;gap:10px}\n.ng-form input{font-family:inherit;font-size:15px;border:2px solid #efe4d6;border-radius:999px;padding:12px 18px;outline:0;background:#fff;color:#1e1e1e;min-width:0;width:100%;box-sizing:border-box}\n.ng-form input:focus{border-color:#ff8e0f}\n.ng-form input.ng-bad{border-color:#c0392b}\n.ng-form button{grid-column:1/-1;font-family:inherit;background:#ff8e0f;color:#fff;border:0;border-radius:999px;padding:14px 22px;font-size:15.5px;font-weight:600;cursor:pointer;transition:background .15s}\n.ng-form button:hover{background:#e67800}\n.ng-form button[disabled]{opacity:.7;cursor:default}\n.ng-err{margin:10px 0 0;font-size:13px;color:#c0392b}\n.ng-fine{margin:12px auto 0;font-size:11.5px;color:#8a8178;line-height:1.5;max-width:460px}\n.ng-fine a{color:#8a8178;text-decoration:underline}\n.ng-done{margin:14px 0 0;font-size:13.5px;color:#16804a;font-weight:500;text-align:center}\n@media (max-width:640px){\n  .ng-gate{margin-top:-140px;padding-top:90px}\n  .ng-card{padding:22px 16px 16px;border-radius:20px}\n  .ng-h{font-size:24px}\n  .ng-form{grid-template-columns:1fr}\n}";document.head.appendChild(st);
root.innerHTML="<div id=\"nr-app\" class=\"nr\">\n  <div class=\"nr-panel\">\n    <div class=\"nr-top\">\n      <div class=\"nr-row\">\n        <span class=\"nr-label\">What kind of account?</span>\n        <div class=\"nr-seg nr-seg-lg\" id=\"nr-type\">\n          <button type=\"button\" data-v=\"all\" class=\"on\">All</button>\n          <button type=\"button\" data-v=\"easy\">Easy access</button>\n          <button type=\"button\" data-v=\"notice\">Notice</button>\n          <button type=\"button\" data-v=\"fixed\">Fixed term</button>\n        </div>\n      </div>\n      <div class=\"nr-row nr-row-amount\">\n        <label class=\"nr-label\" for=\"nr-amount\">Amount to save</label>\n        <div class=\"nr-amount-wrap\">\n          <span class=\"nr-pound\">\u00a3</span>\n          <input id=\"nr-amount\" class=\"nr-amount\" type=\"text\" inputmode=\"numeric\" value=\"10,000\" aria-label=\"Deposit amount in pounds\">\n        </div>\n      </div>\n    </div>\n\n    <button type=\"button\" class=\"nr-toggle\" id=\"nr-toggle\" aria-expanded=\"false\" aria-controls=\"nr-extra\">\n      <span>More filters</span><span class=\"nr-toggle-sum\" id=\"nr-toggle-sum\"></span><span class=\"nr-chev\" aria-hidden=\"true\"></span>\n    </button>\n\n    <div class=\"nr-extra\" id=\"nr-extra\" hidden>\n    <div class=\"nr-grid\">\n      <div class=\"nr-row\">\n        <span class=\"nr-label\">ISA</span>\n        <div class=\"nr-seg\" id=\"nr-isa\">\n          <button type=\"button\" data-v=\"all\" class=\"on\">All</button>\n          <button type=\"button\" data-v=\"isa\">Cash ISA only</button>\n          <button type=\"button\" data-v=\"non\">Not ISA</button>\n        </div>\n      </div>\n      <div class=\"nr-row\">\n        <label class=\"nr-label\" for=\"nr-term\">Longest I can lock away</label>\n        <select id=\"nr-term\" class=\"nr-select\">\n          <option value=\"999\">Any length</option>\n          <option value=\"3\">Up to 3 months</option>\n          <option value=\"6\">Up to 6 months</option>\n          <option value=\"12\">Up to 1 year</option>\n          <option value=\"24\">Up to 2 years</option>\n          <option value=\"36\">Up to 3 years</option>\n          <option value=\"60\">Up to 5 years</option>\n        </select>\n      </div>\n      <div class=\"nr-row\">\n        <label class=\"nr-label\" for=\"nr-sort\">Sort by</label>\n        <select id=\"nr-sort\" class=\"nr-select\">\n          <option value=\"rate\">Highest rate</option>\n          <option value=\"term\">Shortest term</option>\n          <option value=\"min\">Lowest minimum deposit</option>\n        </select>\n      </div>\n    </div>\n    <label class=\"nr-check\"><input type=\"checkbox\" id=\"nr-elig\" checked> Only show accounts I can open with this amount</label>\n    </div>\n  </div>\n\n  <div class=\"nr-summary\"><span id=\"nr-summary\"></span><span class=\"nr-checked\" id=\"nr-checked\"><span class=\"nr-dot\"></span><span>Loading today's rates\u2026</span></span></div>\n  <div class=\"nr-fscs\" id=\"nr-fscs\" hidden>Deposits are protected by the FSCS up to \u00a3120,000 per person, per banking group. Above that, consider splitting your savings across different banks.</div>\n  <div class=\"nr-list\" id=\"nr-list\" aria-live=\"polite\"></div>\n\n  <p class=\"nr-help\">Not sure which account suits you? <a href=\"https://www.nisba.co.uk/events\" data-nr-cta=\"events\">Join a free live event</a> or <a href=\"#two-step\" data-nr-cta=\"guide\">watch our free intro to halal investing</a>.</p>\n\n  <p class=\"nr-small\">FSCS protection is up to \u00a3120,000 per person, per banking group, and money with the same bank directly, through Raisin or through Prosper all counts towards that one limit. Some Prosper rates for new customers include a Prosper boost, which is not FSCS protected. Estimated profit is a guide only and is not guaranteed; always confirm the rate and terms with the provider. Education only, not personalised financial advice.</p>\n  <details class=\"nr-how\"><summary>How we compare</summary><p>Rates are read from each bank's own website and from Prosper every morning. Raisin rates are checked by hand. Where the same account is offered direct and through Raisin or Prosper, we show the best rate you can get for your amount and list the other places underneath. Islamic banks pay an expected profit rate rather than interest. Estimated profit covers the first year, or the full term if shorter.</p></details>\n</div>";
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
    'https://raw.githubusercontent.com/nisbacode/nisba-rates/main/docs/rates.json',
    'https://cdn.jsdelivr.net/gh/nisbacode/nisba-rates@main/docs/rates.json'
  ];
  var ASSETS = 'https://cdn.jsdelivr.net/gh/nisbacode/nisba-rates@main/docs/';
  var $ = function(id){ return document.getElementById(id); };
  var state = { amount: 10000, type: 'all', isa: 'all', term: 999, sort: 'rate', elig: true, showAll: false };
  var data = null;
  var btnStyle = (location.search.match(/[?&]nr-btn=(purple|tint|orangeline)/) || [])[1];
  $('nr-app').classList.add('btn-' + (btnStyle || 'tint'));
  // Links from the home page tiles carry the filters, amount and the account clicked,
  // e.g. ?type=easy&isa=non&amount=10000&account=gatehouse-easy. That account is pinned
  // to the top and highlighted until the visitor changes a filter.
  var qs = {};
  location.search.replace(/^\?/, '').split('&').forEach(function(kv){
    if (!kv) return; var i = kv.indexOf('=');
    try { qs[decodeURIComponent(i < 0 ? kv : kv.slice(0, i))] = decodeURIComponent(i < 0 ? '' : kv.slice(i + 1)); } catch(e){}
  });
  var focusId = qs.account || null, focusShown = false;
  if (/^(all|easy|notice|fixed)$/.test(qs.type || '')) state.type = qs.type;
  if (/^(all|isa|non)$/.test(qs.isa || '')) state.isa = qs.isa;
  if (/^(3|6|12|24|36|60)$/.test(qs.term || '')) state.term = Number(qs.term);

  // Analytics: send events to GA4 (gtag from Kajabi's GA integration) and to the GTM dataLayer.
  function track(name, params){
    params = params || {};
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
      else { window.dataLayer = window.dataLayer || []; window.dataLayer.push(Object.assign({event: name}, params)); }
    } catch(e){}
  }
  var amtTimer = null;

  function gbp(n, dp){ return '£' + Number(n).toLocaleString('en-GB', {minimumFractionDigits: dp||0, maximumFractionDigits: dp||0}); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function termLabel(a){
    if (a.type === 'easy') return 'Easy access';
    if (a.type === 'notice') return (a.notice_days || a.term_months*30) + ' day notice';
    var m = a.term_months;
    if (m % 12 === 0) return (m/12) + (m === 12 ? ' year fixed' : ' years fixed');
    return m + ' months fixed';
  }
  function dateLabel(iso){
    var d = new Date(iso), now = new Date();
    var t = d.toLocaleTimeString('en-GB', {hour:'numeric', minute:'2-digit', hour12:true, timeZone:'Europe/London'}).replace(/\s/g, '').toLowerCase();
    var same = d.toLocaleDateString('en-GB', {timeZone:'Europe/London'}) === now.toLocaleDateString('en-GB', {timeZone:'Europe/London'});
    return same ? 'today at ' + t : d.toLocaleDateString('en-GB', {day:'numeric', month:'short', timeZone:'Europe/London'}) + ' at ' + t;
  }

  function load(i){
    i = i || 0;
    if (i >= DATA.length) return fail();
    fetch(DATA[i] + '?t=' + Math.floor(Date.now()/300000), {cache:'no-store'})
      .then(function(r){ if(!r.ok) throw 0; return r.json(); })
      .then(function(j){ data = j; ready(); })
      .catch(function(){ load(i+1); });
  }
  function fail(){
    $('nr-checked').className = 'nr-checked warn';
    $('nr-checked').lastChild.textContent = 'Rates unavailable right now';
    $('nr-list').innerHTML = '<div class="nr-empty">We could not load today\'s rates. Please refresh in a minute, or check <a href="https://www.alrayanbank.co.uk/savings">Al Rayan</a>, <a href="https://www.gatehousebank.com/personal/savings">Gatehouse</a>, <a href="https://www.blme.com/products-and-services/savings/">BLME</a> and <a href="https://www.raisin.co.uk/">Raisin</a> directly.</div>';
  }
  function ready(){
    var c = $('nr-checked');
    var stale = data.stale_count || 0;
    c.className = 'nr-checked ' + (stale ? 'warn' : 'ok');
    c.lastChild.textContent = 'Rates checked ' + dateLabel(data.checked_at);
    render();
  }

  function eligible(a){
    if (state.amount < a.min) return 'Minimum deposit ' + gbp(a.min);
    if (state.amount > a.max) return 'Maximum deposit ' + gbp(a.max);
    return '';
  }
  function where(a, b){ return esc(a.platform && a.platform !== 'Direct' ? a.platform : b.name.replace(/ Bank( Zurich)?$/,'')); }
  function profit(a){
    var amt = Math.min(state.amount, a.max);
    var years = (a.type === 'fixed' && a.term_months < 12) ? a.term_months/12 : 1;
    return { value: amt * a.rate / 100 * years, label: years < 1 ? 'over ' + a.term_months + ' months' : 'per year' };
  }

  function render(){
    if (!data) return;
    var matching = data.accounts.filter(function(a){
      if (state.type !== 'all' && a.type !== state.type) return false;
      if (state.isa === 'isa' && !a.isa) return false;
      if (state.isa === 'non' && a.isa) return false;
      if (a.type !== 'easy' && a.term_months > state.term) return false;
      return true;
    });
    // The same account sold in more than one place (direct, Raisin, Prosper) shares a
    // 'product' key. Show one card per product: the best version this saver can open
    // leads, and the other places are listed underneath.
    var groups = {}, order = [];
    matching.forEach(function(a){
      var k = a.product || a.id;
      if (!groups[k]){ groups[k] = []; order.push(k); }
      groups[k].push(a);
    });
    var list = [];
    order.forEach(function(k){
      var v = groups[k].slice().sort(function(x, y){
        var ex = eligible(x) ? 1 : 0, ey = eligible(y) ? 1 : 0;
        return (ex - ey) || ((y.id === focusId) - (x.id === focusId)) || (y.rate - x.rate);
      });
      if (state.elig && eligible(v[0]) && !v.some(function(o){ return o.id === focusId; })) return;
      var lead = Object.create(v[0]);
      lead.others = v.slice(1);
      list.push(lead);
    });
    list.sort(function(x, y){
      var ex = eligible(x) ? 1 : 0, ey = eligible(y) ? 1 : 0;
      if (ex !== ey) return ex - ey;
      if (state.sort === 'term') return (x.term_months - y.term_months) || (y.rate - x.rate);
      if (state.sort === 'min') return (x.min - y.min) || (y.rate - x.rate);
      return y.rate - x.rate;
    });

    if (focusId){
      var fi = -1;
      list.forEach(function(a, i){ if (fi < 0 && (a.id === focusId || a.others.some(function(o){ return o.id === focusId; }))) fi = i; });
      if (fi > 0) list.unshift(list.splice(fi, 1)[0]);
      if (fi < 0) focusId = null;
    }
    var openable = list.filter(function(a){ return !eligible(a); });
    var top = openable.length ? openable.slice().sort(function(a,b){ return b.rate - a.rate; })[0] : null;
    // Count every listing, including the same account offered in more than one place.
    var total = list.reduce(function(n, a){ return n + 1 + a.others.filter(function(o){ return !state.elig || !eligible(o); }).length; }, 0);
    $('nr-summary').innerHTML = list.length
      ? '<strong>' + total + ' account' + (total === 1 ? '' : 's') + '</strong> match' + (total === 1 ? 'es' : '') +
        (top ? '. Best rate with ' + gbp(state.amount) + ': <strong>' + top.rate.toFixed(2) + '%</strong>, about <strong>' + gbp(profit(top).value) + '</strong> ' + profit(top).label + '.' : '.')
      : '';
    var extra = [];
    if (state.isa !== 'all') extra.push(state.isa === 'isa' ? 'Cash ISA only' : 'Not ISA');
    if (state.term !== 999) extra.push($('nr-term').options[$('nr-term').selectedIndex].text);
    if (state.sort !== 'rate') extra.push('Sorted by ' + $('nr-sort').options[$('nr-sort').selectedIndex].text.toLowerCase());
    if (!state.elig) extra.push('Showing all');
    $('nr-toggle-sum').textContent = extra.length ? '(' + extra.join(', ') + ')' : '(ISA, term, sort)';
    $('nr-fscs').hidden = state.amount <= 120000;

    if (!list.length){
      $('nr-list').innerHTML = '<div class="nr-empty">No accounts match these filters. Try a longer term, a different account type, or untick "Only show accounts I can open".</div>';
      return;
    }
    var G = window.NisbaGate, locked = G && !G.isOpen() && list.length > G.VISIBLE;
    var shown = locked ? list.slice(0, G.VISIBLE + 3) : (state.showAll ? list : list.slice(0, 12));
    var html = shown.map(function(a, i){
      var b = data.banks[a.bank] || {name: a.bank};
      var why = eligible(a);
      var p = profit(a);
      var best = top && a.id === top.id && state.sort === 'rate';
      var tags = '<span class="nr-tag">' + termLabel(a) + '</span>' +
        (a.isa ? '<span class="nr-tag isa">Cash ISA</span>' : '') +
        '<span class="nr-tag">' + (a.platform && a.platform !== 'Direct' ? 'Via ' + esc(a.platform) : 'Direct with bank') + '</span>' +
        (best ? '<span class="nr-tag best">Top rate</span>' : '');
      var note = '';
      if (a.stale) note = '<span class="nr-stale">Rate last confirmed ' + (a.last_verified ? new Date(a.last_verified).toLocaleDateString('en-GB',{day:'numeric',month:'short'}) : 'recently') + '. Check with the provider.</span>';
      else if (a.checked_by_hand) note = '<span class="nr-stale">Checked by hand on ' + new Date(a.last_verified).toLocaleDateString('en-GB',{day:'numeric',month:'short'}) + '</span>';
      var tease = locked && i >= G.VISIBLE ? ' ng-tease ng-t' + (i - G.VISIBLE + 1) + '" aria-hidden="true' : '';
      var picked = focusId && i === 0;
      if (picked) tags = '<span class="nr-tag pick">You picked this</span>' + tags;
      return '<div class="nr-card' + (why ? ' off' : '') + (best ? ' best' : '') + (picked ? ' pick' : '') + tease + '"' + (picked ? ' id="nr-pick"' : '') + '>' +
        '<div class="nr-logo">' + (b.logo ? '<img loading="lazy" alt="' + esc(b.name) + '" src="' + (/^https?:/.test(b.logo) ? '' : ASSETS) + esc(b.logo) + '">' : '') + '</div>' +
        '<div class="nr-name"><p class="nr-bank">' + esc(b.name) + '</p><p class="nr-acc">' + esc(a.name) + '</p><div class="nr-tags">' + tags + '</div></div>' +
        '<div class="nr-rate"><b>' + a.rate.toFixed(2) + '%</b><span>Expected profit rate (AER)</span>' + note + '</div>' +
        '<div class="nr-profit">' + (why ? '<b>Not available</b><span class="nr-why">' + why + '</span>' : '<b>' + gbp(p.value) + '</b><span>Est. profit ' + p.label + '</span>') +
        '<span class="nr-stale">Min ' + gbp(a.min) + ' · Max ' + gbp(a.max) + '</span></div>' +
        '<a class="nr-cta" href="' + esc(a.link) + '"' + (a.aff_link ? ' data-aff="' + esc(a.aff_link) + '"' : '') + ' target="_blank" rel="noopener nofollow">View at ' + where(a, b) + '</a>' +
        (a.others.length ? '<div class="nr-alt"><span class="nr-alt-h">Also available</span>' + a.others.map(function(o){
          var w = eligible(o);
          return '<a class="nr-alt-o' + (w ? ' off' : '') + '" href="' + esc(o.link) + '"' + (o.aff_link ? ' data-aff="' + esc(o.aff_link) + '"' : '') + ' target="_blank" rel="noopener nofollow">' +
            '<b>' + (o.platform && o.platform !== 'Direct' ? 'Via ' + esc(o.platform) : 'Direct with bank') + '</b> ' + o.rate.toFixed(2) + '%' +
            '<span>' + (w ? w : 'Min ' + gbp(o.min)) + (/\(([^)]+)\)/.test(o.name) ? ' · ' + esc(o.name.match(/\(([^)]+)\)/)[1]) : '') + '</span></a>';
        }).join('') + '</div>' : '') +
      '</div>';
    }).join('');
    if (locked) html += G.html('savings', total, 'matching accounts', 'You are seeing the top ' + G.VISIBLE + '. Pop in your email to see every account that matches, and we will tell you when rates move.');
    else if (list.length > shown.length) html += '<button type="button" class="nr-more" id="nr-more">Show all ' + list.length + ' accounts</button>';
    $('nr-list').innerHTML = html;
    var pk = $('nr-pick');
    if (pk && !focusShown){
      focusShown = true;
      track('nr_from_home', {account: focusId, account_type: state.type, amount: state.amount});
      var r = pk.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) setTimeout(function(){ pk.scrollIntoView({behavior: 'smooth', block: 'center'}); }, 150);
    }
    var more = $('nr-more');
    if (more) more.onclick = function(){ state.showAll = true; track('nr_show_all', {count: list.length}); render(); };
  }

  function seg(id, key, num){
    $(id).addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(this.children, function(x){ x.classList.toggle('on', x === b); });
      state[key] = num ? Number(b.dataset.v) : b.dataset.v; state.showAll = false; focusId = null; render();
      track('nr_filter', {filter: key, value: b.dataset.v});
    });
  }
  $('nr-toggle').addEventListener('click', function(){
    var open = this.getAttribute('aria-expanded') !== 'true';
    this.setAttribute('aria-expanded', open);
    $('nr-extra').hidden = !open;
    track('nr_more_filters', {open: open});
  });
  // Clicks out to a provider, and on the help links under the list.
  $('nr-app').addEventListener('click', function(e){
    var a = e.target.closest('a'); if (!a) return;
    if (a.dataset.nrCta){
      track('nr_help_click', {target: a.dataset.nrCta});
      // Kajabi only wires #two-step links present at page load, so open its pop-up the same way it does.
      var pop = a.dataset.nrCta === 'guide' && document.getElementById('two-step');
      if (pop){
        e.preventDefault();
        pop.classList.add('modal--open', 'show');
        document.body.classList.add('stop-scroll--body');
        document.documentElement.classList.add('stop-scroll--html');
        if (!pop.dataset.nrClose){
          pop.dataset.nrClose = '1';
          pop.addEventListener('click', function(ev){
            if (!ev.target.closest('.close-x') && ev.target.closest('.modal__content')) return;
            pop.classList.remove('modal--open', 'show');
            document.body.classList.remove('stop-scroll--body');
            document.documentElement.classList.remove('stop-scroll--html');
          });
        }
      }
      return;
    }
    var card = a.closest('.nr-card'); if (!card) return;
    var cards = [].slice.call($('nr-list').querySelectorAll('.nr-card'));
    track('nr_provider_click', {
      bank: (card.querySelector('.nr-bank') || {}).textContent || '',
      account: (card.querySelector('.nr-acc') || {}).textContent || '',
      via: a.classList.contains('nr-alt-o') ? 'also_available' : 'main_button',
      link_text: a.textContent.trim().slice(0, 60),
      position: cards.indexOf(card) + 1,
      amount: state.amount,
      account_type: state.type
    });
  });
  // Accounts with an affiliate link: open the account page and the affiliate link together.
  $('nr-list').addEventListener('click', function(e){
    var l = e.target.closest('a[data-aff]'); if (!l) return;
    // The link itself still opens the account page, so nothing is lost if a browser blocks the extra tab.
    window.open(l.getAttribute('data-aff'), '_blank', 'noopener');
  });
  seg('nr-type', 'type'); seg('nr-isa', 'isa');
  function setAmount(v, fromInput){
    state.amount = Math.max(0, Math.min(10000000, v || 0));
    if (!fromInput) $('nr-amount').value = state.amount.toLocaleString('en-GB');
    state.showAll = false; render();
  }
  $('nr-amount').addEventListener('input', function(){
    var raw = this.value.replace(/[^\d]/g, '');
    var n = Number(raw);
    this.value = raw ? n.toLocaleString('en-GB') : '';
    focusId = null;
    setAmount(n, true);
    clearTimeout(amtTimer);
    amtTimer = setTimeout(function(){ track('nr_filter', {filter: 'amount', value: String(state.amount)}); }, 1500);
  });
  $('nr-term').addEventListener('change', function(){ state.term = Number(this.value); state.showAll = false; focusId = null; render(); track('nr_filter', {filter: 'term', value: this.value}); });
  $('nr-sort').addEventListener('change', function(){ state.sort = this.value; focusId = null; render(); track('nr_filter', {filter: 'sort', value: this.value}); });
  $('nr-elig').addEventListener('change', function(){ state.elig = this.checked; state.showAll = false; focusId = null; render(); track('nr_filter', {filter: 'only_openable', value: String(this.checked)}); });
  if (window.NisbaGate) window.NisbaGate.onUnlock(function(){ state.showAll = true; render(); });
  ['nr-type', 'nr-isa'].forEach(function(id){
    var key = id === 'nr-type' ? 'type' : 'isa';
    [].forEach.call($(id).children, function(x){ x.classList.toggle('on', x.dataset.v === state[key]); });
  });
  if (state.term !== 999) $('nr-term').value = String(state.term);
  if (state.isa !== 'all' || state.term !== 999) { $('nr-toggle').setAttribute('aria-expanded', 'true'); $('nr-extra').hidden = false; }
  var startAmt = Number(String(qs.amount || '').replace(/[^\d]/g, ''));
  setAmount(startAmt > 0 ? startAmt : 10000);
  load();
})();
