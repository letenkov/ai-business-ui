"""Verify the synthetic PNG series with the Python standard library."""
from hashlib import sha256
from pathlib import Path
import json
import struct
import sys
import zlib


def check(ok, label):
    if not ok:
        raise ValueError(label)


def verify_png(path, width):
    data = path.read_bytes()
    check(data.startswith(b'\x89PNG\r\n\x1a\n'), path)
    offset = 8
    compressed = bytearray()
    while offset < len(data):
        size, kind = struct.unpack_from('>I4s', data, offset)
        end = offset + 8 + size
        payload = data[offset+8:end]
        crc, = struct.unpack_from('>I', data, end)
        check(zlib.crc32(kind + payload) == crc, path)
        if kind == b'IHDR':
            w, h, depth, mode, _, _, interlaced = struct.unpack('>IIBBBBB', payload)
            check((w, h, depth, interlaced) == (width, 900, 8, 0) and mode in (2, 6), path)
            stride = 1 + width * (3 if mode == 2 else 4)
        if kind == b'IDAT':
            compressed.extend(payload)
        offset = end + 4
        if kind == b'IEND':
            break
    check(kind == b'IEND' and offset == len(data), path)
    pixels = zlib.decompress(compressed)
    check(len(pixels) == stride * 900 and max(pixels[::stride]) <= 4, path)
    check(len(set(pixels)) > 8, f'Check potentially blank image {path}')
    return sha256(data).hexdigest()


def verify(folder):
    run = json.loads((folder / 'run.json').read_text())
    check(run['gallery'] == sha256((folder.parent / 'gallery.html').read_bytes()).hexdigest(), 'Gallery changed')
    check((run['dpr'], run['locale'], run['timezoneId']) == (1, 'ru-RU', 'Europe/Moscow'), 'Environment')
    scenes = {
        'base': 'login ADMIN ANALYST ANALYST-jobs ANALYST-detail AUDITOR AUDITOR-jobs AUDITOR-detail CONTROLLER CONTROLLER-terms CONTROLLER-detail CONTROLLER-receipt registry calendar lessons draft similar card',
        'extra': 'ANALYST-invalid ANALYST-loading ANALYST-empty ANALYST-blocked ANALYST-403 ANALYST-503 empty loading denied long approved longcard',
    }
    expected = {f'{name}-{w}': (group, w) for group, names in scenes.items()
                for name in names.split() for w in (360, 768, 1440)}
    check(len(run['frames']) == len(expected) == 90, 'Incomplete manifest')
    check({p.stem for p in folder.glob('*.png')} == set(expected), 'Unexpected PNG set')
    for frame in run['frames']:
        name = frame['id']
        group, width = expected.pop(name)
        check((frame['group'], frame['width'], frame['height']) == (group, width, 900), name)
        check(verify_png(folder / (name + '.png'), width) == frame['sha256'], name)
        if frame['scrollWidth'] > width:
            print('Overflow', name, frame['scrollWidth'])
    print('PASS', folder, '90 PNG', run['browser'], run['os'])


if __name__ == '__main__':
    verify(Path(sys.argv[1]))
