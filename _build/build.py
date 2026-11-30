"""Builds the static Healtheon.ai site from _build/site.html.

Every route becomes its own HTML file with its own URL, title, description, canonical,
Open Graph/Twitter tags and structured data, and only its own page content (one H1).

Usage (from the repo root):
    python3 _build/build.py                 # GitHub Pages project URL
    python3 _build/build.py --domain        # when healtheon.ai points at the site

Requires node with playwright (for pre-rendering script-generated sections and the share image).
"""
import re, json, html, sys, os, subprocess, datetime, base64, urllib.parse

DOMAIN = '--domain' in sys.argv
SITE = 'https://healtheon.ai' if DOMAIN else 'https://aalap-2001.github.io'
BASE = '/' if DOMAIN else '/Healtheon_Website/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '_build', 'site.html')
TODAY = datetime.date.today().isoformat()
os.chdir(ROOT)
s = open(SRC).read()

def url(key, sub=''):
    return BASE + ('' if key in ('', 'home') else key) + (('#' + sub) if sub else '')

# ---------------- routes from the page script ----------------
ROUTES = {}
for m in re.finditer(r'^\s*"([a-z0-9-]+)": \{ (.*?) \},?$', s, re.M):
    key, body = m.group(1), m.group(2)
    if 'title:' not in body: continue
    cfg = dict(re.findall(r'(\w+): "((?:[^"\\]|\\.)*)"', body))
    for flag in ('noCta', 'hide2'):
        cfg[flag] = bool(re.search(flag + r': true', body))
    ROUTES[key] = cfg

# ---------------- teammate data (for one page per job) ----------------
i = s.index('const TM = ['); j = s.index('\n  ];', i)
tm_js = s[i + len('const TM = '):j + 4]
TM = json.loads(subprocess.check_output(['node', '-e', f'process.stdout.write(JSON.stringify({tm_js}))']))
TMB = {t['id']: t for t in TM}
JOBS = [
    ('eligibility-verification', 'eva', 'Eligibility verification automation', 'Eligibility verification'),
    ('prior-authorization', 'ari', 'AI prior authorization', 'Prior authorization'),
    ('medical-coding', 'cody', 'Medical coding assistance', 'Medical coding'),
    ('claim-scrubbing', 'clara', 'Claim scrubbing and claims management', 'Claim scrubbing'),
    ('payment-posting', 'remy', 'Payment posting and reconciliation', 'Payment posting'),
    ('denial-management', 'victor', 'Denial management and appeals', 'Denials and appeals'),
]
def lc(x): return x[0].lower() + x[1:]
job_pages = ''
for key, tid, h1, short in JOBS:
    t = TMB[tid]
    does = ''.join(f'<li>{d}</li>' for d in t['does'])
    job_pages += f'''<div class="page" data-page="{key}">
<section class="phero" data-nav="dark">
  <div class="wrap">
    <div>
      <h1>{h1}.</h1>
      <p class="lede">{t['name']}, Healtheon's {lc(t['role'])} teammate, {lc(t['summary'])}</p>
      <div class="acts"><a href="#/contact/demo" class="btn btn-primary">Book a demo</a><a href="#/ai-teammates" class="btn btn-ghost">Meet all six teammates</a></div>
    </div>
    <div class="phero-art job-av" aria-hidden="true"><span class="av" data-av="{tid}"></span></div>
  </div>
</section>
<section class="sec rsc-sec">
  <div class="wrap">
    <div class="cards2">
      <div class="card reveal"><span class="ic" data-i="filesearch"></span><h3>The problem</h3><p>{t['problem']}</p></div>
      <div class="card reveal r2"><span class="ic" data-i="usercheck"></span><h3>Where your team stays in control</h3><p>{t['human']}</p></div>
      <div class="card reveal job-does"><span class="ic" data-i="check"></span><h3>What {t['name']} does</h3><ul>{does}</ul></div>
      <div class="card reveal r2"><span class="ic" data-i="chart"></span><h3>What changes</h3><p>{t['impact']}</p><p class="job-hand"><b>Hand-off:</b> {t['handoff']}</p></div>
    </div>
  </div>
</section>
</div>

'''
    ROUTES[key] = {'title': f'{h1} | Healtheon.ai', 'desc': f"{t['name']}, Healtheon's {lc(t['role'])} AI teammate: {lc(t['summary'])}",
                   'cta': 'Find the pattern. Put a teammate on it.', 'btn': 'Book a demo', 'nav': 'solutions', 'noCta': False, 'hide2': False}

