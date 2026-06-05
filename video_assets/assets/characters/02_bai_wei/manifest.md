# Bai Wei Character Asset Pack

白薇的素材包用于锁定“成年人、教师、保护者、秩序维持者”的角色功能。她不是英雄式战斗角色，核心是压力下的克制判断和对楚逸的下意识保护。

## Character Lock

- Name: 白薇
- Age read: early 30s
- Role: 高中女教师，六人中最先承担保护和组织功能的人
- Core read: 冷静、疲惫、观察型、把恐惧压在动作下面
- Costume anchor: 米白/暖白西装外套，白衬衫，黑色长裤，浅色低跟鞋，教师包或文件夹痕迹
- Performance rule: 保护动作要下意识、克制，不摆英雄姿态；恐惧靠眼神和停顿，不靠大喊

## Current Assets

| File | Type | Use |
| --- | --- | --- |
| `references/bai_wei_scene01_teacher_reference.png` | source reference | Original single-character teacher reference. |
| `full_body/bai_wei_full_body_teacher_v1.png` | clean full-body asset | Baseline costume, posture, and identity reference. Use for character consistency. |
| `scene_actions/bai_wei_classroom_protect_chu_yi_v1.png` | scene action backup | Classroom protection beat with Chu Yi. Useful for posture and staging, but contains paper-like marks; prefer v2 for clean keyframe work. |
| `scene_actions/bai_wei_classroom_protect_chu_yi_v2_clean.png` | scene action | Clean classroom protection beat with Chu Yi. Preferred reference for Scene 02/03 classroom summon continuity. |
| `scene_actions/bai_wei_train_cabin_checking_passengers_v1.png` | scene action | Galaxy Express cabin beat: Bai Wei counting/checking passengers and calming the group. |
| `scene_actions/bai_wei_galaxy_express_admin_checking_six_v3_candidate_a.png` | scene action candidate | Improved six-person administrator beat with better identity continuity, but still slightly poster-like in group spacing. |
| `scene_actions/bai_wei_galaxy_express_admin_checking_six_v3_candidate_b_preferred.png` | scene action candidate | Preferred current candidate: Bai Wei counts as temporary administrator while the other five react in a more believable dispersed blocking pattern. |
| `scene_actions/bai_wei_galaxy_express_admin_checking_six_v4_observational_preferred.png` | preferred scene action | Current best control reference for the train interior administrator beat. The camera observes from behind/near Bai Wei, the group is dispersed by action, and the hall reads as a superior-civilization megastructure. |
| `scene_actions/bai_wei_europa_helmet_check_v1.png` | scene action | Europa preparation beat: helmet seal check, protective focus, practical pressure-suit harness. |
| `expression_refs/bai_wei_expression_sheet_v1.png` | expression reference | Three restrained expressions: controlled fear, protective focus, quiet resolve. |

## Rejected / Backup Assets

| File | Status | Reason |
| --- | --- | --- |
| `scene_actions/bai_wei_galaxy_express_giant_civilization_hall_checking_six_v2.png` | rejected for final shot planning | The megastructure interior direction is useful, but the background five people do not match the approved six-person lineup and the staging reads like a poster lineup rather than a real scene. Do not use as the official six-person train interior reference. |

## QC Notes

- New assets preserve the white blazer, white blouse, black trousers, shoulder-length black hair, and restrained teacher identity.
- `bai_wei_full_body_teacher_v1.png` is the strongest identity lock and should be used before generating future variants.
- `bai_wei_classroom_protect_chu_yi_v2_clean.png` is preferred over v1 because it avoids visible paper/text artifacts.
- `bai_wei_train_cabin_checking_passengers_v1.png` includes background passengers and should be used as a scene-action reference, not as a clean single-character cutout.
- `bai_wei_galaxy_express_giant_civilization_hall_checking_six_v2.png` should not be used for continuity because the six-person identities drift from the approved lineup.
- `bai_wei_galaxy_express_admin_checking_six_v3_candidate_b_preferred.png` is the best current direction for the train interior administrator beat: the hall reads as a superior-civilization structure and the group blocking is less poster-like.
- `bai_wei_galaxy_express_admin_checking_six_v4_observational_preferred.png` supersedes v3 for shot planning because the over-the-shoulder/side-behind camera reduces poster staging and makes Bai Wei's administrator action feel like an observed scene.
- `bai_wei_expression_sheet_v1.png` has large negative space, but the three faces are useful for restrained performance direction.
- These stills are concept/control assets, not final video frames.

## Next Needed Variants

- Back view and side view full-body references.
- Clean cutout/chroma-key version for compositing.
- Hands-only details: hand on Chu Yi's shoulder, hand sealing helmet ring, hand raising a calm-down gesture.
- Interaction asset with 阮雨倩 challenging her authority inside the cabin.
