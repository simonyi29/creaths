# Kling Upload Pack: Scene 01 V2B

Use this folder for the next video-model attempt. The images are ordered as control references for a 10 second vertical clip.

For a Chinese operator-facing prompt, generation settings, and candidate tracking table, use `generation_task_sheet.md`.

## Upload Order

1. `v2b_cf01_extreme_wide_entry.png`
2. `v2b_cf02_three_quarter_front_approach.png`
3. `v2b_cf03_near_camera_pass.png`
4. `v2b_cf04_tail_recede_gravity_spine.png`
5. `v2b_cf05_return_to_cosmic_scale.png`

## Main Prompt

```text
10-second vertical 9:16 cinematic science-fiction opening shot. Use the provided images as sequential control frames of the same V2B Galaxy Express gravity train. The vehicle must remain consistent: monolithic silver-black armored hull, blunt faceted wedge prow, no cockpit, no windshield, no passenger window row, heavy underside keel, ring-like gravity field projectors, tapered gravity-spine tail, sparse blue-white gravity seams.

The shot begins in extreme wide deep space with the train tiny against huge black NASA-inspired outer-solar-system emptiness. The train enters along an invisible gravity line. It approaches the camera in three-quarter front view; the wedge prow grows larger with real perspective compression. It then passes extremely close to camera, metal armor and underside gravity rings sweeping past with a short physical camera shock. After the pass, the camera is left behind and sees the tail recede along a fading blue-white gravity trail. End with the train small again, returning to cosmic scale with a tiny distant blue Earth point.

Motion must be continuous and physically consistent. The train cannot slide sideways like a flat image. The nose, hull, underside gravity rings, tail spine, lighting, star dust, and gravity trail must change naturally frame by frame. Sparse asteroid fragments are pushed aside by invisible gravity; no explosion, no fire, no smoke, no exhaust. Serious film-opening mood, restrained color, heavy silent object, no text, no logo, no subtitles.
```

## Negative Prompt

```text
high-speed rail, bullet train, ordinary passenger train, cockpit, windshield, driver cabin, front glass, passenger windows, separate rectangular carriages, wheels, rails, headlights, smoke, fire, exhaust flame, rocket plume, logo, readable text, subtitles, neon cyberpunk overload, cartoon, anime, toy plastic, product advertisement, dense asteroid field, huge planet, flat side sliding, image slideshow, dreamy floating, sticker motion, inconsistent vehicle shape
```

## Acceptance Gate

The output is usable only if it is a continuous video. A static-image slideshow, panning still, or side-view train sliding over stars is a failed generation.
