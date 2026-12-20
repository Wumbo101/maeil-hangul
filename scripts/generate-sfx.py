"""Original short UI tones. No third-party samples."""

from __future__ import annotations

import math
import struct
import wave
from pathlib import Path

SR = 22050
OUT = Path(__file__).resolve().parents[1] / "public" / "sfx"


def tone(freq: float, t: float, decay: float = 8.0) -> float:
    return math.sin(2 * math.pi * freq * t) * math.exp(-decay * t)


def write(name: str, samples: list[float], peak: float = 0.8, *, rounded: bool = False) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    loudest = max(abs(sample) for sample in samples) or 1
    path = OUT / name
    with wave.open(str(path), "w") as handle:
        handle.setnchannels(1)
        handle.setsampwidth(2)
        handle.setframerate(SR)
        frames = bytearray()
        for sample in samples:
            value = max(-1.0, min(1.0, sample / loudest * peak))
            frames += struct.pack("<h", round(value * 32767) if rounded else int(value * 32767))
        handle.writeframes(frames)
    print(name, len(samples), path.stat().st_size)


def render(duration: float) -> list[float]:
    return [0.0] * int(SR * duration)


def pluck(samples: list[float], start: float, midi: int, gain: float, decay: float = 8) -> None:
    """A soft mallet strike with a short pitch bend and a ringing overtone."""
    freq = 440 * 2 ** ((midi - 69) / 12)
    offset = round(start * SR)
    for i in range(min(len(samples) - offset, round(7 * SR / decay))):
        t = i / SR
        phase = math.tau * freq * (t + 0.00065 * (1 - math.exp(-205 * t)))
        envelope = (1 - math.exp(-700 * t)) * math.exp(-decay * t)
        body = math.sin(phase) + 0.14 * math.sin(2.003 * phase) * math.exp(-14 * t)
        chime = 0.14 * math.sin(3.018 * phase) * math.exp(-18 * t)
        knock = 0.35 * math.sin(phase / 2) * math.exp(-38 * t)
        samples[offset + i] += gain * envelope * (body + chime + knock)


def chord(samples: list[float], start: float, notes: tuple[int, ...], gain: float) -> None:
    """A warm, slightly detuned backing chord under the melody."""
    offset = round(start * SR)
    for note in notes:
        freq = 440 * 2 ** ((note - 69) / 12)
        for i in range(len(samples) - offset):
            t = i / SR
            phase = math.tau * freq * t
            swell = (1 - math.exp(-76 * t)) * math.exp(-4.9 * t)
            samples[offset + i] += gain * swell * (math.sin(phase) + 0.5 * math.sin(phase * 1.005))


def shimmer(samples: list[float], start: float, gain: float) -> None:
    """A brief trail of high, soft bell partials behind the final chord."""
    for index, note in enumerate((78, 81, 86, 90, 93, 98)):
        offset = round((start + index * 0.046) * SR)
        freq = 440 * 2 ** ((note - 69) / 12)
        for i in range(len(samples) - offset):
            t = i / SR
            phase = math.tau * freq * t
            envelope = (1 - math.exp(-180 * t)) * math.exp(-6.4 * t)
            bell = math.sin(phase) + 0.7 * math.sin(phase * 1.004) + 0.16 * math.sin(phase * 2.42)
            samples[offset + i] += gain * (1 - index * 0.105) * envelope * bell


def finish(samples: list[float], tail: float) -> list[float]:
    # Short reflections and a raised-cosine release. End at zero even on rapid repeats.
    mix = samples.copy()
    for delay, gain in ((0.031, 0.11), (0.058, 0.06), (0.083, 0.035)):
        offset = round(SR * delay)
        for i in range(offset, len(mix)):
            mix[i] += gain * samples[i - offset]
    for i, value in enumerate(mix):
        remaining = (len(mix) - i - 1) / SR
        fade = 0.5 - 0.5 * math.cos(math.pi * min(1.0, remaining / tail))
        mix[i] = math.tanh(value * 1.15) * fade
    return mix


