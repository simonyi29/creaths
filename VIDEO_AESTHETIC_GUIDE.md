# 视频美学优先指南

本项目的视频目标不是“把画面填满”，而是用可信的尺度、人物反应和镜头克制制造敬畏感。每次生成素材、分镜、镜头或成片前，先读本文件，再执行具体制作。

AI 视频成片还必须遵守 `AI_VIDEO_GENERATION_STANDARD.md`。该文件定义“即梦 AI 级别”的硬门槛：10 秒视频必须按连续帧设计，优先 30fps/300 帧，最低 24fps/240 帧；几张静图推拉、单 PNG 运动、关键帧剪辑只能算动态分镜，不能冒充最终 AI 视频。

## 最高原则

宇宙镜头先证明尺度，人物镜头再证明情感。观众必须先相信空间真实存在，再相信角色真的被卷入其中。

## 使用顺序

1. 先查资料，再定画面。涉及太阳系、行星、卫星、深空、天体尺度时，优先使用 NASA/JPL/ESA 等公开资料作为事实锚点。
2. 先做资产，再做动画。人物、场景、道具、交通工具必须先形成可复用资产，不能直接一口气合成整条视频。
3. 先出 keyframe，再出镜头。每个场景至少有一张主视觉样张和一份镜头方案。
4. 先检视，再继续。每张图都要检查尺度、构图、人设、物理逻辑和是否有廉价 AI 感。
5. 先生成连续运动，再做后期。需要“像即梦 AI”的视频时，必须使用视频生成模型或真实 3D 渲染得到连续帧，Remotion 只做后期合成。

## Skill 应用调度表

做视频时按阶段调用 skill，不要跳步。每个阶段都要产出可检查文件，再进入下一阶段。

### 1. 创意和规格阶段

优先使用：
- `superpowers:brainstorming`：用于新场景、新角色、新镜头风格、新制作方案的创意确认。
- `doc-generator`：用于把确认后的规则、教程、镜头方案写成项目文档。
- `slop-detector` 或人工反 AI 感检查：用于清理空泛旁白、套话、解释型台词。

产物：
- 场景目标。
- 人物动机。
- 镜头目的。
- 资产清单。

禁止：
- 没有场景目标和资产清单时直接生成完整视频。

### 2. 科学资料和真实尺度阶段

优先使用：
- Web/NASA/JPL/ESA 官方资料检索：用于太阳系、行星、卫星、天体尺度和真实图像参考。
- `doc-generator`：用于把资料变成场景资料卡。

产物：
- `nasa_reference_notes.md` 或同类资料卡。
- 关键事实：距离、尺度、环境、光照、天体结构。

禁止：
- 把太阳系外缘做成密集陨石雨。
- 把地球在深空镜头中画成近距离大蓝球。

### 3. 图像资产阶段

优先使用：
- `imagegen`：用于人物概念图、场景背景、列车、气闸、潜行服、深海生物、keyframe。
- `quality-validation`：用于检查资产是否可用、是否符合人设、是否有错误文字或不合逻辑细节。

产物：
- 人物总览图。
- 单人角色素材。
- 场景背景板。
- 道具和交通工具资产。
- 场景 keyframe。

规则：
- 生成素材必须保存到项目目录，不得只留在临时生成目录。
- 人物图优先全身、干净背景、无文字、无水印、身份清楚。
- 背景图必须无人物、无字幕，便于后期合成。
- keyframe 是审美确认用，不等同于最终动画。

### 4. 动画和合成阶段

优先使用：
- `remotion-best-practices`：用于 Remotion 分镜动画、镜头运动、分层素材引用、音画合成。
- `playwright` 或 `browser:browser`：用于检查本地预览画面、截图、移动端竖屏构图。
- `quality-validation`：用于最终渲染前检查分辨率、时长、画面、音频、字幕。

产物：
- animatic 低成本动态预览。
- 单场景短镜头。
- 分段渲染文件。
- 最终合成文件。

规则：
- 使用 Remotion 时，动画必须由 `useCurrentFrame()`、`interpolate()` 和 `Sequence` 控制。
- 不用 CSS transition 或浏览器临场动画冒充渲染动画。
- 先做 8-12 秒单场景，再扩展到完整视频。
- Remotion 不得用来把静态图推拉成“最终 AI 视频”。如果主体运动、车头透视、人物动作或环境变化来自静态图变换，产物必须标为 animatic 或动态分镜。
- 要求“即梦 AI 水平”时，优先使用首帧/尾帧/中间控制帧驱动视频模型；没有连续帧输出时，不得声称成片完成。

### 5. 旁白、配音和成片阶段

