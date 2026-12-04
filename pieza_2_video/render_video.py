import json
import math
import os
import subprocess
import wave

import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio.v2 as imageio
import imageio_ffmpeg

BASE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(BASE, "assets")
FPS = 30

WHITE = (248, 250, 252)
DIM = (148, 163, 184)
DIM2 = (100, 116, 139)
BG = (12, 16, 24)
BG_TOP = (8, 11, 17)
BG_BOT = (18, 23, 34)

ACCENTS = {
    "cyan": (34, 211, 238),
    "violet": (167, 139, 250),
    "amber": (245, 158, 11),
    "green": (52, 211, 153),
}

FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"

_font_cache = {}


def get_font(path, size):
    key = (path, size)
    if key not in _font_cache:
        _font_cache[key] = ImageFont.truetype(path, size)
    return _font_cache[key]


def clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def ease_out(x):
    x = clamp(x)
    return 1 - (1 - x) ** 3


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def faint(accent, k=0.22):
    return lerp(BG, accent, k)


def wrap(draw, text, font, max_w):
    words = text.split()
    lines = []
    cur = ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def big_lines(draw, scene, font, max_w):
    raw = scene["big"]
    parts = raw.split("\n")
    if scene.get("motif") == "counter" and len(parts) > 1:
        parts = parts[1:]
    out = []
    for p in parts:
        out.extend(wrap(draw, p, font, max_w))
    return out


def make_background(W, H, accent):
    ys = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None, None]
    top = np.array(BG_TOP, dtype=np.float32)[None, None, :]
    bot = np.array(BG_BOT, dtype=np.float32)[None, None, :]
    grad = top * (1 - ys) + bot * ys
    grad = np.repeat(grad, W, axis=1)

    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    cx, cy = W * 0.82, H * 0.16
    d = np.sqrt(((xx - cx) / W) ** 2 + ((yy - cy) / H) ** 2)
    glow = np.exp(-((d * 2.4) ** 2))[..., None] * np.array(accent, dtype=np.float32) * 0.10
    img = grad + glow

    d2 = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    vig = np.clip(1 - 0.42 * np.clip(d2 - 0.45, 0, None), 0, 1)[..., None]
    img = img * vig
    img = np.clip(img, 0, 255).astype(np.uint8)
    return Image.fromarray(img, "RGB")


def rounded(draw, box, r, outline, width=3):
    draw.rounded_rectangle(box, radius=r, outline=outline, width=width)


def draw_motif(draw, scene, W, H, accent, t, orient):
    motif = scene.get("motif", "none")
    col = faint(accent, 0.26)
    col_soft = faint(accent, 0.15)
    if motif == "none":
        return

    if orient == "vertical":
        cx, cy = W * 0.5, H * 0.30
        scale = W
    else:
        cx, cy = W * 0.74, H * 0.5
        scale = H

    if motif == "phone":
        w, h = scale * 0.42, scale * 0.80
        rounded(draw, (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), int(w * 0.09), col, 4)
        inner = (cx - w * 0.40, cy - h * 0.42, cx + w * 0.40, cy + h * 0.42)
        draw.rounded_rectangle(inner, radius=int(w * 0.05), outline=col_soft, width=2)
        for i in range(4):
            yy = cy - h * 0.20 + i * h * 0.13
            draw.rounded_rectangle((cx - w * 0.30, yy, cx + w * 0.30, yy + h * 0.045),
                                   radius=int(h * 0.02), fill=col_soft)

    elif motif == "feed":
        card_w, card_h = scale * 0.52, scale * 0.20
        for i in range(3):
            off = (i - 1) * card_h * 0.55 + math.sin(t * 0.8 + i) * 6
            x0 = cx - card_w / 2
            y0 = cy - card_h / 2 + off
            draw.rounded_rectangle((x0, y0, x0 + card_w, y0 + card_h), radius=int(card_h * 0.18),
                                   outline=col if i == 1 else col_soft, width=3 if i == 1 else 2)
            draw.rounded_rectangle((x0 + card_w * 0.06, y0 + card_h * 0.18,
                                    x0 + card_w * 0.34, y0 + card_h * 0.82),
                                   radius=int(card_h * 0.10), fill=col_soft)

    elif motif == "headlines":
        bar_w = scale * 0.58
        for i in range(4):
            y = cy - scale * 0.14 + i * scale * 0.09
            w = bar_w * (0.9 if i == 0 else 0.62 + 0.08 * (i % 2))
            draw.rounded_rectangle((cx - bar_w / 2, y, cx - bar_w / 2 + w, y + scale * 0.028),
                                   radius=int(scale * 0.014),
                                   fill=col if i == 0 else col_soft)

    elif motif == "bubble":
        for i, r in enumerate((0.10, 0.17, 0.24, 0.31)):
            rr = scale * r + math.sin(t * 1.2 + i) * 3
            draw.ellipse((cx - rr, cy - rr, cx + rr, cy + rr),
                         outline=col if i == 1 else col_soft, width=3 if i == 1 else 2)

    elif motif == "clock":
        rr = scale * 0.22
        draw.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), outline=col, width=4)
        a1 = -math.pi / 2 + t * 0.5
        a2 = -math.pi / 2 + t * 1.7
        draw.line((cx, cy, cx + math.cos(a1) * rr * 0.55, cy + math.sin(a1) * rr * 0.55),
                  fill=col, width=4)
        draw.line((cx, cy, cx + math.cos(a2) * rr * 0.8, cy + math.sin(a2) * rr * 0.8),
                  fill=col_soft, width=3)
        draw.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=col)

    elif motif == "network":
        pts = []
        for i in range(9):
            ang = i / 9 * math.tau + t * 0.15
            rad = scale * (0.13 + 0.10 * ((i % 3) / 2))
            pts.append((cx + math.cos(ang) * rad, cy + math.sin(ang) * rad * 0.85))
        for i in range(len(pts)):
            for j in range(i + 1, len(pts)):
                if (i + j) % 3 == 0:
                    draw.line((pts[i][0], pts[i][1], pts[j][0], pts[j][1]), fill=col_soft, width=1)
        for i, (px, py) in enumerate(pts):
            r = 5 if i % 2 else 8
            draw.ellipse((px - r, py - r, px + r, py + r), fill=col if i % 3 == 0 else col_soft)

    elif motif == "cta":
        bw, bh = scale * 0.50, scale * 0.085
        for i, label in enumerate(("WEB", "PODCAST")):
            y = cy - bh + i * (bh * 1.5)
            x0 = cx - bw / 2
            c = col if i == 0 else col_soft
            draw.rounded_rectangle((x0, y, x0 + bw, y + bh), radius=int(bh * 0.5),
                                   outline=c, width=3 if i == 0 else 2)
            f = get_font(FONT_SEMI, int(bh * 0.34))
            lw = draw.textlength(label, font=f)
            draw.text((cx - lw / 2, y + bh / 2 - bh * 0.22), label, font=f, fill=c)


