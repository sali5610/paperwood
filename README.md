# Paperwood

Shared geometric papercraft art system for Hẻm Hanzi, Li and future apps.

Public demo builds are separated from master assets. Do not publish private source images, credentials or user data. Production apps are unaffected.

Status: experimental. Art quality and runtime compatibility are not yet approved.

## Permanent demo URL

Always publish the latest review build directly to `docs/index.html` on `main` at https://sali5610.github.io/paperwood/. Preserve versioned HTML files and link them from `docs/archive.html` for comparison. Do not make the owner open a new URL or select a version to see the latest build. GitHub Pages only; do not use Vercel or change hosting. Verify the published version before claiming it is live.

## Mandatory art workflow v0.2
Start at [paperwood-art/SKILL.md](paperwood-art/SKILL.md) and [workflow-v02.md](paperwood-art/references/workflow-v02.md). A new scene must pass canonical art, technical asset, static composition, motion and real browser review before replacing the stable demo. Current v09 is experimental; rejected concepts are not references. Run `python paperwood-art/scripts/preflight.py ASSET.png RECORD.json --release` with Pillow installed. This validates technical and recorded review prerequisites, not artistic quality itself.
