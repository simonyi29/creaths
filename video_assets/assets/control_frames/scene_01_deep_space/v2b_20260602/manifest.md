# Scene 01 V2B Control Frames

This folder contains the V2B-only control-frame set for the first scene, `深空来客`. These are video-model control frames, not a final video.

## Canonical Vehicle

Use the V2B Galaxy Express design only:

- Monolithic silver-black armored hull.
- Blunt faceted wedge prow.
- No cockpit, no windshield, no passenger window row.
- Heavy underside keel and ring-like gravity field projectors.
- Integrated armor plates, not separate rectangular carriages.
- Tapered gravity-spine tail.
- Sparse low-intensity blue-white gravity seams.

## Frame QC

| File | Beat | Status |
| --- | --- | --- |
| `v2b_cf01_extreme_wide_entry.png` | 0-2s, extreme wide entry | Usable. Scale is strong; train is very small, which is correct for the opening. |
| `v2b_cf02_three_quarter_front_approach.png` | 2-4s, front approach | Strong. Best continuity match for the approved V2B front design. |
| `v2b_cf03_near_camera_pass.png` | 4-6s, near-camera pass | Strong. Good metal mass and underside gravity structures. |
| `v2b_cf04_tail_recede_gravity_spine.png` | 6-8s, tail recede | Usable with caution. Tail is much better than earlier drafts, but may still drift in video generation. |
| `v2b_cf05_return_to_cosmic_scale.png` | 8-10s, return to scale | Usable. Restores cosmic scale and leaves room for broadcast audio. |

## Fail Conditions

Reject a generated video if it shows:

- Side-only sliding instead of approach, pass, and recede.
- A cockpit windshield or high-speed rail nose.
- Separate passenger carriages replacing the V2B monolithic hull.
- Wheels, rails, headlights, smoke, fire, exhaust flame, logos, or readable text.
- The train moving like a flat sticker over the star field.
- Tail, nose, or underside gravity structures changing into a different vehicle.
- Less than 24fps or a static-image slideshow pretending to be video.

## Required Output Standard

The final 10 second scene must be continuous video at 24-30fps. These images are only control frames. Remotion or editing software may be used for audio, color, and final assembly, but not to fake the train's motion from static images.