def draw_counter(draw, scene, W, H, accent, t, orient):
    num = int(scene.get("number", 80) * ease_out(clamp((t - 0.15) / 1.1)))
    text = f"{num} %"
    max_w = W * 0.86
    size = int(H * 0.34) if orient == "vertical" else int(H * 0.42)
    font = get_font(FONT_BOLD, size)
    tw = draw.textlength(text, font=font)
    if tw > max_w:
        size = max(10, int(size * max_w / tw))
        font = get_font(FONT_BOLD, size)
        tw = draw.textlength(text, font=font)
    x = W / 2 - tw / 2
    y = H * 0.14 if orient == "vertical" else H * 0.22
    draw.text((x, y), text, font=font, fill=faint(accent, 0.30))


def draw_label(draw, scene, W, H, accent, orient, margin):
    time_txt = scene.get("time", "")
    chap = scene.get("chapter", "")
    size = 28 if orient == "horizontal" else 30
    font = get_font(FONT_SEMI, size)
    x = margin
    y = 70 if orient == "horizontal" else 110
    draw.rounded_rectangle((x, y + size * 0.32, x + 14, y + size * 0.32 + 14),
                           radius=4, fill=accent)
    x += 26
    draw.text((x, y), time_txt, font=font, fill=accent)
    if chap:
        x2 = x + draw.textlength(time_txt, font=font) + 18
        draw.text((x2, y), "·  " + chap, font=font, fill=DIM)
    tag = "PIEZA 2 · VIDEO"
    tf = get_font(FONT_REG, 20)
    tw = draw.textlength(tag, font=tf)
    draw.text((W - margin - tw, y + 4), tag, font=tf, fill=DIM2)


