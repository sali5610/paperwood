# Paperwood

Shared geometric papercraft art system for Hẻm Hanzi, Li and future apps.

Public demo builds are separated from master assets. Do not publish private source images, credentials or user data. Production apps are unaffected.

Status: individual asset approvals and technical readiness are tracked separately in approval manifests and the skill. Historical scene pilots remain experimental.

## Mandatory session entrypoint
Read [AGENTS.md](AGENTS.md) at the beginning of EVERY task, then the current skill, relevant manifests and [WORK_STATUS.md](WORK_STATUS.md). Owner approval authorizes same-task publication of the exact approved scope; no second deploy request.

## Permanent demo URL
The sole active Asset Lab review URL is https://sali5610.github.io/paperwood/assets/ . Publish approved public preview derivatives directly via the existing GitHub Pages pipeline and update docs/assets/index.html in place on main. Retain historical demo files without offering alternate review URLs. Keep private masters private; no required import. Verify the published version before claiming it is live.

## Mandatory art workflow v0.2
Start at [paperwood-art/SKILL.md](paperwood-art/SKILL.md) and [workflow-v02.md](paperwood-art/references/workflow-v02.md). A new scene must pass canonical art, technical asset, static composition, motion and real browser review before replacing the stable demo. Current v09 is experimental; rejected concepts are not references. Run `python paperwood-art/scripts/preflight.py ASSET.png RECORD.json --release` with Pillow installed. This validates technical and recorded review prerequisites, not artistic quality itself.

## Canonical private master archive (v1.3)
Before artwork work in any session, read the master retrieval gate in [SKILL.md](paperwood-art/SKILL.md) and [Batch 05 approval record](paperwood-art/approved/props.batch-05.json). The owner-approved Batch 05 original source, contact sheet and 12 original-resolution sprites are persisted in the owner's private ChatGPT Library under /Paperwood (batch-05-original-source.png, batch-05-style-reference.png, batch-05-approved-master.zip). Verify and inspect them before generating. Public previews are not masters. Asset Lab remains https://sali5610.github.io/paperwood/assets/ .

## Canonical character reference (v1.4)
Lão Lý is the complementary character art reference to Batch 05 object art. Retrieve the original private Library file /Paperwood/lao-ly-character-reference-original.jpeg and verify it against [reference manifest](paperwood-art/approved/character.lao-ly.reference.json). Read the v1.4 character gate in the skill before creating art.
