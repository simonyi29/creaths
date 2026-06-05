# Character Asset Index

This folder contains reusable character assets for `银河特快：木卫二召唤`. Each character has a folder, reference images, and a manifest that states what exists and what still needs to be generated.

## Current Packs

- `01_chu_yi/`: 楚逸。Full starter pack: original references, full-body, scene actions, expression sheet, and QC notes.
- `02_bai_wei/`: 白薇。Reference image only.
- `03_ruan_yuqian/`: 阮宇茜。Reference image only.
- `04_zhou_lei/`: 周磊。Reference image only.
- `05_lu_changming/`: 陆长明。Reference image only.
- `06_shen_manqiu/`: 沈曼秋。Original and clean references.
- `lineup/`: Six-character lineup image.

## Organization Rule

Each character should eventually have:

- `references/`: original or approved identity references.
- `full_body/`: clean full-body assets for consistency and compositing.
- `scene_actions/`: story-specific stills for keyframes and video-model control.
- `expression_refs/`: restrained expression and performance references.
- `manifest.md`: asset list, QC notes, and next needed variants.

Do not leave new character images only under scene-specific folders or generator cache directories.
