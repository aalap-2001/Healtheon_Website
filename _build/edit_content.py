"""One-off content and accessibility edits applied to _build/site.html (the page source)."""
import re, html
P = '_build/site.html'
s = open(P).read()

def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (a[:80], c)
    s = s.replace(a, b)

# ---------- 1. Stat counters: real figures in the HTML ----------
rep('data-dec="1">$0B</b>', 'data-dec="1">$25.7B</b>')
rep('data-suffix=" hrs">0</b>', 'data-suffix=" hrs">13 hrs</b>')
rep('data-count="41" data-suffix="%">0%</b>', 'data-count="41" data-suffix="%">41%</b>')
rep('data-count="68" data-suffix="%">0%</b>', 'data-count="68" data-suffix="%">68%</b>')

# ---------- 2. Confirmation message without blanks ----------
rep("<p>Thanks, <span id=\"okName\"></span>. We'll reply to <b id=\"okEmail\"></b> to find a time.</p>",
    "<p id=\"okMsg\">Thanks. We'll reply by email to find a time.</p>")
rep("      $('#okName').textContent = data.firstName.trim(); $('#okEmail').textContent = data.email.trim();",
    "      const okMsg = $('#okMsg'); okMsg.textContent = `Thanks, ${data.firstName.trim()}. We'll reply to `; const okB = document.createElement('b'); okB.textContent = data.email.trim(); okMsg.append(okB, ' to find a time.');")

# ---------- 3. Form: "I'm interested in" topic (founding partners, security questions) ----------
rep('<div class="f full"><label for="msg">Message',
    '<div class="f full"><label for="tp">I\'m interested in</label><select id="tp" name="topic" required><option>A demo</option><option>The founding partner program</option><option>A security question</option><option>Something else</option></select><span class="em">Choose a topic.</span></div>\n          <div class="f full"><label for="msg">Message')
# topic links set the select (and message) on this page; links from other pages pass ?topic=
rep("  $$('[data-topic]').forEach(a => a.addEventListener('click', () => { const m = $('#msg'); if (!m.value.trim()) m.value = a.dataset.topic + '.'; }));",
    "  const setTopic = t => { if (!t) return; const sel = $('#tp'); const o = [...sel.options].find(o => t.toLowerCase().includes(o.text.toLowerCase().replace(/^(a|the) /, '').split(' ')[0])); if (o) sel.value = o.value; };\n"
    "  $$('[data-topic]').forEach(a => a.addEventListener('click', () => setTopic(a.dataset.topic)));\n"
    "  try { setTopic(new URLSearchParams(location.search).get('topic')); } catch (e) {}")
rep('data-topic="Founding partner application"', 'data-topic="Founding partner program"', 2)

# ---------- 4. Form errors tied to fields and announced ----------
rep("    f.classList.toggle('err', !ok); el.setAttribute('aria-invalid', !ok); return ok;",
    "    f.classList.toggle('err', !ok); el.setAttribute('aria-invalid', !ok);\n"
    "    const em = $('.em', f); if (em) { if (!em.id) em.id = (el.id || el.name) + '-err'; em.setAttribute('aria-live', 'polite'); if (ok) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', em.id); }\n"
    "    return ok;")
rep('<div class="form-alert" id="formAlert" role="alert">', '<div class="form-alert" id="formAlert" role="alert" aria-live="assertive">')

# ---------- 5. Hero video: visible pause/play button ----------
rep('      <span class="scroll-cue mono"><i></i>Scroll</span>\n',
    '      <span class="hero-left"><span class="scroll-cue mono"><i></i>Scroll</span><button type="button" class="vid-btn mono" id="vidBtn" aria-pressed="false"><span class="vb-i" aria-hidden="true"></span><span class="vb-t">Pause video</span></button></span>\n')
