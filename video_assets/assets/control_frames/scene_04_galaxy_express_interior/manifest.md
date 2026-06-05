# Scene 04 Control Frames: Galaxy Express Interior Administrator Beat

These control frames are for the first Scene 04 train interior beat: Bai Wei is selected as temporary administrator and counts the six summoned humans.

They are control frames / storyboard assets only. They are not final video frames.

## Approved Anchors

| Anchor | Path |
| --- | --- |
| Six-person identity lineup | `../../characters/lineup/characters_lineup_concept.png` |
| Empty megastructure hall | `../../locations/galaxy_express_megastructure_hall/galaxy_express_megastructure_hall_empty_v1.png` |
| Staging guide | `../../locations/galaxy_express_megastructure_hall/six_person_staging_v1.md` |
| Shot plan | `../../../scene_04_galaxy_express_interior/scene04_admin_counting_shot_plan_v1.md` |

## Current Control Frames

| File | Status | Beat | Use |
| --- | --- | --- | --- |
| `cf01_hall_scale_arrival.png` | approved control frame | Hall scale / arrival | Use as the opening control point: humans are small, the hall overwhelms them, no modern train elements. |
| `cf02_bai_wei_admin_counting_v4.png` | approved control frame | Bai Wei counts | Copied from the preferred Bai Wei v4 action reference. Use as the main administrator action control point. |
| `cf03_roles_split_tension.png` | approved control frame | Roles split | Use as the group-reaction control point: Zhou Lei investigates, Lu Changming separates, Shen Manqiu recoils, Ruan Yuqian questions. |
| `cf04_bai_wei_burdened_authority.png` | approved control frame | Uneasy authority | Use as the emotional handoff: Bai Wei realizes the train has assigned responsibility to her. |

## QC Notes

- All four frames keep the Galaxy Express interior as a superior-civilization megastructure rather than a modern train carriage.
- No random passengers should be introduced in future revisions.
- Frame-to-frame identity drift remains the main risk. Future generation should keep the approved lineup as the identity anchor.
- `cf02` currently has the strongest Bai Wei administrator action.
- `cf01` has the strongest scale read.
- `cf03` is useful for role behavior but should be checked carefully if used for close character continuity.
- `cf04` is the clearest emotional handoff for Bai Wei's burdened authority.

## Video Generation Notes

For an AI-video model pass:

- Use `cf01` as the opening/first control image.
- Use `cf02` as the middle control image.
- Use `cf03` as the later group-reaction control image.
- Use `cf04` as the final emotional handoff control image.
- Target duration: 8-12 seconds.
- Motion should be restrained: slow observational camera, slight character turns, Bai Wei's counting gesture, Zhou Lei's inspection movement, subtle group separation.
- Do not generate a fast push-in, handheld panic shot, or glossy trailer reveal.
- Do not call the result final unless it is continuous-frame video or true 3D render.

Prepared upload pack:

`../../generated_video_inputs/scene_04_galaxy_express_interior/dreamina_admin_counting_v1_20260604/`

## Needed Next

- A video-model pass using these four frames.
- A short animatic timing document if Remotion is used for preview only.
