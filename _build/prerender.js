// Renders _build/site.html in a headless browser and saves the HTML that the page's
// script generates (teammate explorer, problems, case studies, audiences, matrix, stages),
// so the static pages ship that text in their markup.
// Usage: node _build/prerender.js _build/site.html _build/prerendered.json
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const IDS = ['tmList', 'tmDetail', 'tmCaption', 'probTabs', 'probGrid', 'cases', 'audTabs', 'audPanels', 'matrix', 'stagePick', 'stageOut', 'strip'];
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
  await p.route(/^https?:/, r => r.abort());
  await p.goto('file://' + path.resolve(src) + '#/', { waitUntil: 'domcontentloaded' });
  const res = await p.evaluate(ids => {
    const o = {};
    for (const id of ids) {
      const el = document.getElementById(id); if (!el) continue;
      const c = el.cloneNode(true);
      c.querySelectorAll('.in').forEach(n => n.classList.remove('in'));
      o[id] = c.innerHTML;
    }
    return o;
  }, IDS);
  fs.writeFileSync(out, JSON.stringify(res));
  console.log('prerendered', Object.keys(res).join(', '));
  await b.close();
})();
