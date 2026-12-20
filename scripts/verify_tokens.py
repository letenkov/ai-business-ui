#!/usr/bin/env python3
"""Check the generated preset CSS, compatibility paths and external theme schema."""
import argparse
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(root / 'tools'))
from abu_theme import PAIRS, lines, load, palette, render, schema

parser = argparse.ArgumentParser()
parser.add_argument('--generate', action='store_true')
args = parser.parse_args()
tokens = load(root / 'src/tokens.json')
themes = tokens['themes']
aliases = tokens['aliases']
if aliases != {'revenue': 'emerald', 'decision-indigo': 'indigo',
               'decision-slate': 'slate', 'decision-plum': 'plum'}:
    raise ValueError('The four compatibility aliases are required')
if (set(aliases) | {'base'}) & set(themes):
    raise ValueError('Reserved preset name')


def sync(path, content):
    if args.generate:
        path.write_text(content, encoding='utf-8')
    if path.read_text(encoding='utf-8') != content:
        raise ValueError(f'Generated file drift: {path}')


files = {'base.css': '.abu-theme {\n' + lines('size', tokens['geometry'])
         + lines('type', tokens['typography']) + '}\n'}
for name, base in {**{name: name for name in themes}, **aliases}.items():
    files[name+'.css'] = render(name, palette(tokens, base, {}))
    print(name, 'PASS', len(PAIRS), 'contrast pairs')

directory = root / 'src/themes'
for name, content in files.items():
    sync(directory / name, content)
if {f.name for f in directory.glob('*.css')} != set(files):
    raise ValueError('Unexpected CSS preset')
sync(root / 'tools/theme.schema.json', json.dumps(schema(tokens), indent=2)+'\n')

css = '\n'.join(files[name] for name in sorted(files))
for preview in (root/'preview/index.html', root/'AI-Business-UI-Theme-Preview.html'):
    text = preview.read_text(encoding='utf-8')
    start = text.index('<style>')+len('<style>')
    end = text.index('*{box-sizing:', start)
    sync(preview, text[:start]+css+'\n'+text[end:])
print('PASS: theme keys, generated CSS, selected contrast pairs. Not a complete accessibility audit.')
