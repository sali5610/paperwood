# Brief lock — prevent requirement drift
Applicable to every Paperwood image generation, edit, retry, state/pose, asset sheet and environment candidate. Read once per batch, then use its short locked contract at every generation. Root AGENTS.md governs ownership, batch scope and speed. This gate does not authorize new approval checkpoints, extra workstreams, or altering approved scope.

## 1. Freeze the working brief
Reuse the existing batch manifest/working brief. Record the complete applicable requirements once, with stable IDs and a source (owner request/decision, master reference or active module). Keep this record available throughout the batch and with candidate package/handoff so another session can resume. No duplicate permanent report needed. Do not put private source images or personal details in the public repo.
- Objective, exact deliverable type and intended use (e.g. separate asset sheet, not a UI mockup), scope and asset/variant IDs.
- Original requested items, count, required states/poses/layers, target composition, camera, dimensions/resolution and output/background requirements where applicable.
- Canonical reference identities and inspected evidence (use MASTER_REFERENCES.md); immutable approved artwork, unaffected features and required compatibility.
- Mandatory style/geometry, palette, proportion, alpha, anatomy, semantic and technical requirements; explicit prohibitions. State which are applicable and testable at the current stage.
- Acceptance check per requirement. Mark genuinely unspecified choices as defaults, not owner decisions. A missing detail does not cancel the rest.

Compact internal record example (illustrative, not a new owner-approved batch or fixed palette):
```yaml
batch: existing-batch-id
brief_revision: 1
objective: independent kitchen prop sprites
requirements:
  - id: R01
    rule: flat irregular geometric paper planes; natural muted material tones
    check: compare actual art to inspected Batch 05 reference
  - id: R02
    rule: independent complete pot body and lid, including hidden opening
    check: inspect both parts isolated and open/closed
  - id: R03
    rule: genuine transparent background; safe alpha padding
    check: inspect alpha channel and dark/light backgrounds
  - id: R04
    rule: preserve previously approved asset IDs and untouched artwork
    check: compare immutable hashes and approved visual details
delta: none
```
For a scene, replace isolated-prop criteria with relevant environment requirements; never blindly impose transparent background on a full scene or motion requirements on a static-only prop.

## 2. Every generation = full applicable brief + narrow delta
Before each image call, re-anchor to the actual locked reference and the brief. Include the entire compact set of relevant requirements in generation context, plus exact requested changes and what must remain untouched. If the image tool has no explicit prompt field, establish these constraints in its supported conversation/reference context; do not claim hidden tool inputs were supplied. Do not use failed output as the sole visual reference. In a multi-sheet batch, select the appropriate subset while carrying shared invariants and tracking all expected outputs. Preserve approved components without redrawing.
- Feedback "make shapes more angular" adds a local delta; it does not waive transparency, natural color, anatomy, scale or independent complete components.
- Feedback "fix the camera" does not authorize changes to lesson order, NPC identities, state logic, runtime UI or approved master artwork.
- If constraints conflict, prefer explicit latest owner decision for that exact criterion; retain every nonconflicting requirement. Record superseded ID and reason in the same brief, bump revision. No implicit relaxation after a failed attempt.

## 3. Inspect the generated output before promoting it
Review actual pixels, not the prompt or generator's self-description. For each applicable locked ID mark PASS/FAIL/UNVERIFIED/N/A and evidence; N/A requires a concrete stage/scope reason, not a workaround. Check the requested delta AND preserved invariants. Where technical checks are possible use the existing scripts/QA pipeline (alpha, bounds, dimensions, source hash, component ownership/registration); visual style, anatomy, semantic meaning and exposed geometry need actual visual review. Distinguish art candidate, rig candidate and release readiness. A missing image, wrong deliverable, failed or unverified applicable requirement is not a PASS. Do not use it as a new master or promote it as ready. If the tool exposes an intermediate directly to the user, identify it as rejected/unverified rather than pretending it was filtered.
Fix only the failing scope while retaining the brief; after repeated failure follow AGENTS.md fail-fast and change approach or report the exact blocker. Keep accepted unaffected elements. No extra owner review for routine internal corrections; real new visual approval still required.

## 4. Resume and learn
On Next, context compression, new chat or retry after failure, recover the exact current brief revision, approved reference/asset identities, applicable criteria and last rejected/accepted status. Rebuild from original owner requirements and current approved decisions if working copy unavailable; do not infer missing scope from latest generated image. If a required source cannot be recovered, block only affected work and do not improvise a replacement. At handoff keep the brief with existing manifest/evidence; add recurring lessons to the relevant module, not the entrypoint.
This is a procedural context and review gate. It cannot guarantee that the image model follows every requirement or that a future assistant actually applies it; truthful visual/technical evidence is required.