rep('.scroll-cue{display:flex;align-items:center;gap:10px}',
    '.scroll-cue{display:flex;align-items:center;gap:10px}\n'
    '.hero-left{display:flex;align-items:center;gap:22px}\n'
    '.vid-btn{display:inline-flex;align-items:center;gap:8px;color:inherit;font-size:inherit;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.04);cursor:pointer}\n'
    '.vid-btn:hover{border-color:rgba(255,255,255,.6)}\n'
    '.vid-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}\n'
    '.vb-i{width:10px;height:10px;position:relative}\n'
    '.vb-i::before,.vb-i::after{content:"";position:absolute;top:0;bottom:0;width:3px;background:currentColor;border-radius:1px}\n'
    '.vb-i::before{left:1px}.vb-i::after{right:1px}\n'
    '.vid-btn[aria-pressed="true"] .vb-i::after{display:none}\n'
    '.vid-btn[aria-pressed="true"] .vb-i::before{left:1px;width:0;height:0;background:none;border-style:solid;border-width:5px 0 5px 9px;border-color:transparent transparent transparent currentColor;border-radius:0}')
rep("  if (reduce || (navigator.connection && navigator.connection.saveData)) { vid.removeAttribute('autoplay'); vid.pause(); }",
    "  const noAuto = reduce || !!(navigator.connection && navigator.connection.saveData);\n"
    "  let vidPaused = noAuto;\n"
    "  if (noAuto) { vid.removeAttribute('autoplay'); vid.pause(); }\n"
    "  const vidBtn = $('#vidBtn');\n"
    "  const syncVidBtn = () => { vidBtn.setAttribute('aria-pressed', vidPaused); $('.vb-t', vidBtn).textContent = vidPaused ? 'Play video' : 'Pause video'; };\n"
    "  vidBtn.addEventListener('click', () => { vidPaused = !vidPaused; if (vidPaused) vid.pause(); else vid.play().catch(() => {}); syncVidBtn(); });\n"
    "  syncVidBtn();")
rep("    if (r.page === 'home') { if (!reduce) vid.play().catch(() => {}); } else vid.pause();",
    "    if (r.page === 'home') { if (!vidPaused) vid.play().catch(() => {}); } else vid.pause();")

# ---------- 6. Undated decision record, hosting story ----------
rep('<dd>Revenue Cycle Manager · 14 Nov 2026, 10:42</dd>', '<dd>Revenue Cycle Manager · today, 10:42</dd>')
rep('Runs routines your team has approved on secure virtual machines, within limits you set.',
    'Runs routines your team has approved on secure virtual machines inside your environment, within limits you set.')

# ---------- 7. Case studies: ungated illustrative scenarios ----------
rep('`<button type="button" class="case reveal" data-case="${c.id}">',
    '`<article class="case reveal">')
rep('<span class="get">Get the full case study ${arrow}</span></button>`',
    '<a class="get" href="#/contact/demo" data-topic="A demo">Talk through this scenario ${arrow}</a></article>`')

# ---------- 8. Photos as WebP ----------
s = re.sub(r'assets/photo-(\d+)\.jpg', r'assets/photo-\1.webp', s)

# ---------- 9. Consistent brand in titles ----------
s = re.sub(r'(title: "[^"]*?) \| Healtheon"', r'\1 | Healtheon.ai"', s)
rep('title: "Healtheon | Revenue Intelligence and AI teammates for hospital revenue cycle"',
    'title: "Healtheon.ai | Revenue Intelligence and AI teammates for hospital revenue cycle"')

