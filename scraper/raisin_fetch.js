// Run with javascript_tool on a raisin.com/en-gb/bank/<slug>/ page after it has loaded.
// Reads the page's own __NEXT_DATA__ (what a person sees) and returns ONE compact line:
//   <slug>#PID|rate|type|months|noticeDays|min|max|name;PID|...
// Paste each returned line, exactly as returned, into a text file for scraper/raisin_merge.py.
(() => {
  const slug = (location.pathname.match(/\/bank\/([^/]+)/) || [])[1] || 'unknown';
  const el = document.getElementById('__NEXT_DATA__');
  if (!el) return slug + '#ERR no __NEXT_DATA__';
  let offers;
  try { offers = JSON.parse(el.textContent).props.pageProps.bankPage.bank_offers; }
  catch (e) { return slug + '#ERR ' + String(e).slice(0, 60); }
  if (!offers) return slug + '#ERR no bank_offers';
  if (!Array.isArray(offers)) offers = Object.values(offers);
  const clean = s => String(s == null ? '' : s).replace(/[|;#\n]/g, ' ').trim();
  const days = np => {
    if (np == null) return '';
    if (typeof np === 'number') return np;
    const s = JSON.stringify(np);
    const d = s.match(/"(?:days?|value|amount)"\s*:\s*(\d+)/i) || s.match(/(\d+)/);
    const unitMonths = /month/i.test(s) && !/day/i.test(s);
    return d ? (unitMonths ? Number(d[1]) * 30 : Number(d[1])) : '';
  };
  const num = v => {
    if (v == null) return '';
    if (typeof v === 'number') return v;
    const m = JSON.stringify(v).match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : '';
  };
  const parts = offers.map(o => {
    const c = o.conditions || {};
    c.minimum_balance = num(c.minimum_balance);
    c.maximum_balance = num(c.maximum_balance);
    return [
      clean(o.id || o.product_id).toUpperCase(),
      (o.interest_rates || {}).interest_rate_effective,
      clean(o.product_type),
      (o.term_normalized || {}).months ?? '',
      days((c.termination || {}).notice_period),
      c.minimum_balance ?? '',
      c.maximum_balance ?? '',
      clean((o.display || {}).product_name).slice(0, 50),
    ].join('|');
  });
  return slug + '#' + parts.join(';');
})()
