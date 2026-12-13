---
name: paperwood-art
description: Produce, extend, review and integrate reusable geometric 2D paper-cut artwork, assets, scenes, raster rigs, educational illustrations and Asset Lab for Li, Hẻm Hanzi and future apps. Apply to Living World terrain and maps for HSK 2 and later courses.
metadata:
  version: "2.14.1"
  status: pilot
---

# Paperwood Art — mandatory entrypoint

For Living World, apply [paperwood-world](../.agents/skills/paperwood-world/SKILL.md) across courses and read [LIVING_WORLD.md](LIVING_WORLD.md) for the approved decisions and current handoff before starting work.

Use approved/hsk1-route.json for the HSK 1 terrain and level bamboo bridge approved on 2026-12-12. The earlier planning sketch in scripts/valley-plan.mjs is historical. Adjacent stops may share elevation, but never three consecutive stops on the main walk. Keep shortcuts open. Route approval is separate from artwork and web publication. Keep the approved settings in approved/hsk1-themes.json and the flight through the final review gate to HSK 2. Living World uses continuous terrain with three walkable elevations per village. The earlier book concept was retired. Every village requires three lesson houses and its own cumulative review gate. Apply [village layout](SPATIAL.md#living-world-village-layout-owner-decision-2026-12-12) before composition.

Every Living World object needs an animation or physically grounded response plan before art production. Record moving parts, anchors, clearance, depth and revealed surfaces. Review motion in context before master approval.

All lessons, paths and gates are open in any order. Review is optional. Keep the direct h2 to g1 branch and the upper h3 loop.

**Zero incremental cost (owner decision 2026-12-13):** No paid external generation, inference, GPU rental, API credits, paid trials with possible charges, or paid upgrades for Paperwood. Do not use fal.ai paid endpoints. Use only existing included ChatGPT capabilities or genuinely zero-cost, privacy-compatible local/open-source tools. Unknown pricing is not free. Do not upload private masters to external services. If a free route cannot meet the brief, report the specific limitation and continue independent feasible work; do not seek payment to compensate for failed generation.

## Default production fast path
**Exact-reference architecture:** [PW-HYBRID-01](ROOF_GEOMETRY.md#mandatory-source-first-hybrid-redraw--owner-approved-workflow-2026-12-13-pw-hybrid-01) is mandatory for source-based redraws, including HSK2 onward. Python geometry guide first (actual per-ID crop, guide and overlay files must exist and be inspected before ImageGen; see root AGENTS.md and BRIEF_LOCK), ImageGen artwork second, visual geometry and structural geometry grammar before material refinement, Python registration and same-scale original/composite review afterward. Recover the working brief and evidence on every new chat/Next; never replace execution with prose. Quantitative diagnostics support visual judgment, not a universal hard rejection gate. Earlier PW-GEOMETRY-02 engine preferences and numerical thresholds are subordinate to this owner-approved route. No procedural artwork substitute, unsupported hard-lock claim or blind retry loops. Preserve all prior approved masters.

Architecture uses PW-SOURCE-FIRST in ART_DIRECTION.md: a shared assembled family target, authored compatible complete components, then registered layers and scene checks. Generate only the explicitly scoped component, not the whole building when the request is roof-only. Exact reference cutouts are diagnostic only, not HD substitutes; no isolated-roof prompt loop or synthesized polygon-texture substitute. Preserve rig-first and one-batch review. 
For each Next, resume the current batch manifest, inspect the canonical references once per new session, compile a compact output-only brief using the production engine, and generate compatible sheets at sufficient native pixel density. Apply the automatically included PW-VIS-01 gates (geometry, shadow, 2D, assembly, output) immediately; reject failing pieces before rigging. Extract and register approved-compatible pieces and test motion/depth as required. Assemble one real raster review of the complete batch at game scale; run scoped desktop/mobile QA and archive the candidate. One batch, one owner review; no intermediate Next requests. Keep historical guidance for targeted exceptions only. See BRIEF_LOCK fast path, ART_DIRECTION PW-VIS-01 and QA_RELEASE. No change to immutable masters.

## Start here (once per task/batch)
1. Read [AGENTS.md](../AGENTS.md) first for ownership, batch execution, approval and release policy. Read only the relevant current [WORK_STATUS.md](../WORK_STATUS.md) section and module(s) below. For a scoped generation task, use [context_pack.mjs](scripts/context_pack.mjs) where available: `node paperwood-art/scripts/context_pack.mjs REPO_ROOT TASK.json` (kind: prop/character/environment/scene_extension/local_edit/state/rig/release/research; set preservesPixels, groupExtension, release false only when explicitly inapplicable). The pack retains verbatim active requirements, defers only reviewed unchanged scoped sections, and lists additional required modules. Unknown/changed sections remain visible; reload any deferred section when scope changes. No master inspection or approval checks waived. Preserve current scope, approved IDs, source bytes, and pending/blocked status.
2. For any new art session, load [MASTER_REFERENCES.md](MASTER_REFERENCES.md) and [ART_DIRECTION.md](ART_DIRECTION.md); retrieve and inspect actual private Batch 05 archive/source/style, Lão Lý character reference, Hẻm Hanzi Group 01 environment reference, and the new PW-ASSEMBLY-01 scene master (six files), verify identity, not just filenames or memory. Reuse verified inputs within the batch. If inaccessible, stop affected generation, continue independent feasible work; never substitute an unapproved style. No reference retrieval for documentation-only changes.
3. Use the task routing table below. Before modifying an existing asset read its exact approval manifest under [approved/](approved/) and relevant [history index](HISTORY_INDEX.md) record; current status is not inferred from old approvals.

4. For any artwork generation or edit, freeze and retain the [brief lock](BRIEF_LOCK.md). Every generation/retry must carry the full applicable locked requirements plus the narrow delta; inspect the actual output against all retained criteria before promotion. Use the executable production engine (BRIEF_LOCK section 6) for planning/retries where available; use QA_RELEASE mechanical tools for scoped checks, including file-bound candidate/brief review audit where local files are available. The engine never substitutes for direct reference inspection, visual approval, or tool capability verification.

## Route by task (load only relevant modules)
| Task | Read in addition to this file and AGENTS.md |
| --- | --- |
| New/replacement art, visual review | [Master references](MASTER_REFERENCES.md), [Art direction](ART_DIRECTION.md) |
| Cutouts, states, anatomy, animation, furniture/occlusion | [Rigging](RIGGING.md), [QA/release](QA_RELEASE.md); art/master modules for new art |
| Scene/camera, supports, placement, shadows, spatial QA | [Master references](MASTER_REFERENCES.md) (Group 01), [Spatial](SPATIAL.md), [Rigging](RIGGING.md), [QA/release](QA_RELEASE.md) |
| Hẻm Hanzi educational scenes, lesson mapping, NPC identity | [HSK](HSK.md), [Spatial](SPATIAL.md) for scenes |
| Asset Lab navigation/catalog/inspector | [Asset Lab](ASSET_LAB.md), [QA/release](QA_RELEASE.md) |
| Approval, archive, restore, public preview publication | [Master references](MASTER_REFERENCES.md), [QA/release](QA_RELEASE.md), applicable asset manifest |
| External tools/references | [sources.md](references/sources.md), verify license and compatibility before use |

## Non-negotiable execution gates
- Apply [PW-ASSEMBLY-01](MASTER_REFERENCES.md#pw-assembly-01--canonical-scene-assembly-reference-owner-decision-2026-12-13) as the highest visual assembly authority for all assets, and the one-batch consolidated review gate in QA_RELEASE.md. Preserve all prior approved master bytes. The new scene reference is not a license to flatten the world into one sprite. 
- Production order: [rig-first asset completion](RIGGING.md#rig-first-asset-completion-gate--owner-decision-2026-12-12) is mandatory for every new asset, including environments. Author compatible complete components and states together, immediately extract/register and implement/test intended motion before expanding production. Review the assembled neutral master from those same layers, not a flat-sheet backlog. Preserve approved earlier masters and scope.
- Art: geometry first, texture second; irregular flat cut-paper shapes, restrained material tones, credible proportions and selected curves. No 3D, faux folded volume, generic SVG artwork, arbitrary patches, excessive ornament, halo or baked external shadow. Compare actual render to approved originals at full size and game scale. Reject style drift before handoff. Apply independent consistency gates and scoped mechanical checks in QA_RELEASE.md.
- Asset: plan independent complete components, state, pivot, ownership, occlusion, hidden geometry and physical logic before generation/extraction. Never move an incomplete cropped visible silhouette into view. Preserve real alpha, source and registered native scale; no duplicates or missing limbs. Complete stationary supports and movable pieces; use separate derived variants, never redraw immutable approved masters. Static-only where rig cannot be safely completed.
- Scene: compatible camera, contact and support, scale, deliberately dense composition, proper foreground/background; shared actual raster draw list for inspector, animation and export. Hẻm Hanzi continuous alley uses scene-first static environment and independently moving elements, no baked dynamic UI.
- QA: compare actual output against applicable gates; run existing scoped automated checks and actual rendered desktop/mobile review. Test isolated parts, hidden backing, neutral and motion extremes, clipping, seams, z-order and applicable regression. Record tested scope and remaining limits; emulation is not a physical device. A numeric PASS does not mean art approval. Read [QA/release](QA_RELEASE.md).
- Approval: lock exact owner-approved scope, keep native originals/source/layers/manifest private with verified readback hashes, update approval record, integrate permitted public derivatives by stable ID. Preserve sole existing demo URL https://sali5610.github.io/paperwood/assets/ ; verify live before claiming deployed. No unrelated consumer-app/data changes.

## Learn without bloating this file
- New recurring rule/owner decision: change the single relevant active module, keep precedence explicit and add concrete test/inspection criteria. Fix cause across affected scope, not only the screenshot. Do not append routine batch history to this entrypoint.
- Batch evidence/status and unresolved work: compact delta in WORK_STATUS.md; asset approval/checksums in approved/ manifests; keep original private artwork and archive links. Do not duplicate status logs into multiple modules. If a rule conflicts, root AGENTS.md governs operations and the latest explicit owner decision governs visual/technical requirements. Never silently infer approval.
- Immutable prior skill: [history index](HISTORY_INDEX.md) and [full v2.7.47 source](HISTORY-v2.7.47.md). Historical sections retain their original order/wording and all earlier approvals. Do not read the entire archive for ordinary tasks. Existing references, examples and scripts remain unchanged.

## Scope of this refactor
Documentation/routing only. No new art approval, master mutation, rig certification, runtime change, or deployment claim.
