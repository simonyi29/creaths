# Scene 01 Train Asset Design V2

The Galaxy Express must read as a silent gravity vehicle with train memory, not as a bullet train in space. Its shape should make the first scene’s motion obvious: distant line, three-quarter approach, near-camera pass, and tail recede.

## Asset Identity

The vehicle is an unmanned interstellar express traveling on an invisible gravity corridor. It has no visible driver, no cockpit emphasis, no wheels, no rails, no exhaust, and no readable markings. Its authority comes from precision and mass, not from flames or weapons.

## Approved Shape Language

- Long silver-black modular body with subtle carriage rhythm.
- Wide wedge-like gravity nose, heavy enough to dominate the pass frame.
- Dark recessed panoramic window band, used sparingly.
- Blue-white gravity seams with low intensity, never full neon decoration.
- Underside mass and ring-like field structures, visible only when the pass angle allows.
- Micro scratches, panel variation, cold metal reflectivity, and restrained surface wear.

## Required Read States

| State | Use | Asset Requirement |
| --- | --- | --- |
| Far state | Frames 54-112 | Thin silver-blue line with a readable direction of travel, not a glowing dot. |
| Approach state | Frames 112-160 | Nose grows faster than the rear body; side panels compress into depth. |
| Pass state | Frames 160-188 | Wedge nose and underside field rings create a heavy near-camera sweep. |
| Recede state | Frames 188-239 | Tail, gravity trail, and body shrink back into the black field. |

## Material Palette

- Primary metal: cold silver, gunmetal, desaturated blue-gray.
- Windows: near-black with faint internal blue reflection.
- Gravity seams: blue-white, low opacity, thin and structural.
- Forbidden: saturated cyberpunk purple, rainbow neon, warm flame orange, readable logos, decorative decals.

## Generation Prompt

```text
Cinematic photorealistic concept art for "Galaxy Express", an unmanned interstellar train moving through deep space along an invisible gravity corridor. Long silver-black modular body, heavy wedge-shaped gravity nose, dark recessed panoramic window band, subtle carriage rhythm, underside gravity-field rings, faint blue-white structural light seams, worn realistic spacecraft metal with micro scratches, cold reflective panels, no wheels, no rails, no exhaust flame, no smoke, no logos, no readable text, no driver, no ordinary bullet train silhouette. Vertical 9:16 cold serious science-fiction film frame, vast NASA-inspired black space, sparse stars, tiny distant blue Earth point, restrained color, realistic scale, not cyberpunk, not anime, not toy-like.
```

## Keyframe-Specific Prompt Addition

```text
Near-camera pass at the 7-second beat: the wedge nose crosses the lower-right edge of frame, body angled in three-quarter depth, sparse asteroid fragments gently deflected by an invisible gravity field, a thin blue-white trail recedes into deep space, most of the vertical frame remains dark empty space.
```

## Reject Conditions

Reject the asset or keyframe if it looks like a normal high-speed rail train, if the side view is flat, if the train fills the whole frame without scale, if it has wheels/rails/smoke/flame/text, or if the motion would be impossible to infer from the silhouette.
