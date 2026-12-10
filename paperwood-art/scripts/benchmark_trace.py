#!/usr/bin/env python3
"""Summarize observed production events; no inferred inference latency or art approval."""
import argparse
import json
import math
from pathlib import Path

PHASES = {'prepare', 'generate', 'qa', 'repair', 'export', 'review'}


def union_seconds(intervals):
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(end, merged[-1][1])
        else:
            merged.append([start, end])
    return sum(end-start for start, end in merged)


def summarize(trace):
    ids = trace['requested']
    reused = trace.get('reused', [])
    if not ids or len(set(ids)) != len(ids) or len(set(reused)) != len(reused) or not set(reused) <= set(ids):
        raise ValueError('invalid requested/reused IDs')
    new = set(ids)-set(reused)
    attempts = trace.get('attempts', [])
    events = trace.get('events', [])
    intervals = {p: [] for p in PHASES}
    for e in events:
        a, b = e['start'], e['end']
        if e['phase'] not in PHASES or not all(type(v) in (int,float) and math.isfinite(v) for v in (a,b)) or b < a:
            raise ValueError('invalid observed phase interval')
        intervals[e['phase']].append((a,b))
    seen, first, final, failed = {}, set(), set(), {}
    call_ids = set()
    for a in attempts:
        call = a['callId']
        if not isinstance(call,str) or not call or call in call_ids or not a['outputs']:
            raise ValueError('unique nonempty image call IDs required')
        call_ids.add(call)
        outputs = a['outputs']
        if len({o['id'] for o in outputs}) != len(outputs):
            raise ValueError('duplicate output in attempt')
        for o in outputs:
            i, status = o['id'], o['status']
            if i not in new or status not in ('PASS','FAIL','UNVERIFIED'):
                raise ValueError('unknown generated ID or review status')
            if i not in seen and status == 'PASS':
                first.add(i)
            seen[i] = seen.get(i,0)+1
            if status == 'PASS':
                final.add(i)
            else:
                final.discard(i)
            for rid in set(o.get('failedIds', [])):
                failed[rid] = failed.get(rid,0)+1
    complete = trace.get('attemptLogComplete') is True
    timing_complete = trace.get('timingComplete') is True and bool(events)
    active = union_seconds([v for values in intervals.values() for v in values]) if timing_complete else None
    count = len(new)
    return {'requested':len(ids),'reused':len(reused),'newRequested':count,
            'observedCalls':len(call_ids),'imageCalls':len(call_ids) if complete else None,
            'firstPassYield':len(first)/count if count and complete else None,
            'finalYield':len(final)/count if count and complete else None,
            'observedPhaseSeconds':{k:union_seconds(v) if v else None for k,v in sorted(intervals.items())},
            'activeSeconds':active,'newCompliantPerMinute':60*len(final)/active if active and complete else None,
            'repeatFailures':{k:v for k,v in failed.items() if v>1},
            'ownerApproval':'NOT_EVALUATED','note':'Attempt order must be actual chronological call order. Timing is observed client-side intervals only.'}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('trace',type=Path)
    args=p.parse_args()
    try:
        print(json.dumps(summarize(json.loads(args.trace.read_text())),indent=2))
    except (ValueError,KeyError,TypeError,OSError) as e:
        print(json.dumps({'status':'BLOCKED','error':str(e)}))
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
