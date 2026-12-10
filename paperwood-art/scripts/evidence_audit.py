#!/usr/bin/env python3
"""Local file-bound review checks and visual diagnostics; not an art judge."""
import argparse
import hashlib
import io
import json
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps, ImageStat


def sha(data):
    return hashlib.sha256(data).hexdigest()


def audit(brief_path, record_path):
    raw = brief_path.read_bytes()
    brief = json.loads(raw)
    record = json.loads(record_path.read_bytes())
    ids = brief['assets']
    req = brief['requirements']
    if not ids or len(set(ids)) != len(ids) or not req or len({q['id'] for q in req}) != len(req):
        raise ValueError('unique asset and requirement IDs required')
    for q in req:
        scope = q.get('assetIds')
        if scope is not None and (not isinstance(scope, list) or not scope or len(set(scope)) != len(scope) or not set(scope).issubset(ids)):
            raise ValueError('invalid requirement asset scope')
    for aid, spec in brief.get('outputSpecs', {}).items():
        minimum = spec.get('minPixels')
        if aid not in ids or (minimum is not None and (not isinstance(minimum, list) or len(minimum) != 2 or any(type(v) is not int or v <= 0 for v in minimum))):
            raise ValueError('invalid locked output specification')
        art_min = spec.get('minArtPixels')
        if art_min is not None and (spec.get('transparent') is not True or not isinstance(art_min, list) or len(art_min) != 2 or any(type(v) is not int or v <= 0 for v in art_min)):
            raise ValueError('minArtPixels needs transparent sprite and two positive integers')
        if type(spec.get('padding', 0)) is not int or spec.get('padding', 0) < 0:
            raise ValueError('invalid locked padding')
    errors = []
    if record.get('briefSha256') != sha(raw):
        errors.append('brief bytes changed or not bound')
    outputs = record.get('outputs', [])
    if sorted(o['id'] for o in outputs) != sorted(ids):
        errors.append('output IDs missing, extra or duplicated')
    seen = set()
    results = []
    for o in outputs:
        p = Path(o['file'])
        if not p.is_absolute():
            p = record_path.parent / p
        row = {'id': o['id'], 'errors': []}
        if not p.is_file():
            row['errors'].append('file missing')
        else:
            data = p.read_bytes()
            actual = sha(data)
            row['sha256'] = actual
            if actual != o.get('sha256'):
                row['errors'].append('candidate SHA mismatch')
            if actual in seen:
                row['errors'].append('duplicate output bytes')
            seen.add(actual)
            with Image.open(io.BytesIO(data)) as im:
                im.load()
                row['size'] = list(im.size)
                spec = brief.get('outputSpecs', {}).get(o['id'], {})
                minimum = spec.get('minPixels')
                if minimum and any(a < b for a, b in zip(im.size, minimum)):
                    row['errors'].append('native size below locked minimum')
                if spec.get('format') and im.format != spec['format']:
                    row['errors'].append('wrong format')
                if spec.get('transparent') is True:
                    a = im.convert('RGBA').getchannel('A')
                    hist = a.histogram()
                    if not hist[0] or not sum(hist[128:]):
                        row['errors'].append('missing clear background or visible content')
                    box = a.point(lambda v: 255 if v >= 16 else 0).getbbox()
                    art_size = [box[2]-box[0], box[3]-box[1]] if box else [0,0]
                    row['artBounds'] = box
                    row['artPixels'] = art_size
                    if spec.get('minArtPixels') and any(x < y for x,y in zip(art_size,spec['minArtPixels'])):
                        row['errors'].append('visible silhouette below locked pixel minimum')
                    if box and spec.get('padding', 0) > min(box[0], box[1], im.width-box[2], im.height-box[3]):
                        row['errors'].append('insufficient locked padding')
        checks = o.get('checks', [])
        applicable = {q['id']: q for q in req if not q.get('assetIds') or o['id'] in q['assetIds']}
        if len({c['id'] for c in checks}) != len(checks) or set(c['id'] for c in checks) != set(applicable):
            row['errors'].append('missing, extra or duplicate requirement evidence')
        for c in checks:
            q = applicable.get(c['id'], {})
            if not isinstance(c.get('evidence'), str) or not c['evidence'].strip() or not (c.get('status') == 'PASS' or (c.get('status') == 'N/A' and q.get('naReason'))):
                row['errors'].append('unresolved requirement: ' + c['id'])
        if o.get('reviewedSha256') != row.get('sha256') or not row.get('sha256'):
            row['errors'].append('review not bound to actual candidate')
        results.append(row)
    return {'briefSha256': sha(raw), 'errors': errors, 'outputs': results,
            'status': 'FILE_BOUND_RECORD_COMPLETE' if not errors and all(not r['errors'] for r in results) else 'BLOCKED',
            'visualApproval': 'NOT_EVALUATED', 'note': 'Evidence text is not independently certified.'}


def fingerprint(path):
    with Image.open(path) as im:
        rgba = im.convert('RGBA')
        alpha = rgba.getchannel('A')
        gray = ImageOps.grayscale(Image.alpha_composite(Image.new('RGBA', im.size, (192,192,192,255)), rgba))
        small = gray.resize((9,8), Image.Resampling.LANCZOS)
        pix = list(small.getdata())
        bits = ''.join('1' if pix[y*9+x] > pix[y*9+x+1] else '0' for y in range(8) for x in range(8))
        reduced = gray.resize((128,128), Image.Resampling.LANCZOS)
        edge = reduced.filter(ImageFilter.FIND_EDGES).crop((1,1,127,127))
        return {'sha256': sha(path.read_bytes()), 'size': list(im.size), 'dhash64': bits,
                'edgeMean': ImageStat.Stat(edge).mean[0], 'alphaCoverage': sum(alpha.histogram()[128:])/(im.width*im.height)}


def compare(a, b):
    x, y = fingerprint(a), fingerprint(b)
    return {'reference': x, 'candidate': y, 'dhashHamming': sum(i != j for i,j in zip(x['dhash64'], y['dhash64'])),
            'status': 'DIAGNOSTIC_ONLY', 'note': 'Compare equivalent framing, pose and subject only; not a semantic/style score.'}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('command', choices=['audit','compare'])
    p.add_argument('first', type=Path)
    p.add_argument('second', type=Path)
    args = p.parse_args()
    try:
        out = audit(args.first, args.second) if args.command == 'audit' else compare(args.first, args.second)
    except (OSError, ValueError, KeyError, TypeError) as e:
        print(json.dumps({'status':'BLOCKED','error':str(e)}))
        return 2
    print(json.dumps(out, indent=2))
    return 1 if out['status'] == 'BLOCKED' else 0


if __name__ == '__main__':
    raise SystemExit(main())
