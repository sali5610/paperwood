---
name: paperwood-art
description: Produce, extend, review and integrate reusable geometric paper-cut illustrations, game props, characters, architecture, layered scenes, UI skins and animation for Li, Hẻm Hanzi and future apps. Use for art direction, asset generation, sprite preparation, paper rendering, rigging, semantic illustration and visual QA. Do not use for generic functional UI changes unrelated to artwork.
metadata:
  version: "0.2.0"
  status: pilot
---

# Paperwood Art

## Mandatory workflow v0.2
Read [workflow-v02.md](references/workflow-v02.md) FIRST. It supersedes conflicting earlier guidance. Freeze canonical reference context, approve one isolated roof specimen before scaling, run `scripts/preflight.py` with a real review record, then compose static scene, then animate, then release. Do not reuse rejected generated scenes or screenshot context. Fail closed when evidence or approval is missing. Current demo v09 remains experimental; no new release until gates pass.

## First read
Read references/art-direction.md, references/production.md, and actual project rules (AGENTS.md, design and gameplay contracts). Inspect the actual reference images, not just their names. Explicit user decisions outrank upstream tutorials and generated mockups. Read references/sources.md before importing external code or artwork. The canonical reference images are intentionally not in this public repository. Obtain the private reference bundle from the owner before producing art; never silently substitute generic style.

## Non-negotiable rules
- Art first, engineering second. Establish a recognizable, expressive canonical character/prop/architecture reference before mass production. Keep accepted assets and version IDs; change only the failing scope.
- Geometric cut-paper, not cartoon with texture overlay, low-poly 3D, anime, sticker borders, or photorealism. Intentional large paper pieces, selected curves, finer functional details, matte fibers and coherent light direction. No white halo.
- Hẻm Hanzi is an inhabited traditional East Asian alley with everyday modern/early-2000s nostalgic details, not a dynasty costume village. Shops face the viewer, slightly oblique at most, with visible merchandise and people interacting. Preserve the scrolling lesson journey and existing game rules. No roof-view map.
- Do not mistake a generated board for modular production assets or technical validation for aesthetic approval. Never claim rigging, device QA or integration without evidence.
- Produce previews visible without opening HTML: contact sheet, actual rendered PNG, GIF or MP4 for motion. Also publish approved browser demos under docs/ for mobile review. Never claim a demo works on iPhone unless tested there.

## Route the task
1. Art concept: one focused master asset or small scene; visual approval before scaling. Use image generation when requested/authorized; do not sacrifice the approved style for code-only reconstruction.
2. Static resource: coherent small batches; separate cutouts from backing, preserve openings and details, normalize scale and pivot, export lossless master and web derivative.
3. Character/animation: canonical identity first, pose sheet or modular parts next. Use rig only where it improves results; validate silhouettes, hands, feet, intersections and motion continuity.
4. Environment: reusable backdrop/ground, layered architecture, furnishings, NPCs, occluders and foreground. Compose a living street, not floating objects.
5. Educational illustration: exact sense, clear clue, confusable meanings and actual tile-size testing.
6. UI skin: accessible real controls, shared tokens and separate decoration; no baked text or screen image as runtime UI.

## Production gates
A. Reference/brief: canonical reference, approved decisions, scope and output format.
B. Canonical approval: side-by-side visual review; no mass generation before approval. Stop at a clearly labeled pilot if not approved.
C. Processing: archive input; deterministic cutout, cropping, alpha and export; record provenance, license, IDs, scale and anchors; inspect edges and interior holes.
D. Composition/motion: assemble actual assets. Verify scale, ground contact, overlap, lights, occlusion and movement. Respect reduced motion.
E. QA: separate machine checks and human visual checks. Actual rendered captures, mobile and desktop viewport, actual device/engine reported. Fix smallest failing scope.
F. Handoff: source, processed assets, manifest, preview, test log and limitations. No production writes or learner-data changes; follow app release rules. Public demos are distinct from production and private master references.

Use pinned upstream versions only after license and runtime verification. No upstream tools are installed or validated by this document.

## Locked rendering rule (owner decision, 2026-12-07)
Do not mix simplistic SVG/vector artwork with textured papercraft in a scene. Use approved raster artwork for architecture, floors, furniture, props, characters and environmental illustration; use code for positioning, projection, lighting, masking, hit-testing and motion. Canvas 2D is the v07 scene runtime. SVG is not an acceptable substitute for visible game artwork; debug overlays and functional UI are not artwork. Preserve the permanent Pages URL; review actual rendered composition before visual approval. The v07 pilot includes unmodified MIT Papercraft paperkit-2d.js and paper-motion.js under docs/vendor/papercraft; use their real APIs rather than merely citing them. Paper Fox is a technique reference, not an installed runtime. Never imply other upstream tools have been executed if not tested.
