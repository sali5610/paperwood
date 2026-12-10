#!/usr/bin/env python3
"""Mechanical Paperwood consistency checks. Never certifies artwork or owner approval."""
import argparse
import hashlib
import json
import zipfile
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

EXPECTED = {
    "batch-05-approved-master.zip": "b01d994e684d49c92535701de68bcbd30cf1a34aaad1dce00c2de67e3d7170e5",
    "batch-05-original-source.png": "309f1311ad4e53ea1d3b23649fd029f5adc8642e44b3952220732aa915e6ff97",
    "batch-05-style-reference.png": "aa7d5dd58a80a98efadec5cce7cf5e951a93c04711d418de70a76581c9ca1cc2",
    "lao-ly-character-reference-original.jpeg": "bc2c0657696809699fa7bed1265032825128ee2c8b12e27469351485d6b6db4a",
    "hanzi-group-01-environment-approved.png": "9620a5506dbe5c2fbe90a24d39bba486efc349cc81aa871084b3415932b54e96",
}

def sha(data):
    return hashlib.sha256(data).hexdigest()

def references(dirs):
    results = {}
    for name, expected in EXPECTED.items():
        matches = [d / name for d in dirs if (d / name).is_file()]
        if not matches:
            results[name] = {"ok": False, "error": "missing"}
            continue
        p = matches[0]
        actual = sha(p.read_bytes())
        row = {"ok": actual == expected, "sha256": actual}
        if p.suffix == ".zip" and row["ok"]:
            with zipfile.ZipFile(p) as z:
                files = json.loads(z.read("manifest.json"))["files"]
                row["crc_ok"] = z.testzip() is None
                row["sprite_count"] = len(files)
                row["sprite_hashes_ok"] = len(files) == 12 and all(
                    sha(z.read(f["file"])) == f["sha256"] for f in files
                )
                row["ok"] = row["crc_ok"] and row["sprite_hashes_ok"]
        results[name] = row
    return results

def prefix(original, assembled):
    with Image.open(original) as a, Image.open(assembled) as b:
        compatible = a.mode == b.mode and a.width == b.width and b.height >= a.height
        if not compatible:
            return {"ok": False, "error": "mode or dimensions incompatible"}
        crop = b.crop((0, 0, a.width, a.height))
        exact = a.tobytes() == crop.tobytes()
        return {"ok": exact, "original_size": a.size, "assembled_size": b.size,
                "same_icc_profile": a.info.get("icc_profile") == b.info.get("icc_profile")}

def seam(original, extension):
    with Image.open(original) as aa, Image.open(extension) as bb:
        a, b = aa.convert("RGB"), bb.convert("RGB")
        if a.width != b.width or min(a.height, b.height) < 2:
            raise ValueError("incompatible seam dimensions")
        def row(im, y):
            return im.crop((0, y, im.width, y + 1))
        def mae(x, y):
            return sum(ImageStat.Stat(ImageChops.difference(x, y)).mean) / 3
        return {"cross_boundary_mae": mae(row(a, a.height-1), row(b, 0)),
                "original_adjacent_mae": mae(row(a, a.height-2), row(a, a.height-1)),
                "extension_adjacent_mae": mae(row(b, 0), row(b, 1)),
                "status": "DIAGNOSTIC_ONLY: inspect path, geometry and materials visually"}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--refs", nargs="+", type=Path)
    p.add_argument("--prefix", nargs=2, type=Path, metavar=("ORIGINAL", "ASSEMBLED"))
    p.add_argument("--seam", nargs=2, type=Path, metavar=("ORIGINAL", "EXTENSION"))
    args = p.parse_args()
    if not any((args.refs, args.prefix, args.seam)):
        p.error("provide at least one check")
    result = {}
    ok = True
    if args.refs:
        result["references"] = references(args.refs)
        ok = ok and all(r["ok"] for r in result["references"].values())
    if args.prefix:
        result["prefix"] = prefix(*args.prefix)
        ok = ok and result["prefix"]["ok"] and result["prefix"].get("same_icc_profile", False)
    if args.seam:
        result["seam"] = seam(*args.seam)
    result["mechanical_checks"] = "PASS" if ok and (args.refs or args.prefix) else ("FAIL" if not ok else "NOT_RUN")
    result["visual_approval"] = "NOT_EVALUATED"
    print(json.dumps(result, indent=2))
    return 0 if ok else 1

if __name__ == "__main__":
    raise SystemExit(main())