## 5. Generation reliability upgrade — v2.8.3 protocol (2026-12-11)
This is mandatory for all generations, not a prompt gallery. It strengthens sections 1–4 and the root fail-fast contract after repeated Hẻm Hanzi extension failures. Existing master protection and art direction remain unchanged.

### G0 — Choose a workflow before calling a generator
- Classify the operation: new art, local edit, style transfer, exact-layout composition, outpaint, or technical raster assembly. A model is a painter, not a reliable pixel editor, scene graph or constraint solver.
- Separate editable artwork from immutable pixels, layout constraints, dynamic assets and prohibited content. Choose the smallest editable region with sufficient native pixel budget. Never squeeze a long scene into a fixed portrait canvas or replace an approved image just to make room.
- Record actual supported tool capabilities before committing: native size/aspect, explicit mask, reference selection, seed, control image and output access. Built-in image generation may infer instructions from conversation and may not expose mask, seed, explicit prompt, exact dimensions or model selection. Never claim these were set when unavailable. API/CLI and local diffusion are separate execution modes, not automatically free or installed. No automatic external service, key, cost or private-master upload.
- Use image generation for actual artwork. Use deterministic raster assembly (Pillow/Canvas or existing tools) for exact placement, preservation, cropping, masking, registered exports and local color correction of generated pieces; not for synthesizing substitute art. Keep raw generated candidate and approved source unchanged.

### G1 — Layout contract, reference roles, generation context
- Make a concise positive specification: deliverable and crop boundary first, then exactly numbered required objects and their unambiguous top-to-bottom/left-to-right positions, scale, camera, material palette, light and output. Separate exclusions and invariants. Avoid contradictory references or unnecessary decorative examples. Use fixed source/reference roles: approved original = immutable content and palette; optional layout guide = spatial constraints only; Batch 05 = object/material style; Lão Lý = character shape language; Group 01 = environment style/camera/composition; specific approved character/asset = identity; rejected output = defect evidence only, never sole source.
- For exact layouts, prepare a non-art spatial guide with labeled bounding boxes and path endpoints (or a region/mask when supported). It is a conditioning/debug artifact, not a final illustration. For multi-stage scenes allocate each required element its own region and count; validate relative positions before style polish. Where available, use compatible structural conditioning (edge/depth ControlNet) plus separately weighted style conditioning (IP-Adapter); neither guarantees compliance.
- If prior generated images introduce unwanted objects or repeat the source, reset reference context to the approved original and local boundary crop only where the tool permits. If reference selection/context cannot be controlled, switch method rather than repeatedly asking the same generator to obey a longer negative list.
- Request highest suitable native resolution, record measured pixels rather than promised quality. No upscaled preview represented as native HD. Separate panels/tiles or independently generated assets when the native pixel budget cannot support the full composition.

### G2 — Exact-source outpainting (vertical or horizontal)
- Let approved source be W×H. For bottom extension reserve a new W×E region; keep source at (0,0), no resize, warping, redraw or palette adjustment of source. Choose E from required scene content and native generation budget, not forced output aspect. Use only a narrow source boundary context band (initial proposal 64–192 px at W=1024, adapt to scene) plus the new region; avoid feeding the whole source as an image to be re-rendered if the tool cannot lock it.
- Prefer padded canvas and explicit outpaint mask if supported. Treat mask as guidance, not proof of pixel preservation. Generate extension/context tiles at native scale; if no explicit mask is possible, generate an independent extension using a boundary reference and layout guide if supported. Reject a result containing the original full group instead of the specified new region. Do not extract a compressed sliver from a redrawn whole scene and stretch it.
- Inspect continuation path and terrain at both sides of seam. Align actual path entry width, center, stone grain, perspective and adjacent terrain silhouette; adjust/blend only the NEW side. If no compatible extension exists, do not fake seamlessness with a crossfade, stretched texture or duplicated scene. Keep separate candidates and explicitly report the generator limitation.
- Assemble lossless PNG at W×(H+E) using direct copy of the decoded original pixels followed by the extension. Preserve original source file bytes separately with SHA-256. Verify every channel of the original region equals the original decoded raster (numpy array_equal or equivalent); require zero changed pixels and exact dimensions/offset. Verify again after save/reopen. For alpha, do not use an RGB-only or alpha-only diff. Any nonzero delta fails preservation. Original color profile handling must be explicit; no silent conversion of the locked pixel array.
- For local edits, similarly composite the accepted region into a copy of the original with a registered mask and verify equality outside the allowed region. Never claim pixel preservation from visual similarity alone.

