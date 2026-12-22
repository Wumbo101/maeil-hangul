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

import { undo, lastPurchase, pins, categories } from "./rewards"
import { existsSync } from "node:fs"
it("has 50 unique choices in every expanded category with all three price bands", () => {
  expect(new Set(catalog.map((c) => c.id)).size).toBe(251)
  for (const cat of categories) {
    const choices = catalog.filter((c) => c.category === cat)
    if (cat === "Freezes") {
      expect(choices.map((c) => c.price)).toEqual([75])
      continue
    }
    expect(choices).toHaveLength(50)
    expect(new Set(choices.map((c) => c.name)).size).toBe(50)
    expect(new Set(choices.map((c) => (c.price <= 15 ? 0 : c.price < 75 ? 1 : 2))).size).toBe(3)
    if (cat === "Room")
      for (const item of choices) expect(existsSync("public/room/" + item.id + ".webp")).toBe(true)
  }
})
it("refunds the last purchase once, restoring the equipped item even after a reload", () => {
  const before = redeem(saved(), "berry")
  const after = redeem(before, "crown")
  const undone = undo(JSON.parse(JSON.stringify(after)), "crown")
  expect(undone.locker?.worn.hat).toBe("berry")
  expect(balance(undone)).toBe(balance(before))
  expect(undo(undone, "crown")).toBe(undone)
  expect(undo(after, "berry")).toBe(after)
})
it("keeps the existing postcard and prevents charging for a fifth pinned card", () => {
  const before = { ...saved(), locker: { owned: ["seoul"], worn: { pin: "seoul" }, spent: 20 } }
  const full = redeem(redeem(redeem(before, "spring"), "fall"), "snow")
  expect(pins.map((key) => full.locker?.worn[key])).toEqual(["seoul", "spring", "fall", "snow"])
  expect(redeem(full, "star")).toBe(full)
  const next = redeem(redeem(full, "fall"), "star")
  expect(next.locker?.worn.pin3).toBe("star")
  expect(undo(next, "star").locker?.worn.pin).toBe("seoul")
})
it("refunds unused freezes only", () => {
  const before = saved()
  const after = redeem(before, "freeze")
  const undone = undo(after, "freeze")
  expect(undone.streak.freezes).toBe(before.streak.freezes)
  expect(balance(undone)).toBe(balance(before))
  const used = { ...after, streak: { ...after.streak, freezes: 1, frozenDates: ["2026-01-08"] } }
  expect(lastPurchase(used)).toBeUndefined()
  expect(undo(used, "freeze")).toBe(used)
})
