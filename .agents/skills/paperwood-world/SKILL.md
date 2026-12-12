---
name: paperwood-world
description: Plan, build, revise or review Paperwood Living World maps for HSK 2 and later courses, including Vietnamese requests for bản đồ, làng, terrain, đường đi, cầu, cổng, bố cục, chiều sâu and chuyển động. Use alongside paperwood-art for artwork.
---

# Paperwood Living World

Apply these decisions from the first sketch onward. For the current project fetch the latest sali5610/paperwood AGENTS.md, paperwood-art/SKILL.md, SPATIAL.md and LIVING_WORLD.md. Inspect original private Batch 05, Lão Lý and Hẻm Hanzi Group 01 references before generating assets. Follow PW-CAM-01.

## Design a new map

- Start with the actual course and lesson themes. Allocate three distinct lesson buildings and one cumulative review gate per group. Plan every group, junction, branch and sight line together before detailing any village. Preserve the arrival narrative from the previous map. HSK 1 ends at Daxing for the flight to HSK 2. Derive the next destination from the new course.
- Give each group its own silhouette, water system, path curvature, entry and exit. Do not clone, mirror or merely recolor a previous composition. The five groups, exact coordinates, durations and airport finale belong to HSK 1. Determine the new group count from the new curriculum.
- Use continuous terrain in geometric 2D cut paper. No pages, hinges or page turns. Start near 20% layered sky and distant hills, 70% playable middle ground, 10% foreground bank and water. Preserve scale, perspective, muted paper tones and a uniform source resolution at maximum zoom. Regenerate mismatched views. Keep parallax independent of walkable depth.

## Lay out the walk

- Keep three playable elevations per village. Continue all three terrain bands across the map, including places nobody visits. Compose appropriate secondary scenery there, such as terraced crops, orchards, bamboo, rocks, docks or flowing water. Preserve actual stream openings. Never trim a tier to the path bounds or fill the frame with repeated props.
- Two consecutive destinations may share a level. For every sliding triple of houses and review gates along the main route, including across village borders, vary at least one elevation. Check silhouettes separately. Leave visible negative space between roofs, posts and doors. Avoid long empty walks, compulsory climbs, repeated sawtooth slopes and distance hidden by speeding up the actor.
- Honor visible ground. Take the existing forecourt in front of both posts. Never invent a bypass behind the gate. Match the bridge deck to the approach and both landings. If the next house sits higher, provide a landing before its ascent. Keep water under the span, support both abutments and put the near rail in front of the actor. Separate roof, posts and moving details for correct occlusion.
- Derive terraces from foot contacts, full foundation widths, thresholds, pier bases, stair treads, ramps and the camera projection. Connect the door to its courtyard. Build soil and retaining faces under paths. No floating building, stair, tree or road. Share one contact at each seam and overlap the adjoining scenery.
- All lessons and gates stay open in both directions. Provide meaningful shortcuts and optional high routes. Passing a gate never forces review, score checks or lesson order. Keep approved geometry fixed outside the requested delta.

## Review scale and overlap before artwork

- Place a standing character on each support plane. Use the same camera scale for everything on that plane. Measure visible silhouettes from contact to top, excluding transparent padding. Interpolate scale during elevation changes while keeping planted feet registered. Screen Y alone cannot decide height or depth.
- Compare one facade at a time. Reduce the number of shopfronts to fit the street. Preserve door clearance, storeys and credible relative size next to small houses. Check individual fruit, sheaves, stalls and furniture as well as the full cluster. Compare mature tree crowns with nearby eaves. Show a shared baseline sheet and actual portrait frames. HSK 1 trial ratios are references only.
- Test the entire projected footprint. Leave a level landing between a bridge abutment and first stair, and between the last tread and a gate. Keep both gate feet on the courtyard. Check full ramp faces against water, planting and docks. Keep buildings on solid support at the surrounding street elevation unless a grade change is intended. Never carve a pit just to frame a building.
- Inspect both approaches and the midpoint, including branches. Keep water behind banks, the actor between rails and the front rail clear of landings. Save changes to the current review source and plan. Report conflicts with earlier route rules explicitly. Do not relax other maps or silently mark a review as approved.

## Courtyards and lesson readability

- Render courtyard ground before props, paths, treads, rails and architecture. Clip each court to its own terrace. Size it from the footprint and threshold, never stretch the whole court to the navigation anchor. Keep only a narrow approach where needed. Keep the sill and attached signage with the facade.
- Check recognition at phone size with neighboring shops in view. Preserve physical sizes, reserve negative space and local contrast around entrances, and try a consistent in-world lesson marker. Keep scenery opaque. Check the actual numbered markers against doors, signs, moving characters and gate silhouettes. Use a floating board above the visible roof edge, never a numbered pennant. Match the supplied Hẻm Hanzi cream paper, wood frame, lesson number, title, progress dots and completion mark. Project a permanent bottom-center anchor above each roof. Clip naturally at the viewport boundary. Never clamp to the screen edge, change size on focus, follow the actor, or reposition a label while panning. Scale labels only with zoom. Check partial exits and re-entry in both directions. Use a fixed zoom range with a closer initial frame, pinch, buttons and reset. Scale the whole world uniformly and verify every stop at the limits and default. Keep example progress separate from actual learner data.

## Validate and hand off

Use the current map JSON with node scripts/check-world.mjs MAP.json from this skill directory. See paperwood-art/approved/hsk1-route.json in sali5610/paperwood for the schema and regression example. Build fresh data for each map. Nodes use world x, unprojected y and z. Scene routes use local x, projected y = y minus z, z and incoming edge type. Use z values 0, 100, 200. Edges are bidirectional. Provide terraces with sorted rear and crest polylines, foundation records with center x, contact y, width w and z, and levelRuns for approaches intended to be flat. The current checker samples the foundation at unit spacing with four projected units of clearance.

Render the full connected route and check branches in both directions. Inspect actual portrait frames at each join, maximum zoom and each landing, plus desktop and tablet layouts. Check contact, silhouette gaps, depth, parallax, image sharpness, water flow and camera pacing manually. The geometry checker cannot establish visual quality. Use the actual layered assets for preview, export and animation. Record ID, pivot, support, state, movement range, transition, occluder and revealed backing. Keep load-bearing structures stable.

Show only the current consolidated review. Preserve approved masters privately with checksums. Update the course handoff and repository at approval. Scope approval to the reviewed work. A route or terrain approval does not authorize publishing an unfinished demo. Only use the project's existing Asset Lab URL for requested releases.

## Road continuity (2026-12-13)

Curve the walking line and both road edges into stair treads together. Avoid caps, curbs around dead ends or crosswise strips to disguise breaks. Transition materials along the direction of travel. Move obstructing foundations back and leave room for the actor to turn. Inspect both directions and shortcuts, including the approach, first contact and exit. Keep terrace silhouettes stable while panning. Use the approved Phase 2 handoff in paperwood-art/LIVING_WORLD.md for HSK 1.
