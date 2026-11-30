"""Rewrites the Security page's technical controls in plain Healtheon language (Nov 30, 2026)."""
import re, html
P = '_build/site.html'; s = open(P).read(); E = lambda t: html.escape(t, quote=False)
G = [
 ("Data protection", [
  ("Runs in your environment.", "Your cloud account, your data center or an air-gapped network. Rule updates can be installed without any outside network connection."),
  ("Each organization's data is kept apart.", "Every record is tagged with the organization and case it belongs to, and the database refuses any request without the right permissions, so one customer can never see another's data."),
  ("Identifiers removed before AI reads anything.", "A single secure gateway is the only route to an AI model. Names, dates and other identifiers reach it as placeholders."),
  ("Your data is used only for your work.", "Teammates read records at the moment a task needs them, inside your environment."),
  ("Passwords and keys stay in a secure vault.", "Connections to your systems store references, not credentials. The credentials are fetched only at the moment they are used."),
  ("Information can be erased on schedule.", "Each patient's information is protected with its own key. Destroying that key at the end of your retention period makes the text unreadable, while the record that an action took place remains."),
 ]),
 ("Governance", [
  ("AI suggests, rules decide.", "Permissions, data separation, rule checks, approvals and anything sent outside are handled by fixed code, never by an AI model."),
  ("Teammates have limited access.", "A teammate can ask to use a tool or take an action. It cannot reach your systems, the internet or an AI model directly."),
  ("Nothing goes out without approval on record.", "No claim, prior authorization or appeal is submitted without a recorded approval from your team."),
  ("Every decision can be replayed.", "Each decision is saved with its facts, scores, thresholds, the rules it cited and the rule version, in a record that cannot be edited."),
  ("Rules change only after review.", "A new or changed rule needs sign-off from more than one role before it goes live, and rule packages are checked for tampering."),
  ("A stop switch.", "An authorized person can stop all new submissions at once. Teammates can still read and draft while stopped."),
  ("A watchdog.", "What was sent is compared with what was approved. Any mismatch is raised as an incident."),
 ]),
 ("Responsible AI practices", [
  ("Layered safeguards.", "Six separate layers of checks, each one tested, sit between a teammate's suggestion and anything leaving your organization."),
  ("Explainable decisions.", "Every result shows the facts, scores, thresholds and payer or policy rule that produced it."),
  ("People stay accountable.", "Every approval names the person who gave it."),
  ("Compliance programs.", "Controls are designed to support HIPAA, SOC 2 and GDPR programs and the NIST AI Risk Management Framework. Compliance is confirmed for each deployment."),
 ]),
]
det = ''.join(f'        <h3 class="sec-sub">{h}</h3>\n        <ul class="ctl-list">' + ''.join(f'<li><b>{E(t)}</b> {E(d)}</li>' for t, d in items) + '</ul>\n' for h, items in G)
a = s.index('<div class="ctl-body">\n') + len('<div class="ctl-body">\n'); b = s.index('      </div>\n    </details>', a)
s = s[:a] + det + s[b:]
s = s.replace('<small>How ARIA enforces the above in code: data protection, governance and responsible technology practices.</small>',
              '<small>How Healtheon enforces the above: data protection, governance and responsible AI practices.</small>')
s = s.replace('Rule updates are imported as signed bundles.', 'Rule updates are installed from signed, verified packages.')
blk = s[s.index('<div class="page" data-page="security">'):s.index('<div class="page" data-page="cookies">')]
for w in ['decision_id', 'Vault', 'Gate', 'Sentinel', 'row-level', 'MCP', 'bundle', 'ARIA enforces', 'critic agent']:
    assert w not in blk, w
open(P, 'w').write(s); print('security rewritten')