优先使用：
- `narrator-ai-cli`：当有可用 `NARRATOR_APP_KEY` 且用户确认资源时，用于 AI 解说视频流水线。
- `text-to-speech` 或本地语音方案：用于临时旁白、animatic 预览和节奏测试。
- `doc-generator`：用于生成旁白稿、字幕稿、分镜表。

限制：
- `narrator-ai-cli` 需要明确资源确认，不能自动选择素材、BGM、配音或模板。
- 没有 API key 时，不要假装已经调用云端视频流水线；改用本地预览方案并说明限制。
- 旁白要服务镜头，不要覆盖镜头。能用画面表达的，不用旁白解释。

### 6. 代码和项目阶段

优先使用：
- `code-graph`：有代码项目时，按 `AGENTS.md` 优先使用 MCP 图工具理解结构。
- `bloat-detector`：当生成脚本、素材和输出开始膨胀时，用于清理冗余文件。
- `doc-updates`：当视频流程或目录结构变化时，同步更新主文档。

产物：
- 可复用脚本。
- 清晰目录结构。
- 资产索引。

禁止：
- 把一次性实验脚本当成最终流水线。
- 在根目录堆放未命名、未归类的素材。

## 宫崎骏电影可借鉴的高层原则

不要模仿宫崎骏的具体画风、角色脸、场景指纹或镜头复刻。只借鉴公开作品中可观察到的高层叙事原则。

1. 让环境有生命。风、水、云、草、尘埃、机械噪声都要能参与叙事，不只是背景。
2. 在奇观前放一个人的小动作。先让角色整理衣角、扶住别人、停顿呼吸，再给宇宙大景。小动作让大景有重量。
3. 留出“静”。不要每一秒都爆炸、转场、闪光。静止的凝视、缓慢的风、远处的声响能让观众进入世界。
4. 少解释，多观察。角色不要总说设定，让他们看错、犹豫、害怕、误判，再通过动作修正。
5. 机械要有质感。列车、气闸、外骨骼、舱门都要有重量、磨损、震动和声音，不要像干净塑料玩具。
6. 善恶不要扁平。陆长明危险，但镜头不能把他拍成夸张反派；白薇善良，但不能只喊口号；每个人都要在压力下暴露真实反应。

## 科幻电影镜头原则

1. 《2001 太空漫游》式尺度原则：空间大于动作。飞行器可以很小，黑场可以很长，音乐和静默承担压迫感。
2. 《异形》式未知原则：看不清比看清更可怕。深海、舱内、黑暗走廊要保留遮挡和不完整信息。
3. 《降临》式接触原则：人类面对未知时先建立流程、协议和误解，不要马上“懂了宇宙”。
4. 《星际穿越》式亲密原则：宏大宇宙必须连到具体人。楚逸看地球远去时，镜头可以回到白薇握住他手腕。
5. 《沙丘》式体量原则：巨大物体不能靠特效炫耀，要靠慢速、低角度、尘埃、阴影和人类尺度对比。
6. 《银翼杀手2049》式色彩原则：每个场景只有少数主色，色彩服务情绪，不做随机霓虹。

## 先进镜头美学教程

### 1. 构图

- 用负空间表达宇宙。深空镜头至少 70% 画面应是黑场、星尘或低信息区域。
- 主体大小必须服务主题。要表现浩瀚时，列车占画面高度 5%-12%；要表现威胁时，再允许占到 30%-60%。
- 远处地球不要画成大蓝球。参考 Pale Blue Dot，把地球处理成极远蓝点或小光斑。
- 前景、中景、远景都要有尺度层。前景岩体只放少量，中景列车，远景地球或木星。

### 2. 镜头运动

- 宇宙镜头慢于角色镜头。深空移动要像天体尺度，不要像航拍冲刺。
- 推镜要有理由。只有角色发现、物体迫近或信息揭示时才推近。
- 避免无意义旋转。旋转镜头只用于失重、失控、眩晕或空间关系改变。
- 运动要分层。星场慢，远处天体几乎不动，列车中速，近景碎石略快，形成视差。

### 3. 镜头语言

- 超远景：建立宇宙尺度，让人物和列车渺小。
- 远景：建立空间关系，如列车与地球、木卫二、木星。
- 中景：建立人物关系，如白薇护住楚逸，阮宇茜质询规则。
- 近景：只给关键情绪，如楚逸手抖、沈曼秋放下奖杯、陆长明观察别人。
- 特写：慎用。特写必须揭示决定、恐惧、谎言或不可逆变化。

### 4. 光线与色彩

- 深空主色：黑、冷蓝、微弱白光。禁止满屏蓝紫渐变。
- 地球光：柔和、遥远、脆弱。
- 列车光：银白金属、蓝白光纹、低强度边缘光。
- 木星光：压迫性的暖褐、橙、暗红，不能过饱和。
- 木卫二深海：黑蓝底、蓝绿生物光、少量白色热泉光。