# add the job pages, their routes, footer links and styles to the source before splitting
s = s.replace('<!-- ================= BLOG ================= -->', job_pages + '<!-- ================= BLOG ================= -->', 1)
route_js = ''.join(f'    "{k}": {{ title: "{ROUTES[k]["title"]}", desc: "{ROUTES[k]["desc"]}", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" }},\n' for k, *_ in JOBS)
s = s.replace('    "blog": {', route_js + '    "blog": {', 1)
s = s.replace('      <div class="foot-col"><h5>Resources</h5>',
              '      <div class="foot-col"><h5>Use cases</h5>' + ''.join(f'<a href="#/{k}">{sh}</a>' for k, _, _, sh in JOBS) + '</div>\n      <div class="foot-col"><h5>Resources</h5>', 1)
s = s.replace('.foot-top{display:grid;grid-template-columns:1.4fr repeat(5,1fr);gap:32px}', '.foot-top{display:grid;grid-template-columns:1.3fr repeat(6,1fr);gap:28px}', 1)
s = s.replace('.rsc-h{', '.job-av{display:grid;place-items:center}.job-av .av{width:min(240px,60vw);height:min(240px,60vw);border-radius:50%;box-shadow:0 30px 80px -30px rgba(0,0,0,.6)}\n'
              '.job-does ul{padding-left:20px;display:grid;gap:8px;color:var(--fg-2);font-size:15.5px}\n.job-hand{margin-top:14px}\n.job-hand b{color:var(--fg)}\n.rsc-h{', 1)

# ---------------- pre-rendered script output ----------------
open('_build/.tmp-site.html', 'w').write(s)
subprocess.check_call(['node', '_build/prerender.js', '_build/.tmp-site.html', '_build/.prerendered.json'])
PRE = json.load(open('_build/.prerendered.json'))
for k, v in PRE.items():
    m = re.search(r'(<(\w+)\b[^>]*\bid="%s"[^>]*>)(</\2>)' % re.escape(k), s)
    if m: s = s[:m.start()] + m.group(1) + v + m.group(3) + s[m.end():]
    else: print('warning: container not empty or missing:', k)

# ---------------- head, scripts and shared chrome ----------------
s = re.sub(r'<!--\s*\n\s*HEALTHEON\.AI.*?-->', '<!-- Healtheon.ai. Built from _build/site.html by _build/build.py; edit the source and rebuild. -->', s, count=1, flags=re.S)
s = s.replace("  const $ = (s, c = document) => c.querySelector(s);",
              "  const none = () => { const d = document.createElement('canvas'); d.play = () => Promise.resolve(); d.pause = () => {}; return d; };\n"
              "  const $ = (s, c = document) => c.querySelector(s) || none();", 1)
s = s.replace('    ARIA_URL: "https://ariax.ai/",', f'    ARIA_URL: "https://ariax.ai/",\n    BASE: "{BASE}",', 1)
a = s.index('  /* ================= ROUTER ================= */'); b = s.index('  /* ================= SCROLL LOOP ================= */')
s = s[:a] + '''  /* ================= PAGE ================= */
  const pages = $$('.page');
  let current = pages.length ? pages[0].dataset.page : 'home', firstRoute = true;
  // Old #/ links (bookmarks, shared links) go to the matching page
  if (location.hash.startsWith('#/')) { const [p, sub] = location.hash.slice(2).split('/'); location.replace(CONFIG.BASE + (p && p !== 'home' ? p : '') + (sub ? '#' + sub : '')); }
  const route = () => {
    const cfg = ROUTES[current] || ROUTES.home;
    const cs = $('#ctaSec'); cs.hidden = !!cfg.noCta;
    if (current === 'home') { if (!vidPaused) vid.play().catch(() => {}); } else vid.pause();
    observeAll($('.page.is-active')); observeAll(cs);
    requestAnimationFrame(() => { onScroll(); firstRoute = false; });
  };

''' + s[b:]

