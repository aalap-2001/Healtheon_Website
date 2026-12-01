"""Browser agent demo: replace the native speed dropdown with a segmented speed control (Dec 1, 2026)."""
import re, html
P = '_build/site.html'; s = open(P).read()
m = re.search(r'(id="agentFrame"[^>]*srcdoc=")([^"]*)(")', s)
raw = m.group(2); d = html.unescape(raw)
assert html.escape(d, quote=True) == raw, 'escape round-trip differs'
def rep(a, b):
    global d
    assert d.count(a) == 1, (a[:70], d.count(a)); d = d.replace(a, b)
rep('<label style="position:absolute;left:-9999px" for="spd-${this.m.id}">Speed</label><select class="speed" id="spd-${this.m.id}" data-a="speed"><option value="0.7">0.7×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2.5">2.5×</option></select>',
    '<div class="speed" role="radiogroup" aria-label="Playback speed">${[0.7, 1, 1.5, 2.5].map(v => `<button type="button" role="radio" aria-checked="${v === 1}" data-spd="${v}">${v}×</button>`).join(\'\')}</div>')
rep("const sp=q('[data-a=\"speed\"]');sp.onchange=()=>{this.speed=+sp.value;this.cursor.style.transitionDuration=(600/this.speed)+'ms'};",
    "const spb=[...this.m.querySelectorAll('[data-spd]')];spb.forEach(b=>b.onclick=()=>{this.speed=+b.dataset.spd;spb.forEach(x=>x.setAttribute('aria-checked',x===b));this.cursor.style.transitionDuration=(600/this.speed)+'ms'});")
rep('.speed{height:40px;border-radius:999px;border:1px solid var(--line);background:var(--card);font:500 13px var(--sans);padding:0 12px;color:var(--ink);cursor:pointer}',
    '.speed{display:flex;align-items:center;gap:2px;height:40px;padding:3px;border-radius:999px;border:1px solid var(--line);background:var(--card)}'
    '.speed button{height:32px;min-width:38px;padding:0 9px;border:0;border-radius:999px;background:transparent;font:600 12.5px var(--sans);color:var(--ink-2);cursor:pointer;transition:background .2s,color .2s}'
    '.speed button:hover{background:var(--sunk);color:var(--ink)}'
    '.speed button[aria-checked="true"]{background:var(--ink);color:var(--card)}'
    '.speed button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}')
s = s[:m.start(2)] + html.escape(d, quote=True) + s[m.end(2):]
open(P, 'w').write(s); print('speed control ok')
# Form dropdowns (applied separately on Dec 1, 2026): darker chevron, muted "Select one", hover border.
