"""Accessibility fixes from the Lighthouse run (Nov 30, 2026)."""
import re
P='_build/site.html'; s=open(P).read()
def rep(a,b,n=None):
    global s
    c=s.count(a); assert c>=1 and (n is None or c==n),(a[:60],c); s=s.replace(a,b)
# footer column labels are not headings
s=re.sub(r'<div class="foot-col"><h5>([^<]+)</h5>', r'<div class="foot-col"><p class="foot-h">\1</p>', s)
rep('.foot-col h5{', '.foot-col .foot-h{', 1)
# definition list rows: the routing note is part of the description
s, n = re.subn(r'</dd><span class="to">(.*?)</span></div>', r'</dd><dd class="to">\1</dd></div>', s); assert n >= 1, n
# mock UI titles inside the appeal example are labels, not document headings
i=s.index('class="appeal'); j=s.index('</section>', i)
blk=s[i:j]; blk=blk.replace('<h4>','<p class="h4">').replace('</h4>','</p>'); s=s[:i]+blk+s[j:]
rep('.appeal .q h4{', '.appeal .q .h4{', 1); rep('.appeal .doc h4{', '.appeal .doc .h4{', 1)
rep('h1,h2,h3,h4{font-weight:600;letter-spacing:-.025em;line-height:1.04}', 'h1,h2,h3,h4,.h4{font-weight:600;letter-spacing:-.025em;line-height:1.04}', 1)
# contrast: small blue text on paper, faded credit line
rep('.article-meta{font-size:14px !important;color:var(--blue) !important;', '.article-meta{font-size:14px !important;color:#1F4BCB !important;', 1)
rep('.article-back a{font-weight:600;color:var(--blue)}', '.article-back a{font-weight:600;color:#1F4BCB}', 1)
rep('font-size:12px;line-height:1.6;color:var(--fg-2);opacity:.75}', 'font-size:12px;line-height:1.6;color:var(--fg-2)}', 1)
open(P,'w').write(s); print('a11y edits ok')
