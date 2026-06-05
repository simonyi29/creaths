# Scene01 Dynamic Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn scene 01 from a static image-like pan into a real 9:16 short-video animation with layered motion, visible speed variation, and an asteroid gravity interaction.

**Architecture:** Keep the existing Remotion project and assets. Add a pure motion helper for testable timing values, then render those values in `Scene01.tsx` with parallax stars, foreground shards, non-linear train movement, gravitational pulse, and final broadcast timing.

**Tech Stack:** Remotion, React, TypeScript, Node script checks, existing PNG/WAV assets.

---

### Task 1: Motion Contract

**Files:**
- Create: `scene01_remotion/scripts/check-scene01-motion.cjs`
- Modify: `scene01_remotion/package.json`
- Create: `scene01_remotion/src/scene01Motion.ts`

- [ ] Add a Node check that compiles `src/scene01Motion.ts` and asserts dynamic behavior:
  - Train travels more than 900px horizontally by frame 170.
  - Train has a faster mid-shot burst than the opening drift.
  - Foreground debris crosses more than 1200px.
  - Primary shard approaches the train, then rebounds after the gravity pulse.

- [ ] Run `npm run check:motion` and confirm it fails before the helper exists.

- [ ] Implement `getScene01Motion(frame, durationInFrames)` with deterministic values for camera, train, debris, gravity, and fade.

- [ ] Run `npm run check:motion` and confirm it passes.

### Task 2: Remotion Scene Upgrade

**Files:**
- Modify: `scene01_remotion/src/Scene01.tsx`

- [ ] Replace static linear train movement with `getScene01Motion`.
- [ ] Add star/debris parallax layers driven by frame values.
- [ ] Animate a visible gravity event: shard approach, hold, tremble, rebound, expanding pulse rings.
- [ ] Add short-video energy without breaking the NASA-scale rule: limited camera shake, foreground streaks, no dense asteroid field.

### Task 3: Render And Verify

**Files:**
- Modify output: `scene01_remotion/renders/scene01_deep_space_visitor.mp4`
- Modify output: `video_output/scene01_deep_space_visitor.mp4`

- [ ] Run TypeScript check.
- [ ] Render QC stills at early, middle, and late frames.
- [ ] Inspect stills visually for nonblank output, vertical composition, train visibility, and no text pollution.
- [ ] Render the final MP4 and copy it to `video_output/scene01_deep_space_visitor.mp4`.
