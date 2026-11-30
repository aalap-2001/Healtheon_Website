"""Replaces the six Resources posts with revenue cycle posts written for Healtheon (Nov 30, 2026)."""
import re, html, math
P = '_build/site.html'
s = open(P).read()
E = lambda t: html.escape(t, quote=False)
ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'

POSTS = [
 dict(old='blog-leibniz', slug='blog-payer-rules-in-code', kind='Blog',
  title='Payer rules belong in code, not in a prompt',
  sub='Why every action a Healtheon teammate proposes is checked against a cited rule before your team sees it.',
  body=[
   ('p', "Language models are good at reading the messy parts of the revenue cycle: a scanned referral, a clinical note, a remittance with a vague remark code. They are not good at remembering, every single time, which payer requires which document, which code pairs an NCCI edit blocks, or how many days are left to file an appeal."),
   ('p', "That second half is not a matter of judgment. A payer's medical policy is not a matter of tone, and an NCCI edit is not a style choice. When a teammate drafts a prior authorization request or an appeal, someone has to be able to say which rule allowed it."),
   ('h2', 'Rules as checks, not suggestions'),
   ('p', "Many AI tools put payer rules in the prompt and hope the model follows them. Healtheon does the opposite. The model reads the record and proposes the next step. Then plain code checks that proposal against the rules that apply: payer policy, coding edits, filing limits and your own internal policies. Each rule is stored with its source and version. If the proposal fails a check, it stops, and the reason is recorded."),
   ('q', 'AI suggests. Rules decide. People approve.'),
   ('h2', 'What changes for your team'),
   ('ul', [('Reviewers', 'stop reading every draft line by line looking for mistakes. They see which rules were checked and which one, if any, stopped the work.'),
           ('Compliance and audit teams', 'can inspect the rule itself and the evidence it used, instead of asking how the AI decided.'),
           ('When a payer changes its policy,', 'the rule is updated and reviewed. Nothing has to be retrained.')]),
   ('p', "Claim, prior authorization and appeal submissions still go to a person for approval. The checks make sure that what reaches them is complete and defensible."),
  ]),
 dict(old='blog-steps', slug='blog-assist-mode-first', kind='Blog',
  title='Why every customer starts in Assist Mode',
  sub='Trust is earned in steps, and the steps are worth designing.',
  body=[
   ('p', "A new coder does not submit claims unsupervised on day one. They watch, then they draft, then they work simple encounters while someone checks. Healtheon's AI teammates start the same way."),
   ('h2', 'Three steps'),
   ('ul', [('Shadow.', 'The teammate works alongside your staff and drafts what it would do. Nothing is sent. You compare its drafts with what your team actually did.'),
           ('Assist Mode.', 'The teammate prepares the work, such as an eligibility check, a prior authorization packet or an appeal letter, and a person on your team reviews and approves each action before anything leaves.'),
           ('Managed Automation.', 'The teammate runs routines your team has already approved, within limits you set. Claim, prior authorization and appeal submissions still need explicit approval, and anything outside the limits stops and waits for a person.')]),
   ('h2', 'What moves a teammate forward'),
   ('p', "Not a calendar. A teammate earns more responsibility on a task when its record shows it: how often its drafts were approved without changes, how often it passed every rule check, and whether it escalated the right cases. All of that is in the decision record your team can review."),
   ('p', "The limits never widen on their own. A person on your team widens them, one type of action at a time, and that change is recorded too."),
  ]),
 dict(old='blog-no-dropdowns', slug='blog-no-specialty-dropdowns', kind='Blog',
  title="We don't ask you to pick your specialty from a list",
  sub='A small product decision that changed how we set up every customer.',
  body=[
   ('p', "Most revenue cycle software starts setup with a dropdown: hospital, physician group, specialty practice. We removed it."),
   ('p', "Healthcare organizations rarely fit one box. A multispecialty group may also run an ambulatory surgery center and a lab, each with its own payers, fee schedules and edits. A hospital may bill professional and facility claims side by side. A dropdown forces a choice, and that choice quietly decides which rules you get."),
   ('h2', 'What we do instead'),
   ('p', "You tell us how your organization works, share your payer contracts and policies, and connect your EHR, practice management and billing systems. Healtheon reads them, works out how your revenue cycle actually runs, and proposes which teammates to start with and which rules they should follow, each with its source."),
   ('p', "A person on your team reviews every proposal before anything goes live. It is more work for us at the start. It means far less guessing for you later."),
  ]),
 dict(old='article-neuro-symbolic', slug='article-neuro-symbolic-ai-rcm', kind='Article',
  title='Neuro-symbolic AI, explained for revenue cycle leaders',
  sub='What the term means, and why it matters when a payer or auditor asks how a decision was made.',
  body=[
   ('p', "Neural networks, the technology behind language models, are good at perception: reading a scanned referral, summarizing a clinical note, spotting a pattern in a month of denials. Symbolic systems are good at rules: if this, then that, every time. Neuro-symbolic AI combines the two, so a system can read a chart like a person and apply payer rules like a rulebook."),
   ('h2', 'A grey box, not a black box'),
   ('p', "With a model alone, you see what it did but not why. Healtheon separates the steps. Take a prior authorization for an MRI:"),
   ('ul', [(None, 'The model reads the chart and pulls out the facts that matter, such as diagnosis, prior treatment and how long symptoms have lasted, each with how confident it is.'),
           (None, "Those facts are scored against the payer's criteria."),
           (None, 'A threshold turns each score into met, not met, or not enough evidence. Not enough evidence goes to a person.'),
           (None, "Fixed rules, each tied to the payer's published policy, return the result.")]),
   ('p', "The model's output never feeds the rules directly. Your team can see every fact, score, threshold and rule behind the request before approving it."),
   ('h2', 'A memory you can replay'),
   ('p', "Rules are not enough without context. Healtheon keeps the facts behind each decision with their source and the date they were known, so when a denial comes back months later you can see exactly what the system knew when the claim went out."),
   ('h2', 'What to ask any AI vendor'),
   ('ul', [(None, 'Can you show me the rule that allowed this claim or request?'), (None, 'What happens when a payer changes its policy?'),
           (None, 'Where does our patient data live while the AI reads it?'), (None, 'Who approved this submission, and where is that recorded?')]),
  ]),
 dict(old='article-process', slug='article-denial-specialists', kind='Article',
  title='Learning why your best denial specialists decide the way they do',
  sub='Process mining and inverse reinforcement learning, in plain terms.',
  body=[
   ('p', "Your practice management system and clearinghouse already record every step a claim takes: submitted, rejected, corrected, denied, appealed, paid. Process mining reads those logs and rebuilds how claims actually flow through your organization, including the path that most often ends in payment."),
   ('p', "That shows what your best people do. It does not show why. Your most experienced denial specialist makes trade-offs nobody wrote down: which appeals to work first as filing deadlines approach, when a resubmission beats an appeal, which payer needs a phone call instead of a portal message. Inverse reinforcement learning works backwards from those choices to estimate the priorities behind them."),
   ('h2', 'From insight to the work itself'),
   ('p', "What comes out is a proposed workflow for your teammates, with human checkpoints wherever your policies require them. Each suggested change waits for a person on your team to approve it. Approved changes are applied and recorded."),
   ('p', "The result is a team of AI teammates that works toward the same goals as your best specialists, such as fewer write-offs and faster cash, inside the limits you set."),
  ]),
 dict(old='article-federated', slug='article-data-stays-in-your-ehr', kind='Article',
  title='Your patient data stays where it already lives',
  sub='How Healtheon reads your EHR, practice management and billing systems without copying them.',
  body=[
   ('p', "Patient and payer data is hard to move, and for good reason. Every copy is one more thing to secure, reconcile and explain to your compliance team. Healtheon is built to leave your data where it is."),
   ('h2', 'Connections your team controls'),
   ('p', "Each connection to your EHR, practice management system, clearinghouse or payer portal is set up with your IT team and uses credentials kept in a secure vault, never inside the AI. A teammate can only use the connections it has been given, and every time it reads a record, that access is logged."),
   ('h2', 'Read when needed, inside your environment'),
   ('p', "Teammates read what a task needs at the moment they need it, inside your environment: your cloud account, your data center or an air-gapped network. Names, dates and other identifiers are replaced with placeholders before any AI model sees the text. Compliance becomes part of how the system is built, not just a promise in a policy."),
   ('h2', 'Faster to add the next workflow'),
   ('p', "Because the core stays the same and your data stays put, adding a new payer, specialty or workflow means adding the rules for it, not rebuilding the integration. Each new piece of work starts from a platform that is already running."),
  ]),
]

