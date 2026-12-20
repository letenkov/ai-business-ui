"""Portable theme compiler for AI Business UI. Python 3, no dependencies."""
import argparse
import json
import re
from pathlib import Path

# Preserve the declaration order of the four original palettes.
KEYS = """background surface text muted border
primary primaryHover accent sidebar navActive
navText focus primarySoft successText successBackground
warningText warningBackground errorText errorBackground neutralText
neutralBackground onPrimary onSidebar focusOnDark controlBorderStrong
secondaryHover navHover accountDivider panelShadow alertErrorText
alertErrorBackground alertSuccessText alertSuccessBackground emptyIcon metricLabel
metricInverseLabel metricInverseIconBg metricWarningBg metricWarningIcon""".split()
SEMANTIC = set("""successText successBackground warningText warningBackground errorText errorBackground neutralText neutralBackground alertErrorText alertErrorBackground alertSuccessText alertSuccessBackground metricWarningBg metricWarningIcon""".split())
ALPHA = {'navHover', 'accountDivider', 'panelShadow'}
NAME = r'[a-z][a-z0-9]*(?:-[a-z0-9]+)*'
PAIRS = [
    ('text', 'surface', 4.5),
    ('text', 'background', 4.5),
    ('muted', 'surface', 4.5),
    ('muted', 'background', 4.5),
    ('onPrimary', 'primary', 4.5),
    ('onPrimary', 'primaryHover', 4.5),
    ('onSidebar', 'sidebar', 4.5),
    ('navText', 'sidebar', 4.5),
    ('accent', 'navActive', 4.5),
    ('sidebar', 'accent', 4.5),
    ('successText', 'successBackground', 4.5),
    ('warningText', 'warningBackground', 4.5),
    ('errorText', 'errorBackground', 4.5),
    ('neutralText', 'neutralBackground', 4.5),
    ('focus', 'surface', 3),
    ('focus', 'background', 3),
    ('focusOnDark', 'sidebar', 3),
    ('focusOnDark', 'navActive', 3),
    ('controlBorderStrong', 'surface', 3),
    ('controlBorderStrong', 'secondaryHover', 3),
    ('sidebar', 'secondaryHover', 4.5),
    ('primary', 'primarySoft', 3),
    ('alertErrorText', 'alertErrorBackground', 4.5),
    ('alertSuccessText', 'alertSuccessBackground', 4.5),
    ('alertErrorText', 'surface', 4.5),
    ('alertErrorText', 'background', 4.5),
    ('primary', 'background', 4.5),
    ('sidebar', 'surface', 4.5),
    ('emptyIcon', 'surface', 3),
    ('metricLabel', 'surface', 4.5),
    ('metricInverseLabel', 'sidebar', 4.5),
    ('accent', 'metricInverseIconBg', 3),
    ('metricWarningIcon', 'metricWarningBg', 3),
]


def load(path):
    def unique(entries):
        result = {}
        for key, value in entries:
            if key in result:
                raise ValueError(f'duplicate key: {key}')
            result[key] = value
        return result
    return json.loads(path.read_text(encoding='utf-8'), object_pairs_hook=unique)


def check_keys(obj, expected, context):
    if not isinstance(obj, dict):
        raise ValueError(f'{context}: expected an object')
    diff = set(obj) ^ set(expected)
    if diff:
        raise ValueError(f'{context}: missing or unexpected keys: {sorted(diff)}')


def pattern(key):
    return r'#[a-fA-F0-9]{8}' if key in ALPHA else r'#[a-fA-F0-9]{6}'


def schema(tokens):
    return {
        '$schema': 'https://json-schema.org/draft/2020-12/schema',
        'type': 'object',
        'required': ['schemaVersion', 'name', 'base', 'overrides'],
        'additionalProperties': False,
        'properties': {
            'schemaVersion': {'const': 1},
            'name': {'type': 'string', 'pattern': '^' + NAME + '$', 'maxLength': 64,
                     'not': {'enum': sorted(reserved(tokens))}},
            'base': {'enum': list(tokens['themes'])},
            'overrides': {
                'type': 'object', 'additionalProperties': False,
                'properties': {key: {'type': 'string', 'pattern': '^' + pattern(key) + '$'}
                               for key in KEYS if key not in SEMANTIC},
            },
        },
    }


def reserved(tokens):
    return set(tokens['themes']) | set(tokens['aliases']) | {'base'}


def luminance(color):
    values = [int(color[i:i+2], 16) / 255 for i in (1, 3, 5)]
    linear = [x/12.92 if x <= 0.04045 else ((x+0.055)/1.055)**2.4 for x in values]
    return sum(a*b for a, b in zip(linear, (.2126, .7152, .0722)))


def validate(name, colors):
    check_keys(colors, KEYS, name)
    for key, value in colors.items():
        if not isinstance(value, str) or not re.fullmatch(pattern(key), value):
            raise ValueError(f'{name}.{key}: expected {pattern(key)}')
    for a, b, minimum in PAIRS:
        x, y = sorted([luminance(colors[a]), luminance(colors[b])])
        ratio = (y+.05)/(x+.05)
        if ratio < minimum:
            raise ValueError(f'{name}: contrast {a}/{b} = {ratio:.3f} < {minimum}')


def palette(tokens, base, overrides):
    if type(tokens['schemaVersion']) is not int or tokens['schemaVersion'] != 1:
        raise ValueError('unsupported token schemaVersion')
    if not isinstance(base, str) or base not in tokens['themes']:
        raise ValueError(f'unknown base: {base}')
    brand = tokens['themes'][base]
    check_keys(brand, set(KEYS) - SEMANTIC, base)
    check_keys(tokens['semanticColors'], SEMANTIC, 'semanticColors')
    if not isinstance(overrides, dict):
        raise ValueError('overrides: expected an object')
    for key in overrides:
        if key in SEMANTIC:
            raise ValueError(f'{key}: protected semantic color')
        if key not in brand:
            raise ValueError(f'{key}: unknown color')
    return {**brand, **overrides, **tokens['semanticColors']}


def lines(section, values):
    def kebab(key):
        return re.sub(r'[A-Z]', lambda m: '-'+m[0].lower(), key)
    return ''.join(f'  --abu-{section}-{kebab(k)}: {v};\n' for k, v in values.items())


def render(name, colors):
    if not isinstance(name, str) or len(name) > 64 or not re.fullmatch(NAME, name):
        raise ValueError('invalid theme name')
    validate(name, colors)
    body = lines('color', {key: colors[key] for key in KEYS})
    return f'.abu-theme[data-theme="{name}"] {{\n{body}}}\n'


def compile_theme(tokens, spec):
    check_keys(spec, schema(tokens)['required'], 'theme')
    if type(spec['schemaVersion']) is not int or spec['schemaVersion'] != 1:
        raise ValueError('unsupported schemaVersion')
    name = spec['name']
    if not isinstance(name, str) or name in reserved(tokens):
        raise ValueError('reserved or invalid theme name')
    return render(name, palette(tokens, spec['base'], spec['overrides']))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('input', type=Path)
    parser.add_argument('output', type=Path, nargs='?', help='omit to validate only')
    args = parser.parse_args()
    try:
        root = Path(__file__).resolve().parents[1]
        tokens = load(root / 'dist/tokens.json')
        output = compile_theme(tokens, load(args.input))
        if args.output:
            if args.output.resolve() == args.input.resolve() or args.output.suffix != '.css':
                raise ValueError('choose a separate .css output file')
            args.output.write_text(output, encoding='utf-8')
        print(f'PASS: {len(KEYS)} colors, {len(PAIRS)} contrast pairs')
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
