<!-- codebase-memory-mcp:start -->
# Codebase Knowledge Graph (codebase-memory-mcp)

This project uses codebase-memory-mcp to maintain a knowledge graph of the codebase.
ALWAYS prefer MCP graph tools over grep/glob/file-search for code discovery.

## Priority Order
1. `search_graph` — find functions, classes, routes, variables by pattern
2. `trace_path` — trace who calls a function or what it calls
3. `get_code_snippet` — read specific function/class source code
4. `query_graph` — run Cypher queries for complex patterns
5. `get_architecture` — high-level project summary

## When to fall back to grep/glob
- Searching for string literals, error messages, config values
- Searching non-code files (Dockerfiles, shell scripts, configs)
- When MCP tools return insufficient results
<!-- codebase-memory-mcp:end -->

# Mandatory Task Workflow

For every task in this project, Codex must work in the following order:

1. Clarify the goal.
2. Clarify the scope.
3. Clarify what will not be done.
4. Define acceptance criteria.
5. Perform read-only analysis.
6. Propose an implementation plan.
7. Wait for human confirmation of the plan.
8. Implement in small steps.
9. Run relevant tests or checks.
10. Review the diff or, when this is not a Git repository, review the before/after file changes.
11. Fix issues found during review.
12. Update relevant documentation.
13. Save recurring rules or workflow improvements into `AGENTS.md` or a Skill.

Do not start implementation before step 7. If the request is urgent or tiny, state the goal, scope, exclusions, acceptance criteria, read-only finding, and plan in compressed form, then wait for human confirmation before making changes.

# Project Operating Rules

Prefer project instructions over generic defaults. For code discovery, use the codebase-memory MCP graph tools first; fall back to text search only for string literals, config files, scripts, or insufficient graph results.

When changing files, keep edits scoped to the confirmed plan. Preserve user changes, avoid unrelated refactors, and update documentation only when the change affects project behavior, workflow, or reusable rules.

# Video Production Priority

Before creating or revising any video asset, scene, shot plan, image prompt, animation, or rendered video for this project, read and apply `VIDEO_AESTHETIC_GUIDE.md`.

Before claiming any AI-generated video meets the requested quality, also read and apply `AI_VIDEO_GENERATION_STANDARD.md`. This file is a hard gate for "即梦 AI level" work: continuous-frame video generation or true 3D rendering is required; static image push/pan/zoom edits are only animatics.

Use the video guide as the priority source for:
- NASA-informed solar system and deep-space scale.
- High-level cinematic principles inspired by classic animation and science-fiction film language, without copying any living artist's exact style.
- Asset-first video workflow: characters, environment, props, keyframe, shot plan, animatic, final render.
- Stage-specific skill usage: brainstorming, imagegen, Remotion, narrator/TTS, browser verification, documentation, and quality validation.
- Anti-AI-look quality checks.
- The AI-video hard standard in `AI_VIDEO_GENERATION_STANDARD.md`, including frame-count requirements, continuous-motion requirements, and the ban on "飘逸视频".

For `银河特快：木卫二召唤`, do not generate a full scene or full video before the required assets and keyframe for that scene exist.

## Video Asset Library Structure

Use `video_assets/assets/` as the single reusable asset library. Store assets by production type first, then by role or scene-specific grouping:

- Characters: `video_assets/assets/characters/{role_id}/`
- Locations and backgrounds: `video_assets/assets/locations/` and `video_assets/assets/backgrounds/`
- Vehicles: `video_assets/assets/vehicles/`
- Props: `video_assets/assets/props/`
- Scene keyframes: `video_assets/assets/keyframes/{scene_id}/`
- Scene control frames: `video_assets/assets/control_frames/{scene_id}/`
- Video model upload inputs: `video_assets/assets/generated_video_inputs/{scene_id}/`

Scene folders such as `video_assets/scene_01_deep_space/` should store production documents only: shot plans, sound maps, production packages, reference notes, and scene-specific instructions. Do not place new reusable stills, generated images, keyframes, or model upload packs directly inside scene folders.

## Required Skill Routing for Video Work

For video work in this project, use skills by stage:

- New creative direction, scene design, or workflow change: use `superpowers:brainstorming`.
- Production rules, shot plans, asset indexes, and tutorials: use `doc-generator`.
- Raster concept art, character assets, backgrounds, props, and keyframes: use `imagegen`.
- Remotion animation or video rendering code: use `remotion-best-practices`.
- Narration-video cloud workflow: use `narrator-ai-cli` only when configured and after explicit user confirmation of resources.
- Browser preview or visual verification: use `browser:control-in-app-browser` or `playwright`.
- Before claiming final video or scene completion: use verification/quality checks and inspect generated media.

Do not skip from script text directly to a full rendered video. Produce and review assets and a scene keyframe first.

Do not use Remotion, static keyframes, or single PNG motion to pretend a generated video exists. If the deliverable is only a pushed/panned/zoomed image sequence, label it as an animatic or dynamic storyboard, not a final AI video.
