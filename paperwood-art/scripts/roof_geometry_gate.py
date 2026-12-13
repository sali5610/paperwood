"""Paperwood diagnostic gate. No artwork generation or geometry warping.
Usage: python roof_geometry_gate.py source.png candidate.png [--contract contract.json]
Requires Pillow, numpy, scipy, scikit-image. Input RGBA roof-only masks, inspected by artist.
Contract landmarks: {name: {source:[x,y], candidate:[x,y]}} in original image pixels.
Materials: {name: {source:[[x0,y0,x1,y1],...], candidate:[[x0,y0,x1,y1],...]}}.
Thresholds are provisional screening defaults, not owner approval or calibrated art scores.
"""
import argparse, json
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion, distance_transform_edt
from skimage.color import rgb2lab, deltaE_ciede2000


def load(path):
    im=Image.open(path)
    if 'A' not in im.getbands():
        raise ValueError('Real alpha required: '+str(path))
    a=np.asarray(im.convert('RGBA'))
    m=a[:,:,3]>=128
    if not m.any() or m.all():
        raise ValueError('Empty or opaque mask: '+str(path))
    y,x=np.where(m)
    box=(int(x.min()),int(y.min()),int(x.max())+1,int(y.max())+1)
    return a,m,box


def patch_stats(a, boxes):
    samples=[]
    for x0,y0,x1,y1 in boxes:
        if not (0<=x0<x1<=a.shape[1] and 0<=y0<y1<=a.shape[0]):
            raise ValueError('Material patch outside image')
        p=a[y0:y1,x0:x1]; pixels=p[p[:,:,3]>=250,:3]
        if len(pixels)<16: raise ValueError('Insufficient opaque sample pixels')
        samples.append(pixels)
    lab=rgb2lab(np.concatenate(samples)/255.)
    return np.median(lab,axis=0),float(np.percentile(lab[:,0],90)-np.percentile(lab[:,0],10))


def evaluate(src,cand,contract=None):
    contract=contract or {}; a,m,b=load(src); c,n,d=load(cand)
    x,y,r,t=b; u,v,q,z=d; w,h=r-x,t-y; W,H=q-u,z-v
    # Uniform scale by visible width and baseline alignment; never stretch.
    scale=w/W; nh=max(1,round(H*scale))
    sm=m[y:t,x:r]; cm=np.asarray(Image.fromarray(n[v:z,u:q]).resize((w,nh),Image.Resampling.NEAREST),dtype=bool)
    hh=max(h,nh)+4; S=np.zeros((hh,w+4),bool); C=S.copy()
    S[hh-2-h:hh-2,2:w+2]=sm; C[hh-2-nh:hh-2,2:w+2]=cm
    se=S & ~binary_erosion(S); ce=C & ~binary_erosion(C)
    dist=np.concatenate([distance_transform_edt(~se)[ce],distance_transform_edt(~ce)[se]])
    metrics={'source_aspect':w/h,'candidate_aspect':W/H,'height_error_pct':100*abs(H*scale-h)/h,'silhouette_iou':float((S&C).sum()/(S|C).sum()),'edge_p95_pct_height':100*float(np.percentile(dist,95))/h}
    failures=[]
    for key,ok in [('height_error_pct',metrics['height_error_pct']<=3),('silhouette_iou',metrics['silhouette_iou']>=.92),('edge_p95_pct_height',metrics['edge_p95_pct_height']<=3)]:
        if not ok: failures.append(key)
    marks={}
    for key,mark in contract.get('landmarks',{}).items():
        sx,sy=mark['source']; cx,cy=mark['candidate']
        dx=100*abs((cx-u)*scale-(sx-x))/w
        dy=100*abs((cy-z)*scale-(sy-t))/h
        marks[key]={'x_error_pct_width':dx,'y_error_pct_height':dy}
        if max(dx,dy)>3: failures.append('landmark:'+key)
    materials={}
    for key,reg in contract.get('materials',{}).items():
        sl,sc=patch_stats(a,reg['source']); cl,cc=patch_stats(c,reg['candidate'])
        de=float(deltaE_ciede2000(sl,cl)); dl=float(cl[0]-sl[0]);
        materials[key]={'deltaE00_median':de,'delta_L':dl,'source_L90_L10':sc,'candidate_L90_L10':cc}
        if de>4 or abs(dl)>3 or cc>sc*1.2+1: failures.append('material:'+key)
    missing=[]
    if not contract.get('reference_mask_verified'): missing.append('verified_reference_mask')
    if not contract.get('landmarks'): missing.append('internal_landmarks')
    if not contract.get('materials'): missing.append('material_samples')
    return {'status':'FAIL' if failures else 'INCOMPLETE' if missing else 'MECHANICAL_PASS_ONLY','metrics':metrics,'landmarks':marks,'materials':materials,'failures':failures,'missing':missing,'registration':'uniform width scale + baseline; diagnostic only; clean scene overlay and visual approval still required'}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('source');p.add_argument('candidate');p.add_argument('--contract');args=p.parse_args()
    result=evaluate(args.source,args.candidate,json.load(open(args.contract)) if args.contract else None)
    print(json.dumps(result,indent=2));raise SystemExit(0 if result['status']=='MECHANICAL_PASS_ONLY' else 1)
