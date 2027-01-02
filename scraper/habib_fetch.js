// Run with javascript_tool on https://www.habibbank.com/gb/our-services/edeposits/hbz-sirat-edeposit/
// after it has loaded (Habib Bank Zurich refuses automated requests, so the page is read in a real browser).
// Reads the HBZ Sirat eDeposit cards a person sees and returns ONE compact line:
//   habib#<months>|<rate>|<min>|<max>;<months>|...
// Paste the returned line, exactly as returned, into a text file for scraper/habib_merge.py.
(() => {
  if (!/hbz-sirat-edeposit/.test(location.pathname)) return 'habib#ERR wrong page ' + location.pathname.slice(0, 60);
  const txt = (document.querySelector('main') || document.body).innerText || '';
  const re = /(\d+)\s*(Months?|Years?)\s*\n\s*(\d+\.\d{1,2})\s*%\s*EPR([\s\S]{0,400}?)(?=\n\s*\d+\s*(?:Months?|Years?)\s*\n|$)/gi;
  const money = (block, label) => {
    const m = block.match(new RegExp(label + '\\s*deposit:?\\s*\\n?\\s*£\\s*([\\d,]+)', 'i'));
    return m ? Number(m[1].replace(/,/g, '')) : '';
  };
  const seen = {};
  let m;
  while ((m = re.exec(txt))) {
    const months = /year/i.test(m[2]) ? Number(m[1]) * 12 : Number(m[1]);
    if (seen[months]) continue;
    seen[months] = [months, Number(m[3]), money(m[4], 'Minimum'), money(m[4], 'Maximum')].join('|');
  }
  const parts = Object.values(seen);
  return parts.length ? 'habib#' + parts.join(';') : 'habib#ERR no rates found';
})()