def words(p): return sum(len(re.sub(r'<[^>]+>', ' ', (v if isinstance(v, str) else ' '.join((b or '') + ' ' + t for b, t in v))).split()) for _, v in p['body']) + len(p['title'].split()) + len(p['sub'].split())
for p in POSTS: p['read'] = f"{max(2, math.ceil(words(p) / 200))} minute read"

def body_html(body):
    out = []
    for k, v in body:
        if k == 'p': out.append(f'      <p>{E(v)}</p>')
        elif k == 'h2': out.append(f'      <h2>{E(v)}</h2>')
        elif k == 'q': out.append(f'      <blockquote>{E(v)}</blockquote>')
        elif k == 'ul': out.append('      <ul>' + ''.join(f'<li>{"<b>"+E(b)+"</b> " if b else ""}{E(t)}</li>' for b, t in v) + '</ul>')
    return '\n'.join(out)

for p in POSTS:
    back, label = ('blog', 'All blog posts') if p['kind'] == 'Blog' else ('articles', 'All articles')
    a = s.index(f'<div class="page" data-page="{p["old"]}">')
    b = s.index('\n</div>\n', a) + len('\n</div>\n')
    block = f'''<div class="page" data-page="{p['slug']}">
<section class="phero" data-nav="dark">
  <div class="wrap">
    <div>
      <h1>{E(p['title'])}</h1>
      <p class="lede">{E(p['sub'])}</p>
    </div>
    <div class="phero-art" aria-hidden="true"><div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
  </div>
</section>
<section class="sec rsc-post">
  <div class="wrap">
    <article class="article">
      <p class="article-meta">{p['kind']} · {p['read']}</p>
{body_html(p['body'])}
      <p class="article-back"><a href="#/{back}">← {label}</a></p>
    </article>
  </div>
</section>
</div>
'''
    s = s[:a] + block + s[b:]
    # listing card
    s, n = re.subn(r'<a class="card hov reveal([^"]*)" href="#/%s">.*?</a>(?=\n)' % re.escape(p['old']),
                   lambda m: f'<a class="card hov reveal{m.group(1)}" href="#/{p["slug"]}"><span class="n">{p["read"]}</span><h3>{E(p["title"])}</h3><p>{E(p["sub"])}</p><span class="link">Read more {ARROW}</span></a>', s, count=1, flags=re.S)
    assert n == 1, p['old']
    # route
    t = p['title'].replace('"', '\\"'); d = p['sub'].replace('"', '\\"')
    s, n = re.subn(r'    "%s": \{ title: "[^"]*", desc: "[^"]*",' % re.escape(p['old']), f'    "{p["slug"]}": {{ title: "{t} | Healtheon.ai", desc: "{d}",', s, count=1)
    assert n == 1, p['old']

