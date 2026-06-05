# Scene 01：深空来客

## 剧本片段

外景。太阳系边缘。黑暗深空。

一列银白色列车从星尘中驶出。它没有轨道，也没有喷焰，车身贴着一条肉眼看不见的引力线滑行。

几块小行星碎片撞向车头。碎片在接触前一秒悬停，像被按住，然后无声弹开。

列车内部响起广播：
“内太阳系航段，开始减速。”

远处，地球是一点蓝光。

## 镜头设计

镜头长度：8-12 秒。

镜头运动：
- 开场用超远景，不急着推近。先让观众看到大量黑场和稀疏星点。
- 银河特快从画面左下方向右上方滑入，但只占画面高度 6%-9%，不能压过宇宙尺度。
- 一块小行星碎片接近车头，在引力场中悬停；碎片数量要少，避免变成密集陨石雨。
- 镜头只轻微跟随列车，远处地球蓝点保持在画面右上方，接近 Pale Blue Dot 的尺度感。

画面重点：
- 列车必须无轮轨、无喷焰，像被引力通道托着前进。
- 星野要大，列车要小于宇宙环境，体现人类尺度渺小。
- 这场不出现六个人，只建立宇宙和列车的神秘感。
- 参考 NASA 柯伊伯带信息：太阳系外缘应表现为寒冷、稀疏、空旷，而不是碎石密集区。

## 已完成资产

- `../assets/characters/lineup/characters_lineup_concept.png`：六人人设总览。
- `../assets/characters/01_chu_yi/references/chu_yi_scene01_student_reference.png`：楚逸单人概念素材。
- `../assets/characters/02_bai_wei/references/bai_wei_scene01_teacher_reference.png`：白薇单人概念素材。
- `../assets/characters/03_ruan_yuqian/references/ruan_yuqian_scene01_lawyer_reference.png`：阮宇茜单人概念素材。
- `../assets/characters/04_zhou_lei/references/zhou_lei_scene01_engineer_reference.png`：周磊单人概念素材。
- `../assets/characters/05_lu_changming/references/lu_changming_scene01_prisoner_reference.png`：陆长明单人概念素材。
- `../assets/characters/06_shen_manqiu/references/shen_manqiu_scene01_actress_reference.png`：沈曼秋单人概念素材。
- `../assets/characters/06_shen_manqiu/references/shen_manqiu_scene01_actress_clean_reference.png`：沈曼秋干净精修版，无血迹/污渍，后续优先使用。
- `../assets/backgrounds/deep_space/scene01_deep_space_background.png`：深空背景板。
- `../assets/backgrounds/deep_space/scene01_deep_space_background_nasa_scale.png`：NASA 尺度参考版深空背景，主用。
- `../assets/keyframes/scene_01_deep_space/scene01_keyframe_galaxy_express_enters_solar_system.png`：第一场景镜头样张。
- `../assets/keyframes/scene_01_deep_space/scene01_keyframe_nasa_scale_extreme_wide.png`：NASA 尺度参考版超远景样张，主用。

## 当前列车设计重启

旧列车素材已清理，不再作为后续参考。新方向见：

- `docs/superpowers/specs/2026-06-01-scene01-galaxy-express-train-design.md`：列车本体和镜头语言规格。
- `../assets/vehicles/galaxy_express/train_design_a_front_approach.png`：车头三分之二正面接近控制图。
- `../assets/vehicles/galaxy_express/train_design_b_pass_close.png`：擦镜近景控制图，当前最强参考。
- `../assets/vehicles/galaxy_express/train_design_c_tail_recede.png`：尾部远离控制图，下一轮需继续弱化普通车厢感。
- `../assets/vehicles/galaxy_express/manifest.md`：本批资产 QC 和下一轮修正点。

## 已完成开发

- Remotion 小项目：`scene01_remotion/`
- 组合代码：`scene01_remotion/src/Scene01.tsx`
- 中段检查帧：`scene01_remotion/stills/scene01_frame120.png`
- QC 抽帧目录：`scene01_remotion/stills/qc/`
- 旧成片片段已删除；后续不得把 Remotion 静态素材运动称为最终 AI 视频。

## 当前镜头规格

- 时长：约 10 秒。
- 尺寸：1080x1920，竖屏 9:16。
- 帧率：24fps。
- 声音：深空低频氛围 + 列车广播“内太阳系航段，开始减速。”
- 画面：无字幕、无 UI、无人物，保持超远景尺度。

## 待精修

- 先确认新列车本体，再生成 5-6 张视频模型控制帧：远景、正面接近、中近景、擦镜近景、尾部远离、回到宇宙尺度。
- 如继续精修本场，可进一步生成真实空间扭曲素材，替代目前较弱的透明光圈。
- 如果进入第二场，需要新建“地球第六分钟”的资料卡、资产清单和 keyframe，不直接复用第一场合成流程。

## 2026-06-04 正式生产包

第一场已整理为新版生产包，后续以这些文件为准：

- `scene01_production_package_v1.md`：第一场生产包总入口。
- `scene01_shot_list_v2.md`：正式五拍连续分镜。
- `../assets/vehicles/galaxy_express/scene01_train_asset_design_v2.md`：列车主资产规则。
- `../assets/keyframes/scene_01_deep_space/scene01_keyframe_174_near_pass_v3_approved_direction.png`：近距掠过关键帧方向。
- `../assets/keyframes/scene_01_deep_space/scene01_keyframe_qc_v3.md`：关键帧 QC。
- `scene01_sound_timeline_v2.md`：声音时间线。
- `scene01_remotion/renders/scene01_formal_continuous_3d_v1.mp4`：已验证的正式连续 3D v1。
- `scene01_remotion/renders/scene01_formal_continuous_3d_v2.mp4`：当前最佳本地真 3D 版本，列车资产已做高精度 v2。

旧静态 Remotion 版本仍只能作为动态分镜参考，不得替代新版连续 3D 或后续视频模型输出。
