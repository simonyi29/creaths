# Scene 01 Galaxy Express Train Design

The first scene works only if the train reads as a heavy interstellar object moving through real depth, not as a side-view train graphic sliding over a star field. The approved direction is an A+B hybrid: a silver-black gravity-skiff train with a long body, a forceful wedge nose, modular mass, and only enough rail-train memory to support the title.

## Source Requirements

Project: `银河特快：木卫二召唤`

Scene: `深空来客`

The train enters from the solar system edge, follows an invisible gravity line, has no wheels, no rail, no exhaust flame, no driver, no logo, and no text. Small asteroid fragments stop before hitting the nose and rebound silently. Earth appears only as a distant blue point.

The scene must follow `VIDEO_AESTHETIC_GUIDE.md` and `AI_VIDEO_GENERATION_STANDARD.md`. A final 10 second video must be continuous video or true 3D render at 24-30fps. Static keyframes, panning images, and Remotion-only movement are animatic material, not final AI video.

## Train Identity

The train should feel like an artifact of an older, more advanced transport system: controlled, silent, precise, and dangerous because it does not need to display force. It is not a bullet train, not a spaceship with train decoration, and not a neon vehicle.

Use these visual anchors:

- Long silver-black body with modular mass and subtle carriage rhythm.
- Wedge-like gravity nose, wide enough to dominate near-camera frames.
- Dark panoramic window band or recessed observation slits, kept sparse.
- Blue-white low-intensity gravity seams, not decorative neon.
- Surface wear, panel variation, micro scratches, and cold metal reflection.
- No wheels, rails, pantograph, headlights, locomotive chimney, flame, smoke, logo, visible text, or human driver.

## Shape Rules

The body must support three readable states in video generation:

1. Far state: a tiny silver line in a large dark field.
2. Approach state: three-quarter front view with the nose growing faster than the rear body.
3. Pass state: near-camera nose and side panels sweep past, then the tail recedes.

Avoid a flat side elevation as the main concept. The concept art should include perspective, underside mass, and a clear front-to-rear axis so a video model can infer real motion.

## Shot Language

The train pass is a six-beat camera design:

| Time | Beat | Camera Purpose |
| --- | --- | --- |
| 0.0-1.5s | Extreme wide | Establish dark scale before showing the train clearly. |
| 1.5-3.0s | Three-quarter front approach | Show the train moving toward camera, not sliding sideways. |
| 3.0-5.0s | Compression approach | Nose grows, rear body compresses, star particles align with motion. |
| 5.0-6.3s | Near-camera pass | Nose crosses frame edge, metal reflection sweeps across lens, short physical shake. |
| 6.3-8.0s | Tail look-back | Camera is left behind; tail and gravity trail recede. |
| 8.0-10.0s | Return to scale | Train becomes small again, Earth remains a distant blue point, broadcast begins. |

Only the near-camera pass may briefly show a side-dominant view. The main visual grammar is approach, pass, and recede.

## Film Principles

Use high-level film language, not direct copying:

- `2001: A Space Odyssey`: hold empty space long enough for scale to become believable.
- `Dune`: make the object feel massive through slow approach, low information density, and disciplined color.
- `Interstellar`: give the camera inertia; it reacts to a fast object rather than floating with it.

The scene should not feel like a product reveal. It should feel like the first impossible object entering a serious science-fiction film.

## Concept Image Batch

Generate the first train design batch into:

`video_assets/assets/vehicles/galaxy_express/`

Produce three project-bound images:

1. `train_design_a_front_approach.png`
   - Three-quarter front approach, nose dominant, long body receding into depth.
2. `train_design_b_pass_close.png`
   - Near-camera pass frame, wedge nose and metal panels crossing lens, no text.
3. `train_design_c_tail_recede.png`
   - Tail and gravity trail receding into deep space, train getting small again.

These are concept/control images, not final video. If approved, they become inputs for a video model or a true 3D render plan.

## Prompt Backbone

Use this backbone for concept generation:

```text
Cinematic photorealistic science-fiction concept art for "Galaxy Express", a silent unmanned interstellar train traveling through deep space along an invisible gravity line. Silver-black modular long body, wedge-like gravity nose, dark recessed panoramic window band, sparse blue-white gravity seams, realistic worn spacecraft metal, no wheels, no rails, no exhaust flame, no logos, no readable text, no driver, no cartoon style, no ordinary bullet train proportions. Vast NASA-inspired dark space, sparse stars, distant tiny blue Earth point, restrained color, serious film opening mood.
```

Per-image camera additions:

- Front approach: `three-quarter front view, nose growing toward camera, rear body compressed by perspective`.
- Pass close: `near-camera pass, nose crossing frame edge, metal reflections sweeping past lens, strong perspective, short physical camera shock implied`.
- Tail recede: `camera left behind, tail receding into depth, faint gravity trail, train shrinking back into cosmic scale`.

## Quality Gate

Reject any image that shows:

- High-speed rail silhouette as the main read.
- Side-only flat train angle.
- Wheels, rail, headlights, smoke, flame, logo, signage, or driver cabin.
- Neon cyberpunk decoration that overwhelms the metal body.
- Train filling the whole frame without a reason.
- Star field and train moving as if pasted together.
- Soft, dreamy, drifting, or weightless "floating asset" feeling.

The accepted concept must make the next step obvious: the viewer should understand where the nose is, where the tail is, how the object would approach camera, how it would pass, and how it would leave.
