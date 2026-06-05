from __future__ import annotations

import math
import os
import random
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parent
OUT = ROOT / "video_output"
NARRATION_WAV = OUT / "galaxy_express_narration.wav"
BGM_WAV = OUT / "galaxy_express_bgm.wav"
MIXED_WAV = OUT / "galaxy_express_audio.wav"
VIDEO_PATH = OUT / "银河特快_木卫二召唤_2-3分钟短视频.mp4"

W, H = 720, 1280
FPS = 18

FONT_REGULAR = "C:/Windows/Fonts/msyh.ttc"
FONT_BOLD = "C:/Windows/Fonts/msyhbd.ttc"
if not Path(FONT_BOLD).exists():
    FONT_BOLD = "C:/Windows/Fonts/simhei.ttf"


def audio_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as wf:
        return wf.getnframes() / wf.getframerate()


def write_bgm(path: Path, duration: float, sample_rate: int = 44100) -> None:
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n, endpoint=False)
    # Slow cinematic drone, intentionally low volume so the system voice stays clear.
    tone = (
        0.10 * np.sin(2 * np.pi * 55 * t)
        + 0.06 * np.sin(2 * np.pi * 82.41 * t)
        + 0.035 * np.sin(2 * np.pi * 146.83 * t)
    )
    pulse = 0.5 + 0.5 * np.sin(2 * np.pi * 0.075 * t)
    tone *= 0.35 + 0.65 * pulse
    noise = np.random.default_rng(7).normal(0, 0.012, size=n)
    samples = np.clip(tone + noise, -1, 1)
    stereo = np.column_stack([samples, samples])
    pcm = (stereo * 32767).astype("<i2")
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm.tobytes())


def run_ffmpeg(args: list[str]) -> None:
    exe = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([exe, "-y", *args], check=True)


def mix_audio(duration: float) -> None:
    write_bgm(BGM_WAV, duration)
    run_ffmpeg(
        [
            "-i",
            str(NARRATION_WAV),
            "-i",
            str(BGM_WAV),
            "-filter_complex",
            "[0:a]volume=1.15[a0];[1:a]volume=0.18[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=0",
            "-c:a",
            "pcm_s16le",
            str(MIXED_WAV),
        ]
    )


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REGULAR, size=size)


F_TITLE = font(54, True)
F_SCENE = font(34, True)
F_BODY = font(29)
F_SMALL = font(24)


def gradient_bg(top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    y = np.linspace(0, 1, H)[:, None]
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    for c in range(3):
        arr[:, :, c] = (top[c] * (1 - y) + bottom[c] * y).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


_STAR_RANDOM = random.Random(20260529)
STAR_CACHE = [(_STAR_RANDOM.randrange(W), _STAR_RANDOM.randrange(H), _STAR_RANDOM.random()) for _ in range(320)]


def draw_stars(draw: ImageDraw.ImageDraw, progress: float, density: float = 1.0) -> None:
    for i, (x, y, z) in enumerate(STAR_CACHE[: int(len(STAR_CACHE) * density)]):
        yy = int((y + progress * (28 + z * 120)) % H)
        size = 1 if z < 0.72 else 2
        shade = int(120 + z * 135)
        draw.ellipse((x, yy, x + size, yy + size), fill=(shade, shade, shade + 10))


def ellipse(draw: ImageDraw.ImageDraw, cx: float, cy: float, rx: float, ry: float, fill, outline=None, width=1) -> None:
    draw.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=fill, outline=outline, width=width)


