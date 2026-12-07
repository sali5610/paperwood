#!/usr/bin/env python3
"""Fail-closed preflight for one isolated Paperwood PNG. Not an aesthetic judge."""
import argparse, hashlib, json
from pathlib import Path
from PIL import Image

RULES = ('geometry', 'paper_material', 'palette', 'detail', 'silhouette', 'independence')

def inspect(path):
    with Image.open(path) as im:
        w, h = im.size
        alpha = im.convert('RGBA').getchannel('A')
        hist = alpha.histogram()
        box = alpha.point(lambda v: 255 if v >= 16 else 0).getbbox()
        return dict(format=im.format, has_alpha=('A' in im.getbands() or 'transparency' in im.info),
                    size=[w,h], transparent=hist[0]/(w*h), opaque=sum(hist[250:])/(w*h),
                    bounds=box, sha256=hashlib.sha256(path.read_bytes()).hexdigest())

def validate(path, record, release=False):
    a = inspect(path); errors = []
    w,h = a['size']; b = a['bounds']
    if a['format'] != 'PNG' or not a['has_alpha']: errors.append('PNG with actual alpha required')
    if a['transparent'] < .01 or a['opaque'] < .01: errors.append('Missing transparent or opaque pixels')
    if not b or min(b[0],b[1],w-b[2],h-b[3]) < 2: errors.append('Silhouette touches canvas edge; inspect/crop with padding')
    if max(w,h) < 256: errors.append('Master too small for pilot (256 px long edge)')
    for key in ('id','version','reference_sha256','kind','source_sha256'):
        if not record.get(key): errors.append('Missing '+key)
    if record.get('asset_sha256') != a['sha256']: errors.append('Asset hash mismatch')
    if record.get('kind') != 'isolated_asset': errors.append('Not a single isolated asset')
    if record.get('contains_baked_props') is not False: errors.append('Baked prop status not cleared')
    for key in ('pivot','ground_anchor'):
        p = record.get(key)
        if not isinstance(p,list) or len(p)!=2 or not all(isinstance(x,(int,float)) and 0<=x<=1 for x in p): errors.append('Invalid '+key)
    if release:
        review=record.get('review',{})
        if any(review.get(k)!='PASS' for k in RULES): errors.append('Visual criteria not all passed')
        if not review.get('owner_approval') or review.get('approved_sha256')!=a['sha256']: errors.append('Missing owner approval bound to asset hash')
        if not review.get('comparison_evidence'): errors.append('Missing comparison evidence')
    return {'asset':str(path), 'metrics':a, 'errors':errors, 'result':'FAIL' if errors else ('READY_FOR_COMPOSITION' if release else 'TECHNICAL_PASS_ONLY')}

if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('png',type=Path);p.add_argument('record',type=Path);p.add_argument('--release',action='store_true');args=p.parse_args()
    out=validate(args.png,json.loads(args.record.read_text()),args.release);print(json.dumps(out,indent=2));raise SystemExit(bool(out['errors']))
