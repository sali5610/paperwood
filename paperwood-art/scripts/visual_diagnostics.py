#!/usr/bin/env python3
"""Local raster diagnostics. Human-selected equivalent patches; never an art PASS."""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageChops, ImageStat


def patch(im, box):
    if len(box) != 4 or any(type(v) is not int for v in box):
        raise ValueError('box must contain four integer pixel coordinates')
    x, y, r, b = box
    if not (0 <= x < r <= im.width and 0 <= y < b <= im.height):
        raise ValueError('patch outside image')
    p = im.convert('RGBA').crop(box)
    if p.getchannel('A').getextrema()[0] != 255:
        raise ValueError('select fully opaque material patches')
    return p.convert('RGB')


def stats(p):
    h = p.histogram()
    n = p.width * p.height
    def quantile(ch, q):
        total = 0
        for i, value in enumerate(h[ch*256:(ch+1)*256]):
            total += value
            if total >= q*n:
                return i
    return {'mean_rgb': ImageStat.Stat(p).mean,
            'p10_rgb': [quantile(i, .1) for i in range(3)],
            'p50_rgb': [quantile(i, .5) for i in range(3)],
            'p90_rgb': [quantile(i, .9) for i in range(3)]}


def compare(a, b, abox, bbox, material):
    if not material.strip():
        raise ValueError('material label required')
    ap, bp = patch(a, abox), patch(b, bbox)
    sa, sb = stats(ap), stats(bp)
    return {'material': material, 'reference_box': abox, 'candidate_box': bbox,
            'reference': sa, 'candidate': sb,
            'mean_rgb_absolute_delta': sum(abs(x-y) for x,y in zip(sa['mean_rgb'],sb['mean_rgb']))/3,
            'same_icc_profile': a.info.get('icc_profile') == b.info.get('icc_profile'),
            'status': 'DIAGNOSTIC_ONLY',
            'limitations': 'RGB values, not perceptual or semantic similarity. Compare like material, lighting and scale; profiles may differ. No automatic style verdict.'}


def unchanged(a, b, mask):
    if a.size != b.size or a.mode != b.mode or a.mode not in ('RGB','RGBA') or mask.size != a.size or mask.mode != 'L':
        raise ValueError('matching RGB/RGBA canvases and L mask required')
    if any(mask.histogram()[1:255]):
        raise ValueError('mask must be binary: 255 editable, 0 locked')
    diff = ImageChops.difference(a, b)
    locked = ImageChops.invert(mask)
    channels = [ImageChops.multiply(c, locked) for c in diff.split()]
    combined = channels[0]
    for c in channels[1:]:
        combined = ImageChops.lighter(combined, c)
    changed = sum(combined.histogram()[1:])
    same_profile = a.info.get('icc_profile') == b.info.get('icc_profile')
    return {'changed_locked_pixels': changed, 'same_icc_profile': same_profile,
            'locked_pixel_count': mask.histogram()[0],
            'ok': changed == 0 and same_profile and mask.histogram()[0] > 0,
            'visual_approval': 'NOT_EVALUATED'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='cmd', required=True)
    c = sub.add_parser('patch')
    c.add_argument('reference', type=Path); c.add_argument('candidate', type=Path)
    c.add_argument('--reference-box', nargs=4, type=int, required=True)
    c.add_argument('--candidate-box', nargs=4, type=int, required=True)
    c.add_argument('--material', required=True)
    m = sub.add_parser('unchanged')
    m.add_argument('reference', type=Path); m.add_argument('candidate', type=Path)
    m.add_argument('mask', type=Path)
    args = parser.parse_args()
    with Image.open(args.reference) as a, Image.open(args.candidate) as b:
        if args.cmd == 'patch':
            result = compare(a,b,args.reference_box,args.candidate_box,args.material)
        else:
            with Image.open(args.mask) as mask:
                result = unchanged(a,b,mask)
    print(json.dumps(result,indent=2))
    return 1 if result.get('ok') is False else 0


if __name__ == '__main__':
    raise SystemExit(main())