### 5. 真实尺度规则

- NASA 事实优先于视觉习惯。太阳系外缘应稀疏、寒冷、空旷，不做密集陨石雨。
- 小行星是岩质、无空气的早期太阳系遗留物。表面要粗糙、不规则、无火焰尾巴。
- 木卫二冰层和地下海要表现压力、厚度、寒冷和黑暗。
- 深海生命可以奇异，但要有生态逻辑：趋光、避障、群游、热泉周边聚集。

## 资产流水线

每个场景按以下顺序制作：

1. 场景资料卡：地点、真实科学参考、情绪、镜头目的。
2. 人物资产：服装、姿态、表情、身份识别。
3. 环境背景：无人物、无文字、可作为背景板。
4. 关键道具：列车、气闸、潜行服、环形结构等。
5. keyframe：把资产组合成一张电影级样张。
6. shot plan：镜头长度、运动、焦点、声音、转场。
7. animatic：低成本动态预览。
8. final render：合成、调色、声音、字幕。
9. QC：检查尺度、人设、物理、文字、AI 痕迹。

## Prompt 模板

### NASA 尺度深空背景

```text
NASA-inspired cinematic deep-space background plate, vertical 9:16. Extreme wide view near the outer solar system / Kuiper Belt region. Vast black-blue emptiness dominates the frame, sparse stars, faint Milky Way dust band, only a few distant icy or rocky bodies with huge empty gaps. A tiny pale blue Earth-like dot far ahead in a weak sunbeam, inspired by Voyager Pale Blue Dot scale. No train, no people, no text, no labels, no watermark. Photorealistic documentary sci-fi mood, cold realistic lighting, immense scale, 80 percent negative space.
```

### 银河特快列车

```text
Cinematic sci-fi vehicle concept art: unmanned silver interstellar express train, no wheels, no rails, no visible driver, no logos, no text. Sleek silver-white reflective metal body, dark panoramic windows, faint blue-white circuit-like light patterns, subtle gravitational distortion, realistic spacecraft material, elegant and mysterious, photorealistic film concept art.
```

### 人物资产

```text
Full-body cinematic realistic character concept asset, neutral dark studio background, full body with generous padding, grounded modern Chinese casting, realistic fabric, clear identity through clothing and posture, no text, no logos, no watermark, no exaggerated glamour, no anime face, no plastic skin.
```

### 场景 keyframe

```text
Final cinematic keyframe, vertical 9:16. Use the scene's real scale and emotional purpose first. Subject size must express the story: tiny for cosmic awe, medium for relationship, close only for irreversible emotion. Photorealistic film still, realistic lighting, controlled color palette, no text, no watermark.
```

## 反 AI 感检查

生成后逐项检查：

1. 画面是否太满。宇宙镜头如果没有大量黑场，重做。
2. 主体是否太大。列车一旦像广告主角，重做远景。
3. 色彩是否随机炫。无理由霓虹、过饱和蓝紫、满屏光效都要降级。
4. 人物是否只像标签。老师要有保护动作，律师要有质询动作，工程师要先检查结构。
5. 道具是否干净得像玩具。金属、布料、工具、车身都要有真实纹理。
6. 镜头是否只在炫。没有叙事信息的运动删掉。
7. 字幕和文字是否污染画面。素材图不放文字，文字只在后期字幕层处理。
8. 是否飘逸。主体如果像贴纸漂浮、无惯性、无透视变化、无重量感，重做视频生成方案。
9. 是否连续帧。若只是少量图片剪在一起，不能作为最终视频交付。

## 《银河特快》专用规则

- 第一场“深空来客”：主用 NASA 尺度。列车极小，地球是远处蓝点，小天体稀疏。
- 第二场“地球第六分钟”：先拍全球系统异常，再拍六个普通场域被打断。
- 第三场“六人被召”：每个人的召唤方式必须贴合身份。
- 第四场“登车”：冲突来自人物关系，不来自解释设定。
- 第五场“穿越太阳系”：月球、火星、木星各自只保留一个最强视觉信息。
- 第六场“木卫二深海”：用黑暗、压力、微光和未知生态，不用满屏怪物。
- 终幕“自由探索”：六盏头灯很小，环境很大，前方结构像问题而不是答案。

## 参考入口

- NASA Pale Blue Dot: https://science.nasa.gov/resource/voyager-pale-blue-dot-download/
- NASA Kuiper Belt: https://science.nasa.gov/solar-system/kuiper-belt/
- NASA Asteroids: https://science.nasa.gov/solar-system/asteroids/
- NASA Milky Way: https://science.nasa.gov/resource/the-milky-way-galaxy/
