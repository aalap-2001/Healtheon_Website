"""Removes the hero video Pause/Play button from the homepage (Dec 2, 2026, at the user's request)."""
import re
P = '_build/site.html'; s = open(P).read()
n0 = len(s)
s, n = re.subn(r'      <span class="hero-left"><span class="scroll-cue mono"><i></i>Scroll</span><button type="button" class="vid-btn mono" id="vidBtn".*?</button></span>\n',
               '      <span class="scroll-cue mono"><i></i>Scroll</span>\n', s, flags=re.S); assert n == 1, n
s, n = re.subn(r'\.hero-left\{[^}]*\}\n(\.vid-btn[^\n]*\n|\.vb-i[^\n]*\n)+', '', s); assert n == 1, n
s, n = re.subn(r"  const vidBtn = \$\('#vidBtn'\);\n  const syncVidBtn = .*?\n  vidBtn\.addEventListener\(.*?\n  syncVidBtn\(\);\n", '', s, flags=re.S); assert n == 1, n
assert 'vidBtn' not in s and 'vid-btn' not in s and 'vb-i' not in s
open(P, 'w').write(s); print('removed', n0 - len(s), 'chars')
