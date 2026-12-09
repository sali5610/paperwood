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