def tap() -> list[float]:
    """Pixel Jump: two short, saturated arcade notes a fifth apart."""
    def pulse(t: float, frequency: float, decay: float, drive: float) -> float:
        if t <= 0:
            return 0.0
        attack = 1 - math.exp(-2200 * t)
        return math.tanh(drive * math.sin(math.tau * frequency * t)) * math.exp(-decay * t) * attack

    samples = [0.0] * round(SR * 0.151)
    for i in range(len(samples)):
        t = i / SR
        notes = pulse(t, 987.77, 55, 2.4) + 0.86 * pulse(t - 0.038, 1479.98, 35, 2.1)
        fade = min(1.0, (len(samples) - 1 - i) / (0.014 * SR))
        samples[i] = math.tanh(notes) * (1 - math.exp(-3100 * t)) * (0.5 - 0.5 * math.cos(math.pi * fade))
    return samples


def correct(root: int = 67) -> list[float]:
    # Let the two notes settle before the pronunciation starts, around 210 ms.
    samples = render(0.28)
    pluck(samples, 0, root, 0.90, 26)
    pluck(samples, 0.069, root + 7, 0.96, 17)
    pluck(samples, 0.074, root + 19, 0.26, 21)
    return finish(samples, 0.11)


def wrong() -> list[float]:
    samples = render(0.26)
    for i in range(len(samples)):
        t = i / SR
        freq = 210 - 80 * (t / 0.26)
        samples[i] = math.sin(2 * math.pi * freq * t) * math.exp(-9 * t) * 0.7
    return samples


def lesson() -> list[float]:
    samples = render(1.03)
    chord(samples, 0, (50, 57, 66), 0.20)
    pluck(samples, 0, 69, 0.83)
    pluck(samples, 0.09, 74, 0.82)
    pluck(samples, 0.18, 78, 0.81)
    pluck(samples, 0.34, 81, 0.96, 5.2)
    chord(samples, 0.34, (38, 50, 57, 66, 76), 0.25)
    pluck(samples, 0.47, 86, 0.24)
    shimmer(samples, 0.395, 0.094)
    return finish(samples, 0.18)


def streak(milestone: bool = False) -> list[float]:
    # A small pickup, two syncopated accents and a bright D-major landing.
    samples = render(1.79 if milestone else 1.48)
    chord(samples, 0, (43, 55, 62, 71), 0.21)
    chord(samples, 0.32, (45, 57, 64, 73), 0.21)
    for start, note, gain in (
        (0, 67, 0.91), (0.078, 71, 0.7), (0.156, 74, 0.82),
        (0.32, 76, 0.93), (0.43, 73, 0.64), (0.51, 76, 0.72),
        (0.59, 81, 0.91),
    ):
        pluck(samples, start, note, gain, 10)
    landing = 0.76
    if milestone:
        # Extra turnaround on a streak milestone.
        chord(samples, 0.76, (47, 59, 66, 74), 0.19)
        for i, note in enumerate((83, 81, 78, 81)):
            pluck(samples, 0.76 + 0.08 * i, note, 0.76, 12)
        landing += 0.32
    chord(samples, landing, (38, 50, 57, 66, 69, 76), 0.25)
    pluck(samples, landing, 74, 0.84, 4.7)
    pluck(samples, landing, 86, 0.65, 5.4)
    shimmer(samples, landing + 0.082, 0.165 if milestone else 0.141)
    return finish(samples, 0.18)


def main() -> None:
    write("tap.wav", tap(), 0.13166391849595352, rounded=True)
    write("correct.wav", correct(), 0.52)
    write("correct-three.wav", correct(69), 0.51)
    write("correct-five.wav", correct(72), 0.50)
    write("wrong.wav", wrong(), 0.5)
    write("lesson.wav", lesson(), 0.75)
    write("streak.wav", streak(), 0.75)
    write("milestone.wav", streak(milestone=True), 0.78)


if __name__ == "__main__":
    main()