# ---------- 10. Blog and articles: revenue cycle examples ----------
for a, b in [
 ("Regulated work needs both halves. A credit decision is not a matter of tone. A wash sale is not a style choice. When an agent drafts a loan decision or a trade, someone has to be able to say which rule allowed it.",
  "Revenue cycle work needs both halves. A payer's medical policy is not a matter of tone. An NCCI edit is not a style choice. When an agent drafts a prior authorization request or an appeal, someone has to be able to say which rule allowed it."),
 ("New hires do not get signing authority on day one. They watch, then they draft, then they act on small things while someone checks. ARIA onboards the same way.",
  "A new coder does not submit claims unsupervised on day one. They watch, then they draft, then they work simple encounters while someone checks. ARIA onboards the same way."),
 ("It runs low-risk actions and proposes the rest. A person approves each high-risk action.",
  "It runs low-risk actions, such as an eligibility check, and proposes the rest. A person approves each high-risk action, such as a claim, prior authorization or appeal submission."),
 ("Businesses rarely fit one box. A dental group is also a billing operation, an employer and a landlord. A list forces a choice, and the choice quietly decides which rules you get.",
  "Healthcare organizations rarely fit one box. A multispecialty group may also run an ambulatory surgery center and a lab, each with its own payer rules and edits. A list forces a choice, and the choice quietly decides which rules you get."),
 ("You describe your product, upload documents and connect data. ARIA reads them, works out what kind of business you are, and proposes an agent team with rules and their sources.",
  "You describe your organization, upload payer contracts and policies, and connect your systems. ARIA reads them, works out how your revenue cycle actually runs, and proposes an agent team with rules and their sources."),
 ("Neural networks are good at perception: reading a scanned form, summarising a call, spotting a pattern in a market.",
  "Neural networks are good at perception: reading a scanned referral, summarising a clinical note, spotting a pattern in denials."),
 ("Neuro-symbolic AI combines the two so a system can read like a model and decide like a rulebook.",
  "Neuro-symbolic AI combines the two so a system can read a chart like a model and apply payer rules like a rulebook."),
 ("That shows what experts do. It does not show why. Inverse reinforcement learning works backwards from expert choices to estimate the goal behind them: the trade-offs a senior underwriter or leasing agent makes without writing them down.",
  "That shows what experts do. It does not show why. Inverse reinforcement learning works backwards from expert choices to estimate the goal behind them: the trade-offs a senior denials specialist makes without writing them down, such as which appeals to work first as filing deadlines approach."),
 ("Every enterprise system keeps an event log. Process mining reads those logs and rebuilds how work actually flows, including the path that most often ends well.",
  "Every practice management system and clearinghouse keeps an event log. Process mining reads those logs and rebuilds how claims actually flow, including the path that most often ends in payment."),
 ("Regulated data is hard to move, and for good reason. ARIA is built to leave it in place.",
  "Patient and payer data is hard to move, and for good reason. ARIA is built to leave it in place, in your EHR, practice management and billing systems."),
 ("Because the core is shared and the data stays put, a new domain is a new bundle, not new code. Each new customer and industry starts from a working platform instead of a blank one.",
  "Because the core is shared and the data stays put, a new payer, specialty or workflow is a new bundle of rules, not new code. Each new customer starts from a working platform instead of a blank one."),
 ("Longer reads for the people who run regulated operations and have to sign off on what an AI system does.",
  "Longer reads for the people who run revenue cycle operations and have to sign off on what an AI system does."),
 ("What the term means, and why it matters in regulated work.", "What the term means, and why it matters in revenue cycle work."),
]:
    assert s.count(a) >= 1, a[:60]
    s = s.replace(a, b)

# ---------- 11. Security page: plain-language Healtheon summary first, detail expandable ----------
i = s.index('<!-- ================= SECURITY ================= -->'); j = s.index('<div class="page" data-page="cookies">')
old = s[i:j]
groups = re.findall(r'<h2 class="h-m rsc-h">([^<]+)</h2>\s*<div class="cards3">(.*?)</div>\s*</div>\s*</section>', old, re.S)
assert len(groups) == 3
det = ''
for h, cards in groups:
    items = re.findall(r'<h3>(.*?)</h3><p>(.*?)</p>', cards)
    det += f'        <h3 class="sec-sub">{h}</h3>\n        <ul class="ctl-list">' + ''.join(f'<li><b>{t}</b> {d}</li>' for t, d in items) + '</ul>\n'