first = s.index('<div class="page" data-page="')
cta_i = s.index('<!-- ================= CTA BAND (per page) ================= -->')
starts = [m.start() for m in re.finditer(r'<div class="page" data-page="', s)] + [cta_i]
BLOCKS = {}
for a, b in zip(starts, starts[1:]):
    blk = s[a:b].rstrip()
    blk = re.sub(r'(\s*<!--[^>]*-->)+$', '', blk).rstrip()
    BLOCKS[re.match(r'<div class="page" data-page="([^"]+)"', blk).group(1)] = blk
HEAD, TAIL = s[:first], s[cta_i:]

def rewrite_links(h):
    def r(m):
        p, sub = m.group(1), m.group(2) or ''
        return f'href="{url(p, sub)}"'
    h = re.sub(r'href="#/([a-z0-9-]*)(?:/([a-z0-9-]+))?"', r, h)
    def topic(m):
        tag = m.group(0); t = re.search(r'data-topic="([^"]+)"', tag)
        if not t: return tag
        return re.sub(r'href="([^"#?]*)(#[^"]*)?"', lambda u: f'href="{u.group(1)}?topic={urllib.parse.quote(t.group(1))}{u.group(2) or ""}"', tag, count=1)
    return re.sub(r'<a\b[^>]*data-topic="[^"]*"[^>]*>', topic, h)

LOGO = re.search(r'<img class="logo-img" src="data:image/png;base64,([^"]+)"', s).group(1)
os.makedirs('assets', exist_ok=True)
open('assets/logo.png', 'wb').write(base64.b64decode(LOGO))
ORG = {"@type": "Organization", "@id": SITE + BASE + "#org", "name": "Healtheon.ai", "url": SITE + BASE,
       "logo": SITE + BASE + "assets/logo.png", "email": "contact@healtheon.ai",
       "sameAs": ["https://www.linkedin.com/company/healtheonai/", "https://x.com/healtheonai"]}
PRODUCT = {'revenue-intelligence', 'ai-teammates', 'browser-agents', 'aria'} | {k for k, *_ in JOBS}
POSTS = {k for k in ROUTES if k.startswith('blog-') or k.startswith('article-')}

def strip_tags(x): return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()

def ld_for(key, cfg, blk):
    page_url = SITE + url(key)
    g = [ORG, {"@type": "WebPage", "@id": page_url, "url": page_url, "name": cfg['title'], "description": cfg['desc'], "publisher": {"@id": ORG["@id"]}}]
    if key in POSTS:
        g.append({"@type": "Article", "headline": strip_tags(re.search(r'<h1>(.*?)</h1>', blk).group(1)), "description": cfg['desc'],
                  "mainEntityOfPage": page_url, "author": {"@id": ORG["@id"]}, "publisher": {"@id": ORG["@id"]}, "image": SITE + BASE + "assets/og-image.png"})
    if key in PRODUCT:
        g.append({"@type": "SoftwareApplication", "name": cfg['title'].split(' | ')[0].split(':')[0], "applicationCategory": "BusinessApplication",
                  "operatingSystem": "Web", "description": cfg['desc'], "publisher": {"@id": ORG["@id"]}})
    faqs = re.findall(r'<button class="faq-q"[^>]*>(.*?)<span class="pm"></span></button><div class="faq-a"><div>(.*?)</div></div>', blk, re.S)
    if faqs:
        g.append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": strip_tags(q), "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a_)}} for q, a_ in faqs]})
    return json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False).replace('</', '<\\/')

def esc(x): return html.escape(html.unescape(x), quote=True)

# ---------------- smaller pages: embedded images and the shared script become cacheable files ----------------
import hashlib
os.makedirs('assets/img', exist_ok=True)
_media = {}
def _uri_to_file(m):
    uri = m.group(0)
    if uri not in _media:
        mime, data = re.match(r'data:image/([a-z+]+);base64,(.*)', uri, re.S).groups()
        ext = {'jpeg': 'jpg', 'svg+xml': 'svg'}.get(mime, mime)
        raw = base64.b64decode(data)
        name = f"assets/img/{hashlib.sha1(raw).hexdigest()[:12]}.{ext}"
        open(name, 'wb').write(raw)
        _media[uri] = BASE + name
    return _media[uri]
def externalize(h):
    h = re.sub(r'data:image/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+', _uri_to_file, h)
    def js(m):
        body = m.group(1)
        if len(body) < 2000: return m.group(0)
        name = f"assets/site-{hashlib.sha1(body.encode()).hexdigest()[:12]}.js"
        if not os.path.exists(name): open(name, 'w').write(body)
        return f'<script src="{BASE}{name}"></script>'
    return re.sub(r'<script>(.*?)</script>', js, h, flags=re.S)

