import { expect, it } from "vitest"
import { readFileSync } from "node:fs"
import { freshStreak, recordPractice, dailyQuests, QUEST_BONUS } from "./streak"
import { LESSONS } from "../data/lessons"
import { JAMO } from "../data/jamo"
import { audioClips } from "../data/audio-manifest"
import { buildLessonExercises, buildReviewExercises } from "./exercises"
import { composeSyllable } from "./hangul"
import { gradeCard } from "./srs"

it("awards one daily quest bonus even across replays and resets goals locally", () => {
  const today = "2026-12-31"
  let s = freshStreak()
  for (let n = 0; n < 5; n++) s = recordPractice(s, today, 10, false, true).streak
  const result = recordPractice(s, today, 15, true)
  expect(result.bonus).toBe(QUEST_BONUS)
  expect(result.streak.xpByDate[today]).toBe(65 + QUEST_BONUS)
  expect(recordPractice(result.streak, today, 0, true).bonus).toBe(0)
  expect(dailyQuests(result.streak, "2027-01-01").every((q) => q.value === 0)).toBe(true)
})
it("handles a saved v1 streak without daily answer history", () => {
  const s = freshStreak()
  delete s.correctByDate
  const r = recordPractice(s, "2026-12-16", 5, false, true)
  expect(r.streak.correctByDate?.["2026-12-16"]).toBe(1)
})
it("keeps audio mappings and actual Unicode clip names aligned", () => {
  const manifest = JSON.parse(readFileSync("public/audio/manifest.json", "utf8"))
  expect(manifest).toEqual(audioClips)
  for (const [key, { file, speak }] of Object.entries(audioClips)) {
    expect(file).toBe([...speak].map((c) => c.charCodeAt(0).toString(16)).join("-") + ".mp3")
    if (key.charCodeAt(0) >= 0xac00) expect(speak).toBe(key)
  }
  for (const j of JAMO) {
    const sample =
      j.kind === "consonant"
        ? composeSyllable(j.char, "ㅏ")
        : j.char === "ㅠ"
          ? "유리"
          : composeSyllable("ㅇ", j.char)
    expect(audioClips[j.char].speak).toBe(sample)
  }
  for (const l of LESSONS)
    for (const e of l.concept?.examples ?? []) expect(audioClips[e.hangul]).toBeDefined()
})
it("practices every new letter in each lesson and has exactly one valid choice", () => {
  for (const l of LESSONS)
    for (let i = 0; i < 20; i++) {
      const items = buildLessonExercises(l, i)
      for (const j of l.newJamo) expect(items.some((e) => e.focusIds.includes("jamo:" + j))).toBe(true)
      for (const e of items) {
        if (e.build) {
          const b = e.build
          expect(composeSyllable(b.initial, b.medial, b.final)).toBe(e.character)
          if (b.final) expect(b.finalChoices).toContain(b.final)
        } else expect(e.choices?.filter((c) => c.id === e.answerId)).toHaveLength(1)
      }
    }
})
it("schedules a missed letter only once per review", () => {
  const card = gradeCard(undefined, "jamo:a", false, "2026-12-01")
  expect(buildReviewExercises([card], 1, 0)).toHaveLength(1)
})