summary = [
 ("server", "Where your data lives", "Healtheon runs on ARIA inside your environment: your cloud account, your data center, or an air-gapped network. Your EHR, practice management, billing and payer data stay in the systems where they already live."),
 ("lock", "How patient information is handled", "Agents read only what a task needs, at the moment they need it. Names, dates and other identifiers are replaced with placeholders before any AI model sees the text, and your data is used only to do your work."),
 ("filecheck", "A record of every action", "Each action is saved with the rule it followed, the evidence it used and the person who approved it. Your compliance team can replay any decision exactly as it was made."),
 ("usercheck", "People approve what goes out", "Claim, prior authorization and appeal submissions need explicit approval from your team. Anything outside the limits you set stops and waits for a person, and an operator can halt all submissions at once."),
 ("shield", "Compliance", "Controls are designed to support HIPAA, SOC 2 and GDPR programs and the NIST AI Risk Management Framework. Compliance is confirmed for each deployment, and we will walk your team through the evidence."),
]
sum_cards = '\n'.join(f'      <div class="card reveal{" r"+str(k%3+1) if k%3 else ""}"><span class="ic" data-i="{ic}"></span><h3>{t}</h3><p>{d}</p></div>' for k, (ic, t, d) in enumerate(summary))
host = [("Your cloud", "Deployed in your own cloud account (VPC), managed with your security team."),
        ("On-premise", "Installed in your data center, next to the systems it works with."),
        ("Air-gapped", "Runs with no outside network access. Rule updates are imported as signed bundles.")]
host_cards = '\n'.join(f'      <div class="card reveal{" r"+str(k+1) if k else ""}"><h3>{t}</h3><p>{d}</p></div>' for k, (t, d) in enumerate(host))
new = f'''<!-- ================= SECURITY ================= -->
<div class="page" data-page="security">
<section class="phero" data-nav="dark">
  <div class="wrap">
    <div>
      <h1>Security and governance.</h1>
      <p class="lede">Healtheon keeps your data where it already lives, records every action it takes, and lets nothing leave without the approvals your team sets.</p>
      <div class="acts"><a href="#/contact/demo" class="btn btn-primary" data-topic="A security question">Ask a security question</a><a href="#/contact/demo" class="btn btn-ghost">Book a demo</a></div>
    </div>
    <div class="phero-art" aria-hidden="true"><div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
  </div>
</section>
<section class="sec rsc-sec">
  <div class="wrap">
    <h2 class="h-m rsc-h">In plain terms</h2>
    <div class="cards3">
{sum_cards}
    </div>
  </div>
</section>
<section class="sec rsc-sec" style="background:var(--bg-2)">
  <div class="wrap">
    <h2 class="h-m rsc-h">Hosting options</h2>
    <p class="rsc-intro">Every Healtheon deployment, including browser agents in Managed Automation, runs in one of these places. You choose which.</p>
    <div class="cards3">
{host_cards}
    </div>
  </div>
</section>
<section class="sec rsc-sec">
  <div class="wrap">
    <details class="ctl">
      <summary><span><b>Technical controls for your security team</b><small>How ARIA enforces the above in code: data protection, governance and responsible technology practices.</small></span></summary>
      <div class="ctl-body">
{det}      </div>
    </details>
  </div>
</section>
<section class="sec rsc-talk">
  <div class="wrap">
    <h2 class="h-m">Talk to us about security</h2>
    <p>Send your questionnaire or ask for a walkthrough of our controls with the team that builds them.</p>
    <div class="acts"><a href="#/contact/demo" class="btn btn-primary" data-topic="A security question">Ask a security question</a></div>
  </div>
</section>
</div>

'''
s = s[:i] + new + s[j:]
css = ('.rsc-intro{color:var(--fg-2);font-size:18px;max-width:60ch;margin:-12px 0 32px}\n'
       '.ctl{border:1px solid var(--rule);border-radius:var(--r-l);background:var(--card)}\n'
       '.ctl summary{list-style:none;cursor:pointer;padding:clamp(22px,2.6vw,32px);display:flex;justify-content:space-between;align-items:center;gap:20px}\n'
       '.ctl summary::-webkit-details-marker{display:none}\n'
       '.ctl summary::after{content:"+";font-size:28px;line-height:1;color:var(--blue);transition:transform .3s}\n'
       '.ctl[open] summary::after{transform:rotate(45deg)}\n'
       '.ctl summary b{display:block;font-size:clamp(20px,1.8vw,24px);letter-spacing:-.02em}\n'
       '.ctl summary small{display:block;color:var(--fg-2);font-size:15.5px;margin-top:6px}\n'
       '.ctl-body{padding:0 clamp(22px,2.6vw,32px) clamp(22px,2.6vw,32px)}\n'
       '.sec-sub{font-size:19px;margin:28px 0 12px}\n'
       '.ctl-list{padding-left:20px;display:grid;gap:10px;color:var(--fg-2);font-size:16px}\n'
       '.ctl-list b{color:var(--fg)}\n')
