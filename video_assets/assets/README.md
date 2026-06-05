# Asset Library

This is the reusable asset library for `银河特快：木卫二召唤`. Put project-wide assets here by type first, then by subject. Scene folders should hold production notes and shot-specific documents, not the main reusable asset library.

## Structure

- `characters/`: characters, grouped by role.
- `locations/`: reusable place or environment assets.
- `vehicles/`: train, spacecraft, and other vehicle designs.
- `props/`: helmets, papers, tools, trophies, and other objects.
- `backgrounds/`: clean background plates.
- `keyframes/`: approved or rejected keyframes grouped by scene.
- `control_frames/`: video-model control frames grouped by scene.
- `references/`: science, style, and factual references.
- `generated_video_inputs/`: prepared upload/input packs for video-generation tools.

## Rules

- Do not leave project-bound generated assets only in generator cache folders.
- Character images belong under `characters/<role>/`.
- Scene-specific documents stay in `video_assets/scene_*`.
- Final renders stay in their render/output folders unless they become reusable visual references.
