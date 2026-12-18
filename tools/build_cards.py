"""Writes the static graphic cards into index.html from components/index.json.

The cards carry a still (stills/<id>.jpg) so the page shows every graphic without
JavaScript, which is what brand-kit builders and printouts see. app.js then turns
each card into a live preview. Run from the repo root: python3 tools/build_cards.py
"""
import html
import json
import re

manifest = json.load(open('components/index.json'))
cards = []
for c in manifest['components']:
    e = {k: html.escape(str(v)) for k, v in c.items()}
    ground = '' if c['ground'] == 'none' else c['ground']
    cards.append(
        f'''        <article class="panel comp" id="c-{e['id']}" data-id="{e['id']}">
          <div class="stage"><img class="poster" src="stills/{e['id']}.jpg" alt="Nova {e['name']} graphic, a still frame" width="540" height="960" loading="lazy"><div class="ground {ground}"></div><div class="inner"></div><div class="safe-ov"><div class="t"></div><div class="b"></div></div><div class="label"></div></div>
          <div class="body">
            <div class="row"><h3>{e['name']}</h3><span class="when">{e['when']}</span></div>
            <p class="use">{e['use']}</p>
            <a class="file" href="components/{e['id']}.tsx">{e['id']}.tsx</a>
          </div>
        </article>'''
    )
page = open('index.html').read()
block = '<!-- components:start -->\n' + '\n'.join(cards) + '\n<!-- components:end -->'
page, n = re.subn(r'<!-- components:start -->.*?<!-- components:end -->', lambda m: block, page, flags=re.S)
assert n == 1, 'markers not found'
open('index.html', 'w').write(page)
print(f'{len(cards)} cards written')
