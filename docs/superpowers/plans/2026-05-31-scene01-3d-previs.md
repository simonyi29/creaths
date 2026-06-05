# Scene01 3D Previs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 10-second, 30fps, 300-frame vertical 3D previs for Scene 01 so the train movement has real perspective change instead of static keyframe motion.

**Architecture:** Create one standalone Python renderer that projects simple 3D train geometry, starfield layers, wake particles, camera shake, and audio into a finished MP4. The output is labeled as 3D previs and must not be presented as final AI-generated video.

**Tech Stack:** Python, Pillow, NumPy, imageio-ffmpeg, rawvideo pipe to H.264 MP4.

---

### Task 1: Procedural 3D Renderer

**Files:**
- Create: `D:\code\code\creaths\render_scene01_3d_previs.py`
- Output: `D:\code\code\creaths\video_output\scene01_deep_space_visitor_3d_previs.mp4`

- [ ] **Step 1: Define constants and projection**

Use 1080x1920, 30fps, 300 frames. Define `project(point, focal, camera_shake)` to convert train/world coordinates into screen coordinates.

- [ ] **Step 2: Render continuous frame sequence**

For each frame, compute train position from lower-left far space, toward the camera at 5 seconds, then upper-right far departure. Draw the train from 3D car segments with changing apparent scale.

- [ ] **Step 3: Add physical cues**

Add sparse parallax stars, direction-aligned wake particles, near-pass motion blur lines, short camera shake at the 5-second pass, and fading departure wake.

- [ ] **Step 4: Add generated audio**

Generate a low-frequency drone, a close pass whoosh near 5 seconds, and a soft broadcast cue near 7 seconds as tones/noise if no voice asset is available.

- [ ] **Step 5: Render MP4**

Pipe RGB frames into imageio-ffmpeg with `libx264`, 30fps, yuv420p, and mux audio. Expected result is a valid 10-second vertical MP4.

### Task 2: Verification

**Files:**
- Inspect: `D:\code\code\creaths\video_output\scene01_deep_space_visitor_3d_previs.mp4`

- [ ] **Step 1: Probe duration and frame count**

Use bundled ffmpeg/ffprobe or imageio-ffmpeg executable to confirm 10 seconds, 30fps, and 300 rendered frames.

- [ ] **Step 2: Extract representative stills**

Extract frames at 0s, 2.5s, 5s, 7.5s, and 10s to confirm the train changes apparent size and perspective.

- [ ] **Step 3: Label honestly**

Report the file as a 3D previs, not final AI video, and make clear that final 即梦-level output still requires image-to-video generation using the prepared control frames.