written = []
for key, cfg in ROUTES.items():
    if key not in BLOCKS: print('no page for route', key); continue
    blk = BLOCKS[key].replace(f'<div class="page" data-page="{key}">', f'<div class="page is-active" data-page="{key}">', 1)
    head = HEAD
    page_url = SITE + url(key)
    title, desc = esc(cfg['title']), esc(cfg['desc'])
    head = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">\n<link rel="canonical" href="{page_url}">\n'
        f'<meta property="og:type" content="{"article" if key in POSTS else "website"}">\n<meta property="og:site_name" content="Healtheon.ai">\n'
        f'<meta property="og:title" content="{title}">\n<meta property="og:description" content="{desc}">\n<meta property="og:url" content="{page_url}">\n'
        f'<meta property="og:image" content="{SITE + BASE}assets/og-image.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
        f'<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:site" content="@healtheonai">\n<meta name="twitter:title" content="{title}">\n'
        f'<meta name="twitter:description" content="{desc}">\n<meta name="twitter:image" content="{SITE + BASE}assets/og-image.png">\n'
        f'<link rel="icon" type="image/png" href="{BASE}assets/logo.png">\n'
        f'<script type="application/ld+json">{ld_for(key, cfg, blk)}</script>', head, count=1)
    nav = cfg.get('nav', '')
    head = re.sub(r'(data-navlink="([a-z-]+)")', lambda m: m.group(1) + (' aria-current="page"' if m.group(2) == nav else ''), head)
    head = re.sub(r'(data-group="([a-z-]+)")', lambda m: m.group(1) + (' aria-current="page"' if m.group(2) == nav else ''), head)
    tail = TAIL
    if cfg['noCta']: tail = tail.replace('<section class="sec" id="ctaSec"', '<section class="sec" id="ctaSec" hidden', 1)
    else:
        tail = re.sub(r'(id="ctaTitle">).*?(</h2>)', lambda m: m.group(1) + cfg['cta'] + m.group(2), tail, count=1)
        tail = re.sub(r'(id="ctaBtn">).*?(</a>)', lambda m: m.group(1) + cfg['btn'] + m.group(2), tail, count=1)
    out = rewrite_links(head + blk + '\n\n' + tail)
    if key != 'home': out = out.replace(' class="hero-media"', ' class="hero-media"', 1)
    out = externalize(out)
    fn = 'index.html' if key == 'home' else key + '.html'
    open(fn, 'w').write(out); written.append((key, fn, out))

# ---------------- sitemap, robots, 404 ----------------
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{SITE + url(k)}</loc><lastmod>{TODAY}</lastmod></url>\n' for k, *_ in written) + '</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE + BASE}sitemap.xml\n')
if DOMAIN: open('CNAME', 'w').write('healtheon.ai\n')

# ---------------- share image ----------------
og = f'''<!doctype html><html><head><meta charset="utf-8"><style>
body{{margin:0;width:1200px;height:630px;background:#0A1A2B;color:#E9EEF4;font-family:"Instrument Sans",system-ui,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:80px;box-sizing:border-box;
background-image:radial-gradient(60% 70% at 85% 20%,rgba(46,102,246,.35),transparent 60%),radial-gradient(50% 60% at 0% 100%,rgba(14,92,110,.5),transparent 60%)}}
img{{height:64px;filter:brightness(0) invert(1);align-self:flex-start}} h1{{font-size:76px;line-height:1;letter-spacing:-.045em;margin:0;max-width:16ch}} p{{font-size:28px;color:#A9B8C8;margin:0}}
</style></head><body><img src="data:image/png;base64,{LOGO}"><h1>Agentic AI that protects healthcare's earned revenue.</h1><p>AI suggests. Rules decide. People approve.</p></body></html>'''
open('_build/.og.html', 'w').write(og)
subprocess.check_call(['node', '-e', '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
await p.goto('file://'+require('path').resolve('_build/.og.html'));await p.waitForTimeout(300);await p.screenshot({path:'assets/og-image.png'});await b.close()})()'''])
for f in ('_build/.og.html', '_build/.tmp-site.html', '_build/.prerendered.json'):
    os.remove(f)
print('built', len(written), 'pages for', SITE + BASE)
