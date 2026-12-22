import { it, expect } from "vitest"
import { balance, redeem, level, prize, catalog } from "./rewards"
import { freshProgress } from "./storage"
import { LESSONS } from "../data/lessons"
import { audioClips } from "../data/audio-manifest"
function saved() {
  return { ...freshProgress(), completedLessonIds: LESSONS.slice(0, 10).map((l) => l.id), xp: 800 }
}
it("credits past lessons once and gives exactly one gem for every replay including bosses", () => {
  const s = saved()
  expect(balance(s)).toBe(130)
  for (const boss of [false, true]) {
    expect(prize(boss, 0)).toBe(boss ? 25 : 10)
    for (const count of [1, 2, 5, 99]) expect(prize(boss, count)).toBe(1)
  }
  s.lessonAttempts[LESSONS[0].id] = 7
  s.lessonAttempts[LESSONS[4].id] = 3
  expect(balance(s)).toBe(138)
})
it("keeps XP and levels when buying, swapping, and removing accessories", () => {
  const s = saved()
  const bought = redeem(s, "berry")
  expect(balance(bought)).toBe(110)
  expect(bought.xp).toBe(800)
  expect(level(bought.xp)).toBe(4)
  const off = redeem(bought, "berry")
  expect(off.locker?.worn.hat).toBe("")
  const swapped = redeem(redeem(off, "crown"), "berry")
  expect(swapped.locker?.worn.hat).toBe("berry")
  expect(balance(swapped)).toBe(45)
  expect(redeem(swapped, "sea")).toBe(swapped)
  expect(redeem(swapped, "unknown")).toBe(swapped)
})
it("never charges for excess freezes and allows repurchasing after use", () => {
  const s = saved()
  s.completedLessonIds = LESSONS.map((l) => l.id)
  const frozen = redeem(s, "freeze")
  expect(frozen.streak.freezes).toBe(2)
  expect(balance(frozen)).toBe(balance(s) - 75)
  expect(redeem(frozen, "freeze")).toBe(frozen)
  expect(balance(redeem({ ...frozen, streak: s.streak }, "freeze"))).toBe(balance(s) - 150)
})
it("keeps all postcard pronunciations available offline", () => {
  for (const item of catalog.filter((c) => c.category === "Postcards"))
    expect(audioClips[item.word!]?.speak).toBe(item.word)
})
