#!/usr/bin/env python3
"""Verify starter tokens; optionally regenerate deterministic CSS."""
import json,re,argparse
from pathlib import Path
p=Path(__file__).resolve().parents[1]
t=json.loads((p/'src/tokens.json').read_text())
arg=argparse.ArgumentParser()
arg.add_argument('--generate',action='store_true')
args=arg.parse_args()
def kebab(k): return re.sub(r'[A-Z]',lambda m:'-'+m[0].lower(),k)
def lines(section, values):
    return ''.join(f'  --abu-{section}-{kebab(k)}: {v};\n' for k,v in values.items())
def sync(name, content):
    f=p/'src/themes'/name
    if args.generate: f.write_text(content)
    assert f.read_text()==content, f'Generated CSS drift: {f}'
def lum(s):
    v=[int(s[i:i+2],16)/255 for i in (1,3,5)]
    return sum(a*b for a,b in zip([x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in v],[.2126,.7152,.0722]))
def contrast(a,b):
    x,y=sorted([lum(a),lum(b)])
    return (y+.05)/(x+.05)
assert t['schemaVersion']==1
sync('base.css','.abu-theme {\n'+lines('size',t['geometry'])+lines('type',t['typography'])+'}\n')
assert set(t['themes']) == {'revenue', 'decision-indigo', 'decision-slate', 'decision-plum'}
status_keys={tone+part for tone in ('success','warning','error','neutral') for part in ('Text','Background')}
status_keys.update({'alertErrorText','alertErrorBackground','alertSuccessText','alertSuccessBackground'})
status_keys.update({'metricWarningBg','metricWarningIcon'})
alpha_keys={'navHover','accountDivider','panelShadow'}
required=status_keys | alpha_keys | set('''background surface text muted border primary primaryHover
    accent sidebar navActive navText focus primarySoft onPrimary onSidebar focusOnDark
    controlBorderStrong secondaryHover emptyIcon metricLabel metricInverseLabel metricInverseIconBg'''.split())
pairs=[('text','surface',4.5),('text','background',4.5),('muted','surface',4.5),('muted','background',4.5),('onPrimary','primary',4.5),('onPrimary','primaryHover',4.5),('onSidebar','sidebar',4.5),('navText','sidebar',4.5),('accent','navActive',4.5),('sidebar','accent',4.5),('successText','successBackground',4.5),('warningText','warningBackground',4.5),('errorText','errorBackground',4.5),('neutralText','neutralBackground',4.5),('focus','surface',3)]
pairs += [('focus','background',3),('focusOnDark','sidebar',3),('focusOnDark','navActive',3),
          ('controlBorderStrong','surface',3),('controlBorderStrong','secondaryHover',3),
          ('sidebar','secondaryHover',4.5),('primary','primarySoft',3)]
pairs += [('alertErrorText','alertErrorBackground',4.5),('alertSuccessText','alertSuccessBackground',4.5),
          ('alertErrorText','surface',4.5),('alertErrorText','background',4.5),
          ('primary','background',4.5),('sidebar','surface',4.5),('emptyIcon','surface',3)]
pairs += [('metricLabel','surface',4.5),('metricInverseLabel','sidebar',4.5),
          ('accent','metricInverseIconBg',3),('metricWarningIcon','metricWarningBg',3)]
for name, colors in t['themes'].items():
    assert set(colors)==required, name
    for key,value in colors.items():
        pattern = r'#[0-9a-fA-F]{8}' if key in alpha_keys else r'#[0-9a-fA-F]{6}'
        assert re.fullmatch(pattern, value), (name, key)
    assert all(colors[k] == t['themes']['revenue'][k] for k in status_keys), name
    sync(name+'.css',f'.abu-theme[data-theme="{name}"] {{\n'+lines('color',colors)+'}\n')
    for a,b,minval in pairs:
        ratio=contrast(colors[a],colors[b])
        assert ratio >= minval, f'{name}: {a}/{b} = {ratio:.2f} < {minval}'
    print(name, 'PASS', len(pairs),'contrast pairs')
# Both standalone previews embed identical generated CSS for offline use.
css='\n'.join(f.read_text() for f in sorted((p/'src/themes').glob('*.css')))
for preview in (p/'preview/index.html', p/'AI-Business-UI-Theme-Preview.html'):
    text=preview.read_text()
    start=text.index('<style>')+len('<style>')
    end=text.index('*{box-sizing:',start)
    if args.generate:
        preview.write_text(text[:start]+css+'\n'+text[end:])
    assert preview.read_text()[start:].startswith(css+'\n'), f'Preview drift: {preview}'
print('PASS: theme keys, generated CSS, selected contrast pairs. Not a complete accessibility audit.')
