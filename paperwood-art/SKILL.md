---
name: paperwood-art
description: Produce, extend, review and integrate reusable geometric paper-cut illustrations, game props, characters, architecture, layered scenes, UI skins and animation for Li, Hẻm Hanzi and future apps. Use for art direction, asset generation, sprite preparation, paper rendering, rigging, semantic illustration and visual QA. Do not use for generic functional UI changes unrelated to artwork.
metadata:
  version: "1.1.0"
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


## Asset library baseline v0.5 (owner-approved 2026-12-07)
The following owner-approved specimens are the cumulative visual baseline. They supersede any earlier art-direction wording suggesting sculpted thickness, 3D depth, brightly contrasting trim, or decorative inlays. Do not recreate approved masters.
- Batch 01: roof-001, 2172 × 724 RGBA, immutable master.
- Batch 02 V3: doorframe without door leaf, window, empty shelf, empty counter, table, chair; approved, retain IDs and original bytes.
- Batch 03: wall-001, floor-001, column-001, beam-001, partition-001; approved candidate pack by owner. See approved/architecture.batch-03.json for identity and verification scope. Approval is visual, not evidence of seamless tiling or scene integration.
- Material-coherent colors: wood stays muted natural brown, stone warm gray, plaster warm ivory. Introduce tonal variation WITHIN the material, not yellow/gold corner plates, colored inlays, arbitrary decorative patches or multicolored trim. Vary large and small geometric cut-paper shapes intentionally; avoid uniformly rectangular toy forms, repetitive triangular facets, cute proportions, exaggerated ornament and generic low-poly.
- Floor: flat top-down 2D surface; irregular but functional stone or plank geometry; no extruded slab, bevel, side face, recessed 3D grout, cast shadow, forced perspective or decorative gold pieces. Tileability is a separate technical gate; do not mark it passed until tested.
- Architecture and furnishings: credible ordinary Chinese vernacular proportions, simple functional construction, selected curves permitted, matte paper texture. Paper contrast comes from deliberately arranged shapes and restrained tonal variation, not photorealistic lighting, torn texture alone or volume shading.
- Future batches: inspect actual approved reference PNGs when available; if absent, explicitly label reference matching unverified and candidate-only. Do not claim a new master or replace prior approvals. Generate coherent batches rather than one-off images; each prop must be separate with real alpha, usable silhouette, no shared background, no baked text, no detached decoration. Verify alpha, crop, dimensions, IDs and provenance; keep visual review distinct from integration QA.
- Archive each owner-approved batch without altering PNG bytes; update this skill and its approval manifest after every new owner decision. Private master PNGs remain outside the public repository. No app deploy implied by asset approval.


## Animation-ready asset contract (v0.6, owner direction 2026-12-07)
Every new interactive prop batch must include a state inventory and motion strategy before generating images. Distinguish semantic state changes (closed/open, empty/full, unlit/lit, dry/watered) from continuous movement (tilt, sway, bounce, lift). Use one canonical raster geometry and separate movable paper layers, masks and occlusion layers where practical; use Canvas 2D transforms, interpolation and opacity for movement instead of independently regenerating each animation frame. Keep material palette, camera, silhouette, base position and scale registered across states. Produce alternate raster states only for genuine shape/content changes; mark any silhouette drift as candidate and fix before final approval. Do not swap subtly different generated bodies in a continuous animation. State manifests must identify original master, state IDs, source and dimensions, layer stacking, normalized pivot/anchor, transitions, required effects, and verification status. Retain original PNG bytes until explicit approval of replacement. Preview interactions with real raster assets; include reduced-motion behavior, visual seam and occlusion checks, stable ground contacts, and desktop/mobile viewport testing. Do not equate state swaps with full rigging. Batch 04 motion candidate includes book closed/open, pot closed/open/pour (body/lid), cup empty/half/full (liquid), basket empty/full, lantern off/on/sway, plant idle/sway/watering (foliage/pot/drops). Owner approved Motion V2 on 2026-12-07; missing exact registrations, page-turn/stream/content layering and device/game-scene testing remain explicitly tracked.


## Geometry-first quality gate v0.7 (owner decision, 2026-12-07)
Batch 04 Motion V2 is owner-approved as the visual/state baseline; freeze its six originals and approved alternate sprites/layers. See approved/props.batch-04.json for exact archive identity and outstanding technical work. Approval does not make incomplete rigs complete.
- Shape first, texture second. At thumbnail size and with texture ignored, the silhouette and internal construction must still read as a deliberate collage of cut geometric paper pieces. Prefer broad interlocking irregular polygons, purposeful trapezoids, angular cuts and selected curves; use sparse smaller shapes only for functional joints, edges or folds.
- Do not use noisy torn-paper texture over a generic rendered object as a substitute for geometric composition. No photographic lighting, gradient volumes, extruded bevels, random tiny facets, toy-like simplification or arbitrary decorative plates. Curves are permitted where the real object requires them; the goal is geometric craftsmanship, not forced squares.
- Every state preserves the same material, scale, cut-paper construction and anchor. Separate functional moving parts and content before inventing new states. No need for redundant frames when a rigid transform suffices.
- Before handing off: inspect the actual prior approved sprites when available and review the new contact sheet both at full size and thumbnail size. Record missing technical checks and avoid declaring a candidate production-ready.


