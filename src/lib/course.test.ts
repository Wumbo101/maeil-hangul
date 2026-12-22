import { it, expect } from "vitest"
import { LESSONS, isLessonUnlocked, nextLesson } from "../data/lessons"
import { buildLessonExercises, practice } from "./exercises"
import { gradeCard } from "./srs"
import { audioClips } from "../data/audio-manifest"
it("keeps the full course reachable with a checkpoint after each four lessons", () => {
  const words = new Set(LESSONS.flatMap((l) => l.words.map((w) => w.hangul)).filter((w) => !w.includes(" ")))

  expect(words.size).toBeGreaterThanOrEqual(500)
  expect(new Set(LESSONS.map((l) => l.id)).size).toBe(60)
  const done: string[] = []
  for (const [i, l] of LESSONS.entries()) {
    expect(nextLesson(done)).toBe(l)
    expect(isLessonUnlocked(done, l.id)).toBe(true)
    expect(!!l.boss).toBe(i % 5 === 4)
    const questions = buildLessonExercises(l, 0)
    expect(questions.length).toBeGreaterThanOrEqual(l.boss ? 10 : 6)
    for (const q of questions) {
      if (q.listen) expect(audioClips[q.listen]).toBeTruthy()
      if (q.choices) expect(new Set(q.choices.map((c) => c.title)).size).toBe(q.choices.length)
    }
    done.push(l.id)
  }
  expect(nextLesson(done)).toBeNull()
  expect(isLessonUnlocked(done.slice(5), done[5])).toBe(true)
  expect(isLessonUnlocked([done[5]], done[6])).toBe(false)
})
it("prioritizes missed letters and seeds a repeatable daily set", () => {
  const cards = { "jamo:a": gradeCard(undefined, "jamo:a", false, "2026-01-01") }
  expect(practice("adaptive", LESSONS, cards, 7)[0].focusIds).toEqual(["jamo:a"])
  expect(practice("daily", LESSONS, cards, 5)).toEqual(practice("daily", LESSONS, {}, 5))
  expect(practice("daily", LESSONS, cards, 5)).not.toEqual(practice("daily", LESSONS, cards, 6))
  for (const q of practice("listen", LESSONS, cards, 5)) {
    expect(audioClips[q.listen!]).toBeTruthy()
    expect(q.character).toBeUndefined()
    expect(q.choices?.find((c) => c.id === q.answerId)?.title).toBe(q.listen)
  }
})

it("specifies the target in multi-sound examples and avoids merged vowel pairs", () => {
  const seen = new Set<string>()
  for (let seed = 0; seed < 150; seed++) {
    for (const q of practice("listen", LESSONS, {}, seed)) {
      if (!q.focusIds[0].startsWith("jamo:")) continue
      const target = q.listen!
      seen.add(target)
      if (target === "ㅠ") expect(q.prompt).toContain("first block")
      if (target === "ㅇ") expect(q.note).toContain("silent")
      for (const group of ["ㅐㅔ", "ㅒㅖ", "ㅙㅚㅞ", "ㅏㅇ"]) {
        if (group.includes(target)) expect(q.choices?.filter((c) => group.includes(c.title))).toHaveLength(1)
      }
    }
  }
  expect(seen.size).toBe(40)
})
