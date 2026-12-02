import sys,json,re
from pathlib import Path
from urllib.parse import urljoin
import pymupdf as fitz
from lxml import html
base=Path(sys.argv[1]); sys.argv=sys.argv[1:]
for mf in sorted(base.glob('*.json')):
 if sys.argv[1:] and not any(mf.stem.startswith(k) for k in sys.argv[1:]): continue
 m=json.loads(mf.read_text(encoding='utf-8-sig'))
 if not isinstance(m,dict) or 'extension' not in m or m['key'].startswith('index-'): continue
 f=mf.with_suffix('.'+m['extension'])
 if m['extension']=='pdf':
  with fitz.open(f) as d:
   pages=[p.get_text(sort=False) for p in d]
   links=[{'page':p.number+1,'url':l['uri']} for p in d for l in p.get_links() if l.get('uri')]
   layout=[p.get_text(sort=True) for p in d]
  f.with_suffix('.layout').write_text('\f'.join(layout),encoding='utf-8')
 else:
  tree=html.fromstring(f.read_bytes(),parser=html.HTMLParser(encoding='utf-8'))
  for e in tree.xpath('//script|//style|//noscript|//svg|//nav|//form|//*[@id="wm-ipp-base"]|//*[@id="wm-ipp-print"]'):
   e.drop_tree()
  # Retain card heading/date and body while excluding unrelated recommendations.
  selected=tree.xpath('//main')
  if m['key']=='gdm-paligemma': selected=tree.xpath('//devsite-article')
  root=selected[0] if selected else tree
  links=[{'url':urljoin(m['finalUrl'],a.attrib['href']),'label':' '.join(a.text_content().split())} for a in root.xpath('.//a[@href]')]
  parts=[' '.join(e.text_content().split()) for e in root.xpath('.//*[contains(@class,"cover__text--eyebrow")]')]
  for e in root.iter():
   if e.tag in {'h1','h2','h3','h4','h5','h6','p','li','tr','time','dt','dd'} and not any(a.tag in {'tr','li','p'} for a in e.iterancestors()):
    s=' '.join(' '.join(e.itertext()).split())
    if s == 'Latest model cards': break
    if s: parts.append(('#'*(int(e.tag[1]))+' '+s) if re.fullmatch('h[1-6]',e.tag) else s)
  pages=['\n'.join(parts)]
  if m['key']=='gdm-paligemma':
   for e in root.xpath('//*[contains(@class,"last-updated")]'):
    pages[0]+='\n'+' '.join(e.text_content().split())
 f.with_suffix('.txt').write_text('\f'.join(pages),encoding='utf-8')
 f.with_suffix('.links').write_text(json.dumps(links,ensure_ascii=False),encoding='utf-8')
