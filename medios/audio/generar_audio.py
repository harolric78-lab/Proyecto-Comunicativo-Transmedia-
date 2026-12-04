"""Genera el kit sonoro original del podcast (intro, transición, cama y cierre).

Uso: python generar_audio.py
Requiere: numpy, imageio-ffmpeg (ffmpeg con libmp3lame).
"""
import os
import subprocess
import wave

import numpy as np
import imageio_ffmpeg

SR = 44100
OUT = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)


def note(freq, dur, amp=0.2, decay=3.0, harmonics=(1.0, 0.5, 0.25)):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.zeros(n)
    for k, h in enumerate(harmonics, 1):
        w += h * np.sin(2 * np.pi * freq * k * t)
    env = np.exp(-decay * t)
    atk = max(1, int(0.006 * SR))
    env[:atk] *= np.linspace(0, 1, atk)
    rel = max(1, int(0.02 * SR))
    env[-rel:] *= np.linspace(1, 0, rel)
    return amp * w * env


def pad(freqs, dur, amp=0.10):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.zeros(n)
    for f in freqs:
        for det in (-0.4, 0.0, 0.4):
            w += np.sin(2 * np.pi * (f + det) * t + rng.uniform(0, 6.283))
    w *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.12 * t)
    w = soft(w)
    fade = int(0.8 * SR)
    w[:fade] *= np.linspace(0, 1, fade)
    w[-fade:] *= np.linspace(1, 0, fade)
    return amp * w / (len(freqs) * 3)


def soft(x, taps=41):
    k = np.hanning(taps)
    k /= k.sum()
    return np.convolve(x, k, mode="same")


def place(buf, sig, at):
    i = int(at * SR)
    j = min(len(buf), i + len(sig))
    if j > i:
        buf[i:j] += sig[: j - i]


def reverb(x, delays=(0.11, 0.19, 0.31), gains=(0.25, 0.16, 0.10)):
    out = x.copy()
    for d, g in zip(delays, gains):
        n = int(d * SR)
        out[n:] += g * x[:-n]
    return out


def save(name, mono):
    mono = mono / max(1e-9, np.max(np.abs(mono))) * 0.88
    stereo = np.stack([mono, mono], axis=1)
    pcm = (np.clip(stereo, -1, 1) * 32767).astype(np.int16)
    wav_path = os.path.join(OUT, name + ".wav")
    mp3_path = os.path.join(OUT, name + ".mp3")
    with wave.open(wav_path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [ffmpeg, "-y", "-loglevel", "error", "-i", wav_path,
         "-codec:a", "libmp3lame", "-b:a", "192k", mp3_path],
        check=True,
    )
    os.remove(wav_path)
    print("OK", name + ".mp3", f"{len(mono) / SR:.1f}s")


def intro():
    dur = 10.0
    buf = np.zeros(int(dur * SR))
    place(buf, pad([220.00, 261.63, 329.63], 10.0, amp=0.09), 0)
    arp = [220.00, 261.63, 329.63, 440.00, 329.63, 261.63, 329.63, 440.00]
    for i, f in enumerate(arp):
        place(buf, note(f, 1.6, amp=0.16, decay=2.2), 0.15 + i * 0.42)
    place(buf, note(880.0, 2.2, amp=0.06, decay=1.4), 6.4)
    return reverb(buf)


def transition():
    dur = 3.0
    buf = np.zeros(int(dur * SR))
    t = np.arange(int(0.03 * SR)) / SR
    click = 0.25 * np.sin(2 * np.pi * 2400 * t) * np.exp(-60 * t)
    place(buf, click, 0.02)
    place(buf, note(659.25, 1.1, amp=0.18, decay=3.0), 0.18)
    place(buf, note(880.00, 1.4, amp=0.16, decay=2.6), 0.42)
    return reverb(buf, gains=(0.18, 0.10, 0.06))


def bed():
    dur = 48.0
    buf = np.zeros(int(dur * SR))
    chords = [
        [220.00, 261.63, 329.63],
        [174.61, 220.00, 261.63],
        [261.63, 329.63, 392.00],
        [196.00, 246.94, 293.66],
    ]
    step = 8.0
    for i in range(int(dur / step)):
        ch = chords[i % len(chords)]
        place(buf, pad(ch, step + 0.4, amp=0.075), i * step)
    for i, f in enumerate([440.0, 523.25, 659.25, 783.99] * 6):
        if 0.6 + i * 1.9 < dur:
            place(buf, note(f, 2.0, amp=0.035, decay=1.6), 0.6 + i * 1.9)
    return soft(reverb(buf), taps=81)


def outro():
    dur = 12.0
    buf = np.zeros(int(dur * SR))
    place(buf, pad([220.00, 261.63, 329.63, 440.00], 12.0, amp=0.085), 0)
    arp = [440.00, 329.63, 261.63, 220.00, 261.63, 329.63]
    for i, f in enumerate(arp):
        place(buf, note(f, 2.2, amp=0.13, decay=1.8), 0.4 + i * 0.55)
    place(buf, note(220.00, 5.0, amp=0.10, decay=0.8), 5.2)
    return reverb(buf)


if __name__ == "__main__":
    save("intro", intro())
    save("transicion", transition())
    save("cama-sonora", bed())
    save("outro", outro())