def line_wrap(draw: ImageDraw.ImageDraw, text: str, ft: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    lines: list[str] = []
    for para in text.split("\n"):
        current = ""
        for ch in para:
            trial = current + ch
            if draw.textbbox((0, 0), trial, font=ft)[2] <= max_width:
                current = trial
            else:
                if current:
                    lines.append(current)
                current = ch
        if current:
            lines.append(current)
    return lines


def draw_text_panel(draw: ImageDraw.ImageDraw, title: str, caption: str, progress: float) -> None:
    margin = 48
    panel_h = 230
    y0 = H - panel_h - 48
    base_alpha = int(60 + 100 * (0.5 + 0.5 * math.sin(progress * math.pi)))
    draw.rounded_rectangle((28, y0, W - 28, H - 40), radius=24, fill=(0, 0, 0, 145), outline=(170, 210, 255, 70), width=1)
    draw.rectangle((28, y0, 28 + int((W - 56) * progress), y0 + 4), fill=(120, 205, 255, base_alpha))

    draw.text((margin, y0 + 26), title, font=F_SCENE, fill=(235, 245, 255))
    lines = line_wrap(draw, caption, F_BODY, W - margin * 2)
    yy = y0 + 82
    for ln in lines[:4]:
        draw.text((margin, yy), ln, font=F_BODY, fill=(220, 232, 238))
        yy += 39


def draw_subtitle(draw: ImageDraw.ImageDraw, text: str) -> None:
    lines = line_wrap(draw, text, F_SMALL, W - 74)
    y = 66
    draw.rounded_rectangle((28, 38, W - 28, 52 + len(lines[:2]) * 34), radius=16, fill=(0, 0, 0, 95))
    for ln in lines[:2]:
        draw.text((42, y), ln, font=F_SMALL, fill=(210, 230, 240))
        y += 34


def draw_train(draw: ImageDraw.ImageDraw, x: float, y: float, scale: float, angle: float = -8) -> None:
    # Draw a sleek train on a transparent layer so it can rotate slightly.
    layer = Image.new("RGBA", (420, 150), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle((24, 46, 360, 112), radius=32, fill=(210, 224, 230, 240), outline=(255, 255, 255, 180), width=2)
    d.polygon([(344, 48), (404, 78), (344, 112)], fill=(226, 236, 240, 240), outline=(255, 255, 255, 150))
    for i in range(6):
        d.rounded_rectangle((58 + i * 42, 62, 88 + i * 42, 84), radius=6, fill=(18, 45, 70, 230))
    d.line((30, 106, 356, 106), fill=(100, 180, 220, 140), width=3)
    layer = layer.rotate(angle, expand=True, resample=Image.Resampling.BICUBIC)
    if scale != 1:
        layer = layer.resize((int(layer.width * scale), int(layer.height * scale)), Image.Resampling.LANCZOS)
    img.paste(layer, (int(x), int(y)), layer)


def scene_space(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw_stars(draw, p, 1.0)
    for k in range(5):
        x = (W * (0.15 + k * 0.18) - p * 180 * (k + 1)) % W
        y = 280 + math.sin(p * 5 + k) * 95
        draw.line((x - 40, y, x + 70, y + 8), fill=(82, 101, 118), width=2)
    draw_train(draw, 70 + p * 240, 445 - p * 80, 1.25, -10)
    ellipse(draw, W - 96, 245, 36, 36, (56, 132, 220), (170, 220, 255), 2)


def scene_earth(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw_stars(draw, p, 0.8)
    ellipse(draw, W // 2, 360, 210 + 14 * math.sin(p * math.pi), 210, (33, 92, 165), (170, 220, 255), 3)
    ellipse(draw, W // 2 - 56, 310, 85, 36, (240, 248, 255, 140))
    ellipse(draw, W // 2 + 80, 405, 112, 42, (232, 248, 255, 120))
    for r in range(240, 330, 24):
        draw.arc((W // 2 - r, 360 - r, W // 2 + r, 360 + r), 190, 350, fill=(90, 200, 255, 80), width=2)
    draw_train(draw, 56 + 60 * math.sin(p * math.pi), 160 + 80 * p, 0.9, 7)


def scene_school(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(21, 27, 33))
    draw.rectangle((54, 160, W - 54, 490), fill=(22, 78, 63), outline=(160, 180, 155), width=5)
    draw.text((95, 200), "距高考 17 天", font=F_SCENE, fill=(238, 245, 210))
    draw.text((95, 285), "坐标：?", font=F_BODY, fill=(215, 235, 225))
    for i in range(3):
        y = 650 + i * 120
        draw.rectangle((80, y, W - 80, y + 48), fill=(96, 69, 46))
    beam_x = int(W * 0.55 + math.sin(p * math.pi * 2) * 36)
    draw.polygon([(beam_x - 70, 0), (beam_x + 70, 0), (beam_x + 160, H), (beam_x - 160, H)], fill=(145, 215, 255, 56))
    ellipse(draw, 270, 715, 38, 52, (40, 54, 70))
    ellipse(draw, 380, 710, 35, 48, (62, 48, 58))


def scene_selection(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(13, 16, 22))
    panels = [
        ("法院", 60, 170, (70, 78, 90)),
        ("大桥", 385, 170, (39, 66, 88)),
        ("监狱", 60, 530, (54, 50, 56)),
        ("红毯", 385, 530, (90, 28, 40)),
    ]
    for name, x, y, col in panels:
        draw.rounded_rectangle((x, y, x + 275, y + 260), radius=22, fill=col, outline=(185, 215, 235, 70), width=2)
        draw.text((x + 28, y + 24), name, font=F_SCENE, fill=(235, 242, 246))
        draw.line((x + 38, y + 195, x + 237, y + 80), fill=(116, 196, 255), width=4)
        if name == "监狱":
            for bx in range(x + 58, x + 238, 36):
                draw.line((bx, y + 76, bx, y + 220), fill=(170, 178, 184), width=5)
        if name == "红毯":
            for k in range(8):
                ellipse(draw, x + 34 + k * 30, y + 212, 5, 5, (255, 245, 180))
    draw.ellipse((W // 2 - 84, 910, W // 2 + 84, 1078), outline=(140, 220, 255), width=6)
    draw.line((W // 2, 910, W // 2, 500), fill=(120, 210, 255, 90), width=7)


def scene_train(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(18, 22, 31))
    draw.rounded_rectangle((70, 170, W - 70, 610), radius=44, fill=(9, 15, 28), outline=(155, 210, 230), width=4)
    # Earth in train window
    ellipse(draw, W // 2, 390, 145, 145, (28, 89, 170), (180, 230, 255), 2)
    draw.arc((W // 2 - 175, 215, W // 2 + 175, 565), 20, 155, fill=(240, 250, 255, 90), width=3)
    for i, name in enumerate(["楚逸", "白薇", "阮", "周", "陆", "沈"]):
        x = 100 + (i % 3) * 190
        y = 755 + (i // 3) * 130
        fill = (55, 70, 92) if name != "陆" else (74, 50, 54)
        draw.rounded_rectangle((x, y, x + 116, y + 86), radius=18, fill=fill, outline=(190, 210, 220), width=2)
        draw.text((x + 28, y + 24), name, font=F_BODY, fill=(238, 242, 245))


def scene_solar(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw_stars(draw, p, 0.95)
    draw_train(draw, 50 + p * 180, 540 - 70 * math.sin(p * math.pi), 0.72, -6)
    if p < 0.33:
        ellipse(draw, W - 115, 350, 108, 108, (155, 150, 142), (235, 235, 230), 2)
        for k in range(5):
            ellipse(draw, W - 145 + k * 24, 330 + k * 18, 18, 8, (95, 91, 90))
    elif p < 0.66:
        ellipse(draw, W - 135, 365, 132, 132, (174, 68, 40), (255, 160, 120), 2)
        for k in range(8):
            draw.arc((W - 275, 240 + k * 18, W + 5, 520 + k * 18), 195, 330, fill=(118, 42, 32), width=3)
    else:
        ellipse(draw, W - 60, 390, 300, 300, (184, 133, 89), (255, 220, 170), 2)
        for k in range(8):
            y = 200 + k * 54 + math.sin(p * 8 + k) * 7
            draw.line((W - 355, y, W + 220, y + 10), fill=(132 + k * 10, 92 + k * 6, 70), width=18)
        ellipse(draw, W - 92, 402, 55, 36, (138, 62, 54), None)


def scene_europa(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(10, 20, 32))
    ellipse(draw, W - 70, 180, 210, 210, (174, 130, 88), (244, 205, 160), 2)
    draw.rectangle((0, 540, W, H), fill=(205, 232, 240))
    for k in range(13):
        x0 = k * 70 - 20
        draw.line((x0, 680 + 36 * math.sin(k), x0 + 180, 940 + 42 * math.cos(k)), fill=(62, 132, 160), width=3)
    crack = W // 2 + int(math.sin(p * math.pi * 2) * 20)
    draw.polygon([(crack - 35, 540), (crack + 48, 540), (crack + 116, H), (crack - 105, H)], fill=(4, 12, 24))
    draw_train(draw, crack - 190, 555 + p * 220, 0.62, 12)


def scene_ocean(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(2, 12, 24))
    # vertical blue glow
    for k in range(12):
        alpha = 20 + k * 5
        draw.rectangle((0, k * H // 12, W, (k + 1) * H // 12), fill=(2, 18 + k * 4, 34 + k * 7))
    for k in range(28):
        x = (k * 59 + int(p * 120)) % (W + 90) - 45
        y = 180 + (k * 83) % 680 + math.sin(p * 6 + k) * 24
        col = (80, 240, 230) if k % 3 else (150, 120, 255)
        ellipse(draw, x, y, 20 + k % 4 * 3, 7 + k % 3 * 2, col)
        draw.line((x - 28, y, x - 55, y + math.sin(p * 8 + k) * 12), fill=col, width=1)
    for k in range(8):
        x = 40 + k * 88
        draw.line((x, 860, x + math.sin(p * 5 + k) * 32, 1120), fill=(42, 160, 175), width=5)
    # ring structure
    cx, cy = W // 2, 810
    ellipse(draw, cx, cy, 175, 175, None, (120, 225, 255), 8)
    ellipse(draw, cx, cy, 112, 112, None, (80, 150, 200), 3)


def scene_final(draw: ImageDraw.ImageDraw, p: float) -> None:
    draw.rectangle((0, 0, W, H), fill=(1, 8, 18))
    draw_stars(draw, p, 0.45)
    cx, cy = W // 2, 530
    open_amt = 40 + p * 160
    ellipse(draw, cx, cy, 210, 210, None, (110, 220, 255), 10)
    draw.polygon([(cx - open_amt, cy - 165), (cx + open_amt, cy - 165), (cx + 88, cy + 165), (cx - 88, cy + 165)], fill=(7, 30, 56))
    for k in range(6):
        x = 150 + k * 84
        y = 990 + math.sin(p * 5 + k) * 18
        ellipse(draw, x, y, 12, 12, (210, 245, 255))
        draw.line((x, y - 10, x, y - 95), fill=(180, 225, 255, 100), width=2)
    # giant eye
    ellipse(draw, W // 2, 250, 150, 46, (8, 33, 48), (72, 180, 210), 3)
    ellipse(draw, W // 2, 250, 35 + 12 * math.sin(p * math.pi), 35, (120, 240, 255))
    ellipse(draw, W // 2, 250, 13, 13, (0, 10, 20))


SCENES = [
    ("深空来客", "没有司机，没有轨道；银河特快驶向地球。", 0.08, scene_space),
    ("地球第六分钟", "卫星丢帧、雷达空白，列车已经完成乘客定位。", 0.10, scene_earth),
    ("高三教室", "楚逸的试卷写下坐标；白薇抓住他，不让他独自消失。", 0.12, scene_school),
    ("六人被召", "律师、工程师、死刑犯、影后，同时被银光带走。", 0.12, scene_selection),
    ("登上列车", "地球在窗外缩小，六个互不相干的人被迫同行。", 0.14, scene_train),
    ("穿越太阳系", "列车掠过月球、火星，木星巨大到压满整面车窗。", 0.14, scene_solar),
    ("木卫二下潜", "冰层像门一样打开，列车驶入二十公里下的海洋。", 0.11, scene_europa),
    ("深海初始站", "发光生物、热泉与环形结构，在黑暗里同时苏醒。", 0.13, scene_ocean),
    ("第一道考题", "楚逸看见试卷上的坐标，深海之门缓缓开启。", 0.06, scene_final),
]


def render_video(duration: float) -> None:
    total_frames = max(1, int(duration * FPS))
    cumulative = []
    acc = 0.0
    for title, caption, weight, fn in SCENES:
        start = acc
        acc += weight
        cumulative.append((start, acc, title, caption, fn))

    exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        exe,
        "-y",
        "-f",
        "rawvideo",
        "-vcodec",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{W}x{H}",
        "-r",
        str(FPS),
        "-i",
        "-",
        "-i",
        str(MIXED_WAV),
        "-shortest",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "20",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        str(VIDEO_PATH),
    ]

    global img
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as proc:
        assert proc.stdin is not None
        for frame in range(total_frames):
            ratio = frame / max(1, total_frames - 1)
            top = (2, 6, 18)
            bottom = (4, 18, 34)
            img = gradient_bg(top, bottom)
            draw = ImageDraw.Draw(img, "RGBA")

            for start, end, title, caption, fn in cumulative:
                if start <= ratio <= end or (ratio >= start and end == cumulative[-1][1]):
                    local = (ratio - start) / max(0.001, end - start)
                    fn(draw, max(0.0, min(1.0, local)))
                    draw_text_panel(draw, title, caption, max(0.0, min(1.0, local)))
                    break

            if frame < FPS * 4:
                draw.rectangle((0, 0, W, H), fill=(0, 0, 0, 120 - int(frame / (FPS * 4) * 120)))

            # Title bug-safe top label.
            draw.rounded_rectangle((26, 26, W - 26, 104), radius=22, fill=(0, 0, 0, 92), outline=(150, 215, 255, 48), width=1)
            draw.text((52, 43), "银河特快：木卫二召唤", font=F_SMALL, fill=(230, 244, 255))

            proc.stdin.write(np.asarray(img, dtype=np.uint8).tobytes())
        proc.stdin.close()
        code = proc.wait()
    if code != 0:
        raise RuntimeError(f"ffmpeg exited with code {code}")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    if not NARRATION_WAV.exists():
        raise FileNotFoundError(f"Missing narration WAV: {NARRATION_WAV}")
    duration = audio_duration(NARRATION_WAV)
    mix_audio(duration)
    render_video(duration)
    print(VIDEO_PATH)


if __name__ == "__main__":
    main()