rep('.rsc-h{', css + '.rsc-h{')
rep('desc: "How ARIA keeps customer data in place, controls access, records every agent decision and applies responsible technology practices."',
    'desc: "Where Healtheon keeps your data, how patient information is handled, how every action is recorded, and the hosting options for your deployment."')

# ---------- 12. Privacy: CCPA/CPRA; cookie policy in full ----------
rep('<h2>Children</h2>',
    '<h2>California residents</h2>\n<p>If you live in California, the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), gives you the right to know what personal information we collect and how we use it, to access it, to correct it, to delete it, and to limit the use of sensitive personal information. You also have the right not to be treated differently for using these rights.</p>\n<p>In the past 12 months we collected identifiers (name, work email), professional information (organization, job title, organization type and size) and the content of messages you sent us, from you directly, for the purposes described above. We do not sell or share personal information for cross-context behavioral advertising, and we do not knowingly collect information from anyone under 16. To make a request, email <a href="mailto:contact@healtheon.ai">contact@healtheon.ai</a> with the subject "California privacy request". We will verify your request by confirming your email address, and you may use an authorized agent.</p>\n<h2>Children</h2>')
i = s.index('<div class="page" data-page="cookies">'); j = s.index('</div></section></div>', i) + len('</div></section></div>')
s = s[:i] + '''<div class="page" data-page="cookies"><section class="sec" style="padding-top:clamp(140px,16vw,200px)"><div class="wrap legal"><h1 class="h-l">Cookie policy</h1>
<p>Last updated: November 30, 2026.</p>
<p>This policy explains how the Healtheon.ai website uses cookies and similar browser storage, and how you can control them.</p>
<p><button class="btn btn-ghost btn-sm" data-cookie-settings>Open cookie settings</button></p>
<h2>What we use</h2>
<p><b>Strictly necessary.</b> The site saves your cookie choices in your browser's local storage, under the name hx-consent, so it does not ask again. This is always on because the site needs it to respect your choice. It stays until you clear your browser storage.</p>
<p><b>Preferences.</b> If you allow them, the site may remember settings such as the page you were on and form progress, in your browser only.</p>
<p><b>Analytics.</b> We do not currently run analytics on this site. If we add analytics, it will only run if you allow it here, and we will list the provider in this policy.</p>
<p><b>Marketing.</b> We do not currently use marketing or advertising cookies. If we add them, for example to measure LinkedIn campaigns, they will only run if you allow them, and we will list them in this policy.</p>
<h2>Other providers</h2>
<p>The site loads fonts from Google Fonts. Google receives standard technical information, such as your IP address, when your browser requests the font files. Google Fonts does not set cookies.</p>
<h2>Your choices</h2>
<p>You can change your choices at any time with Cookie settings in the footer, or by clearing your browser storage. Your browser settings can also block cookies and storage, although parts of the site may then not remember your choices.</p>
<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:contact@healtheon.ai">contact@healtheon.ai</a>. See also our <a href="#/privacy">Privacy policy</a>.</p>
</div></section></div>''' + s[j:]
rep('"cookies": { title: "Cookie policy | Healtheon.ai", desc: "How Healtheon.ai uses cookies and how to change your choices.", noCta: true }',
    '"cookies": { title: "Cookie policy | Healtheon.ai", desc: "How the Healtheon.ai website uses cookies and browser storage, and how to change your choices.", noCta: true }')

open(P, 'w').write(s)
print('content edits ok')