def render_orientation(scenes, durs, orient, out_path, audio_path):
    if orient == "vertical":
        W, H = 1080, 1920
        margin = 90
        big_size, big_lh = 104, 122
        sub_size, sub_lh = 40, 54
        src_size = 25
        src_y = H - 140
        max_w = W - 2 * margin
        big_center = 900
    else:
        W, H = 1920, 1080
        margin = 120
        big_size, big_lh = 88, 104
        sub_size, sub_lh = 36, 48
        src_size = 23
        src_y = H - 82
        max_w = W * 0.60
        big_center = 520

    total_frames = int(round(sum(durs) * FPS))
    frame_idx = 0
    writer = imageio.get_writer(
        out_path, fps=FPS, codec="libx264", quality=8,
        macro_block_size=1, ffmpeg_log_level="error",
    )

    for si, scene in enumerate(scenes):
        accent = ACCENTS.get(scene.get("accent", "cyan"), ACCENTS["cyan"])
        base = make_background(W, H, accent)
        dur = durs[si]
        nframes = max(1, int(round(dur * FPS)))
        font_big = get_font(FONT_BOLD, big_size)
        font_sub = get_font(FONT_REG, sub_size)
        font_src = get_font(FONT_REG, src_size)
        is_last = si == len(scenes) - 1

        for f in range(nframes):
            t = f / FPS
            img = base.copy()
            draw = ImageDraw.Draw(img)

            if scene.get("motif") == "counter":
                draw_counter(draw, scene, W, H, accent, t, orient)
            draw_motif(draw, scene, W, H, accent, t, orient)

            draw_label(draw, scene, W, H, accent, orient, margin)

            if orient == "horizontal" and scene.get("motif", "none") != "none":
                center_x = W * 0.33
            else:
                center_x = W / 2

            lines = big_lines(draw, scene, font_big, max_w)
            block_h = len(lines) * big_lh
            ease = ease_out(clamp(t / 0.6))
            slide = int((1 - ease) * 26)
            y = big_center - block_h / 2 + slide
            for ln in lines:
                lw = draw.textlength(ln, font=font_big)
                draw.text((center_x - lw / 2, y), ln, font=font_big, fill=WHITE)
                y += big_lh

            underline_w = int(max_w * 0.34 * ease_out(clamp((t - 0.25) / 0.8)))
            uy = int(big_center + block_h / 2 + 22)
            draw.rounded_rectangle((center_x - underline_w / 2, uy,
                                    center_x + underline_w / 2, uy + 7),
                                   radius=4, fill=accent)

            sub_lines = wrap(draw, scene.get("sub", ""), font_sub, max_w)
            sy = uy + 44
            for ln in sub_lines:
                lw = draw.textlength(ln, font=font_sub)
                draw.text((center_x - lw / 2, sy), ln, font=font_sub, fill=DIM)
                sy += sub_lh

            src = scene.get("source", "")
            if src:
                sf = get_font(FONT_REG, src_size)
                sw = draw.textlength(src, font=sf)
                draw.text(((W - sw) / 2, src_y), src, font=sf, fill=DIM2)

            gp = frame_idx / max(1, total_frames - 1)
            track_y = H - 10
            draw.rectangle((0, track_y, W, H), fill=(28, 34, 46))
            draw.rectangle((0, track_y, int(W * gp), H), fill=accent)

            fade = min(1.0, t / 0.28)
            if not is_last:
                fade = min(fade, (dur - t) / 0.28)
            fade = clamp(fade)
            if fade < 1.0:
                black = Image.new("RGB", (W, H), (0, 0, 0))
                img = Image.blend(black, img, fade)

            writer.append_data(np.asarray(img))
            frame_idx += 1

    writer.close()

    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    final = out_path.replace("_sin_audio", "")
    cmd = [ffmpeg, "-y", "-i", out_path, "-i", audio_path,
           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", final]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(out_path)
    return final


def read_wav(path):
    with wave.open(path, "rb") as w:
        params = w.getparams()
        frames = w.readframes(w.getnframes())
    arr = np.frombuffer(frames, dtype=np.int16)
    if params.nchannels == 2:
        arr = arr.reshape(-1, 2).mean(axis=1).astype(np.int16)
    return arr, params.framerate


def build_audio(scenes):
    lead = 0.45
    tail = 0.55
    durs = []
    segments = []
    sr = None
    for scene in scenes:
        arr, rate = read_wav(os.path.join(ASSETS, scene["id"] + ".wav"))
        sr = rate
        audio_dur = len(arr) / rate
        dur = max(2.6, audio_dur + lead + tail)
        durs.append(dur)
        n_total = int(round(dur * rate))
        seg = np.zeros(n_total, dtype=np.int16)
        start = int(lead * rate)
        end = min(start + len(arr), n_total)
        seg[start:end] = arr[: end - start]
        segments.append(seg)
    master = np.concatenate(segments)

    audio_path = os.path.join(ASSETS, "narracion.wav")
    with wave.open(audio_path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(master.tobytes())
    return durs, audio_path


def main():
    with open(os.path.join(BASE, "scenes.json"), encoding="utf-8") as fh:
        scenes = json.load(fh)

    durs, audio_path = build_audio(scenes)
    total = sum(durs)
    print(f"Escenas: {len(scenes)} | Duración total: {total:.1f}s ({int(total//60)}:{int(total%60):02d})")

    for orient in ("vertical", "horizontal"):
        out = os.path.join(BASE, f"un_dia_en_la_vida_de_tu_feed_{orient}_sin_audio.mp4")
        print(f"Renderizando {orient}...")
        final = render_orientation(scenes, durs, orient, out, audio_path)
        print(f"  -> {final}")


if __name__ == "__main__":
    main()