### G3 — Palette and art continuity
- Sample comparable material regions from the actual approved scene (wood, plaster, tile, stone, foliage, water) rather than global color averages. Compare measured sRGB/Lab patches, lightness, chroma, hue and tonal spread at native and game scales. Document sampled coordinates or masks, with actual before/after values when correcting. Use per-material bounded correction or local histogram matching on the candidate only, keeping paper grain, material distinctions and texture; global histogram matching is diagnostic/optional, not a universal style fix. Inspect seam and side-by-side reference at the same scale. A single numerical threshold cannot certify visual consistency.
- No invented ornament, lettering, foliage/props reserved for animation, water effects or duplicate architectural features. Keep base environment and animation layer scopes separate. A flat background is not a rig; moving elements require independently authored or validated extracted layers.

### G4 — Hard rejection and retry budget
- Before promotion check exact count and ordered positions, required empty regions/exclusions, reference invariants, scale, semantic clarity, actual dimensions, geometry-first style, color/seam and applicable alpha/registration. Use machine checks for measurable pixel/geometry invariants and visual inspection for artwork. Save brief and rejected candidate IDs with failed requirement IDs. Never call the generator description a QA result.
- After first failed attempt, identify failed constraints and change something concrete (crop/region, layout condition, references, mask, decomposition or tool). At most one corrective retry on the same method. If the same hard requirement fails again, STOP that route; switch to a genuinely distinct compatible method (e.g. masked extension or independently generated tiles + deterministic assembly) if available. Otherwise report the exact blocked capability. Do not generate a third near-identical picture or call a noncompliant output a master. If a built-in tool displays raw generations immediately, be transparent; cannot promise to hide rejected outputs.
- Review final assembled image at 100%, intended game-scale and relevant viewport, not just individual pieces. Record which checks were actually run. No aesthetic approval implied.

### Regression fixture — Hẻm Hanzi group extension
Retain these constraints for the current group-01 → group-02 work (not a universal rule for unrelated maps). Group 01 is the exact owner-supplied image; do not regenerate or downscale. Group 02 is new content below its existing gate: exactly three lesson houses in top-to-bottom order right, left, right; one review gate after all three; left-side pond with bare water and rock banks; no lotus, lily pads, bridge, ornamental props, lettering or baked dynamic decorations. The original group-01 decorations remain untouched. Continuous central stone route, matched geometry, muted material palette, same scale and highest suitable native resolution. No duplicated old gate in extension, no new sky or distant horizon. Final deliverable is original plus new extension as a continuous map (and separate extension source for future groups). Verify original decoded pixel equality, house count=3, side sequence R/L/R, review gate count=1, forbidden decorations absent, path seam and material palette. This fixture remains BLOCKED for artwork until a compliant candidate is actually generated and assembled; this documentation is not a visual PASS.

### Reviewed free-to-read research and reuse boundaries
Research reviewed 2026-12-11. Techniques adapted into the above original procedure; no third-party code or model copied/installed.
- OpenAI ImageGen skill (Apache-2.0 for skill): https://github.com/openai/skills/tree/main/skills/.system/imagegen ; prompting: https://developers.openai.com/api/docs/guides/image-prompting ; API masks and limits: https://developers.openai.com/api/docs/guides/image-generation . Native built-in vs paid API capability distinction; explicit invariants and compositing for exact pixel preservation.
- Skill discovery, not automatic install: https://github.com/zhuyansen/awesome-ai-image-skills ; https://github.com/wuyoscar/GPT-Image2-Skill ; https://github.com/layerai/skills (source-first edits, avoid repeated re-render drift). Directory claims are not security clearance; audit exact revision, license, scripts and data/network behavior before use.
- Diffusers outpainting: https://huggingface.co/docs/diffusers/en/advanced_inference/outpaint ; inpainting: https://huggingface.co/docs/diffusers/en/using-diffusers/inpaint ; structure: https://huggingface.co/docs/diffusers/main/api/pipelines/controlnet ; style: https://huggingface.co/docs/diffusers/en/using-diffusers/ip_adapter . Diffusers code Apache-2.0; separate checkpoint licenses and hardware requirements must be verified.
- ComfyUI (GPL-3.0): https://github.com/Comfy-Org/ComfyUI ; outpaint node workflow: https://github.com/Comfy-Org/workflow_templates/blob/main/site/knowledge/concepts/outpainting.md ; Krita AI Diffusion (GPL-3.0): https://github.com/Acly/krita-ai-diffusion . Optional local tools, not installed or executed here. GPL obligations apply to copied/distributed code; no code imported. Local compute and model availability are not guaranteed free.
- Raster verification: https://pillow.readthedocs.io/en/stable/reference/ImageChops.html ; palette normalization: https://scikit-image.org/docs/stable/auto_examples/color_exposure/plot_histogram_matching.html . Use already available libraries or verify license/dependency before adopting. Existing Paperwood art references and license boundaries still govern. Research is not proof of runtime compatibility or a trained model upgrade.