## Preferred visual master: Batch 05 (v0.8, owner decision)
The owner explicitly prefers the Batch 05 kitchen utensil art over prior batches. Use the approved Batch 05 sprites as the FIRST visual reference for future props, materials and paper geometry; Batch 01–04 remain immutable approved assets and architectural references, not targets for an automatic redraw. Reference manifest: approved/props.batch-05.json.
- Favor confidently cut broad polygonal paper planes with clearly readable same-material tonal contrast. Keep functional silhouettes credible, with selected organic curves, varied shape sizes and asymmetric joins; avoid excessive tiny torn pieces, uniform squares, gradients, extruded depth, ornamental inserts or arbitrary color patches. Matte fibers are secondary to shape design. Inspect actual PNGs at full and thumbnail sizes.
- Retain state and layer contracts from v0.6. Keep sprite bytes stable when animating; never treat generated GIF contact sheets as independently rigged game sprites. A state/animation reference is not proof of complete production rigging.
- Asset Lab is the review and management surface: group by batch and prop, show approval separately from technical readiness, expose original PNGs, layer/state previews, pivots, motion demonstrations and outstanding work. The public Pages shell must not contain private master artwork without explicit permission; support a portable private asset pack and local storage. Preserve existing demo URLs. Keep approval manifests and source archives versioned; local user notes/favorites do not modify immutable originals or GitHub approval records.

## Registered occlusion gate v0.9 (owner feedback 2026-12-08)
An object with an opening, rim, interior, contents or overlapping movable parts must NOT be animated as a single flat foreground sticker. Before motion, derive registered transparent raster layers from the approved master: rear/container interior, contents, foreground wall/rim/occluder, movable lid/handle/tool, effects. Keep front/back masks at identical full master canvas dimensions, with shared anchor and scale. Draw rear/underlay, then contents/tool, then foreground occluder, then appropriate effects/lid; constrain contents to plausible interior positions. Preserve original raster pixels and master bytes. For plants, anchor foliage at the root/soil, maintain a stationary pot and foreground lip; do not rotate the entire plant. Lids must close without clipping or floating, and rotate in the same parent coordinate system as the vessel. Water/tea must be masked within the receiving vessel; no fake transparency to represent liquid depth. Inspect layers independently and render at least closed, opening, open, moving and closing samples, plus small and full-size views. Check opacity, seams, z-order, contact, extent, clipping and pivot, not just JS errors. Explicitly label unrigged alternate images as state-only, not completed animation. Batch 04/05 rig v3 derives front/back masks for wok, steamer, bowl, cup, basket and plant; basket contents and exact registration remain candidates. Book page turn, cutting state and tea stream remain unfinished. Browser screenshot QA is not production/device approval.

## Rig v4: source-clean plant layers and single permanent Asset Lab URL (owner decision 2026-12-08)
- Permanent Asset Lab URL is https://sali5610.github.io/paperwood/assets/ . Update docs/assets/index.html in place. Never send numbered or cache-busting review URLs, alternate demo links or offline ZIPs as substitutes. Verify the Pages build at the intended commit and live page when possible. Keep private PNG masters out of the public repo.
- Foliage is strictly leaf/stem pixels, NOT a crop that carries any soil, rim or ceramic. For potted-plant-001 derive material-aware root segmentation from immutable master; reconstruct the hidden soil from adjacent original raster samples; split fixed pot into rear/soil and foreground rim. Root stays pinned; foliage flexes above it. Remove obsolete faulty foliage and pot layers from inspector, imports and runtime; inspect derived sprites individually at both master and web-preview resolution.
- Inspector/export and motion must consume exactly the same registered derived rasters, not different hidden masks. Keep real alpha, canvas dimensions, shared anchors and draw order. Any front/back vessel split is visible in the inspector. A new derived layer never overwrites the master.
- Rig v4 includes independent book leaf, scallion stalk and chopped pieces, and coordinated teapot/cup pour stream and fill. These are functional demo motions, not certified final game mechanics. Review source layer isolation, neutral/open/closed and motion frames; run mobile QA with actual rendered screenshots and report device coverage accurately. Do not infer owner approval of animation from approval of artwork.

## Recovery and completeness gate v1.1 (2026-12-08)
- Asset Lab must include all established batches 01–05, including one roof and six architecture/furniture objects from Batch 02. Missing original masters must be searched for first and checksum-verified; if unavailable, generate separately versioned replacements using Batch 05 visual direction. Owner authorizes restoration, not automatic approval of new art. Label recovered derivatives or newly generated replacements accurately; preserve immutable previous approval records and never replace an approved SHA with unreviewed bytes.
- Keep full-resolution raster recovery assets and manifest archived privately (Paperwood/paperwood-restored-01-02.zip in Library). The public permanent Asset Lab contains preview derivatives. Older imported packs must merge missing restored assets without overriding existing originals, and must identify preview-only parts. Verify all five batch tabs are populated and existing animation remains functional before deployment.
- Restored Batch 01/02 candidate manifest: references/recovery-01-02-20261208.json. The previously approved roof master was not recovered; a smaller historical roof reference differs from the approved SHA. Current replacement art is pending owner visual review and composition QA.
