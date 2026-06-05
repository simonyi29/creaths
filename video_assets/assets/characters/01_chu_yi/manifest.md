# Chu Yi Character Asset Pack V1

楚逸的素材包用于全片分镜、关键帧、人物一致性和后续视频模型控制。当前版本以“普通高三学生被卷入深空事件”为核心，不把他塑造成英雄式主角。

## Character Lock

- Name: 楚逸
- Age: 18
- Role: 高三学生，主响应者
- Core read: 普通、观察型、反应慢半拍，用玩笑压住恐惧
- Costume anchor: 深蓝/藏青校服运动外套和裤子，白色 polo，旧白球鞋，背包或学生身份痕迹
- Performance rule: 恐惧靠眼神、手指、停顿和呼吸表现，不靠大喊或英雄凝视

## Assets

| File | Type | Use |
| --- | --- | --- |
| `references/chu_yi_original_reference.png` | source reference | Original single-character image retained for identity comparison. |
| `references/chu_yi_scene01_student_reference.png` | scene reference | Original Scene 01 student concept, retained for continuity with earlier shot planning. |
| `full_body/chu_yi_full_body_school_uniform_v1.png` | clean full-body asset | Baseline costume, posture, and identity reference. Use for character consistency. |
| `scene_actions/chu_yi_classroom_pen_hover_reaction_v1.png` | scene action | Classroom summon beat: pen hovering, controlled fear, late-evening school setting. |
| `scene_actions/chu_yi_train_window_earth_recede_v1.png` | scene action | Train cabin emotional beat: hand on window, Earth as distant blue point. Strongest current action asset. |
| `scene_actions/chu_yi_europa_helmet_airlock_v1.png` | scene action | Europa preparation beat: holding helmet, pressure suit, fear under control. |
| `expression_refs/chu_yi_expression_sheet_v1.png` | expression reference | Three restrained expressions: observe, forced joke, controlled fear. |

## QC Notes

- All generated assets are saved in the project workspace, not only in the generator cache.
- No visible watermark or subtitle was found during visual inspection.
- The classroom and train-window assets preserve the ordinary-student identity best.
- The Europa helmet asset shifts him into mission gear; keep the school-uniform visual echo when generating later variants.
- Do not use these stills as final video. They are concept/control assets for keyframes, video models, or future 3D/2D compositing.

## Next Needed Variants

- Back view and side view full-body reference.
- Clean cutout/chroma-key version for compositing.
- Interaction asset with 白薇 protecting him.
- Hands-only detail: finger frozen over test paper, hand against train window, trembling hand on helmet seal.