# listing headers
s = s.replace('<h1>Notes from the team.</h1>\n      <p class="lede">Short pieces on the choices behind the product: why models suggest and plain code decides, why autonomy is earned and why we left things out.</p>',
              '<h1>Notes from the team.</h1>\n      <p class="lede">Short pieces on how Healtheon\'s AI teammates are built and why: rules you can check, responsibility earned in steps, and setup that fits how your revenue cycle really runs.</p>')
s = s.replace('<h1>Neuro-symbolic AI for operators.</h1>', '<h1>Longer reads for revenue cycle leaders.</h1>')
s = s.replace('"blog": { title: "Blog: notes from the team | Healtheon.ai", desc: "Short pieces on the choices behind the product: why models suggest and plain code decides, why autonomy is earned and why we left things out."',
              '"blog": { title: "Blog: notes from the team | Healtheon.ai", desc: "Short pieces on how Healtheon\'s AI teammates are built and why: rules you can check, responsibility earned in steps, and setup that fits how your revenue cycle really runs."')
s = s.replace('"articles": { title: "Articles: neuro-symbolic AI for operators | Healtheon.ai"', '"articles": { title: "Articles for revenue cycle leaders | Healtheon.ai"')
s = s.replace('<span>Notes from the team on building ARIA</span>', '<span>Notes on how our AI teammates work</span>')
s = s.replace('<span>Longer reads on neuro-symbolic AI</span>', '<span>Longer reads for revenue cycle leaders</span>')
if '.article-meta{' not in s:
    s = s.replace('.article-back{', '.article-meta{font-size:14px !important;color:var(--blue) !important;margin-bottom:22px}\n.article-back{', 1)
assert 'Leibniz' not in s and 'leasing' not in s and 'underwriter' not in s
open(P, 'w').write(s)
open('_build/.redirects.txt', 'w').write('\n'.join(f"{p['old']} {p['slug']}" for p in POSTS))
for p in POSTS: print(p['slug'], p['read'])
