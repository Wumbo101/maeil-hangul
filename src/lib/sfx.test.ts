import { existsSync, statSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it, vi } from "vitest"
import { playCorrect, playSessionEnd, setEffectsEnabled } from "./sfx"
import { freshProgress } from "./storage"

const sfx = [
  "tap.wav",
  "correct.wav",
  "correct-three.wav",
  "correct-five.wav",
  "wrong.wav",
  "lesson.wav",
  "streak.wav",
  "milestone.wav",
]

describe("sound effects", () => {
  it("defaults to on and ships a short file for each effect", () => {
    expect(freshProgress().effects).toBe(true)
    for (const name of sfx) {
      const file = resolve(process.cwd(), "public/sfx", name)
      expect(existsSync(file), name).toBe(true)
      const size = statSync(file).size
      expect(size, name).toBeGreaterThan(400)
      expect(size, name).toBeLessThan(80_000)
    }
  })

  it("starts and ends reward cues at zero to avoid clicks", () => {
    for (const name of sfx.filter((name) => name !== "wrong.wav")) {
      const wave = readFileSync(resolve(process.cwd(), "public/sfx", name))
      expect(wave.toString("ascii", 0, 4)).toBe("RIFF")
      expect(wave.readInt16LE(44), name).toBe(0)
      expect(wave.readInt16LE(wave.length - 2), name).toBe(0)
    }
  })

  it("builds the chime, distinguishes quest rewards from streaks and honors mute", () => {
    const played: string[] = []
    class MockAudio {
      dataset = {}
      src: string
      constructor(src: string) {
        this.src = src
      }
      play() {
        played.push(this.src.split("/").pop()!)
        return Promise.resolve()
      }
      pause() {}
    }
    vi.stubGlobal("window", {})
    vi.stubGlobal("Audio", MockAudio)
    const reward = { days: 2, bonus: 0, freezeAwarded: false }
    try {
      for (const run of [1, 2, 3, 4, 5, 8, 1]) playCorrect(run)
      expect(played.splice(0)).toEqual([
        "correct.wav",
        "correct.wav",
        "correct-three.wav",
        "correct-three.wav",
        "correct-five.wav",
        "correct-five.wav",
        "correct.wav",
      ])
      playSessionEnd(null, false)
      playSessionEnd(null, true)
      playSessionEnd({ ...reward, type: "quests", bonus: 25 }, true)
      playSessionEnd({ ...reward, type: "goal" }, true)
      playSessionEnd({ ...reward, type: "milestone", days: 7 }, true)
      setEffectsEnabled(false)
      playCorrect(1)
      playSessionEnd({ ...reward, type: "goal" }, true)
      expect(played).toEqual(["lesson.wav", "lesson.wav", "streak.wav", "milestone.wav"])
    } finally {
      setEffectsEnabled(true)
      vi.unstubAllGlobals()
    }
  })
})
