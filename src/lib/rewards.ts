import { additions } from "../data/collection"
import { LESSONS } from "../data/lessons"
import { FREEZE_CAP } from "./streak"
import type { ProgressState } from "./storage"

export const categories = ["Outfits", "Room", "Themes", "Freezes", "Displays", "Postcards"] as const
export type Category = (typeof categories)[number]
export type Item = {
  id: string
  name: string
  category: Category
  slot: string
  price: number
  word?: string
  icon?: string
  tint?: string
}
export const catalog: Item[] = [
  { id: "berry", name: "Strawberry cap", category: "Outfits", slot: "hat", price: 20 },
  { id: "frames", name: "Study glasses", category: "Outfits", slot: "eyes", price: 15 },
  { id: "crown", name: "Golden crown", category: "Outfits", slot: "hat", price: 65 },
  { id: "bow", name: "Rose bow tie", category: "Outfits", slot: "tie", price: 25 },
  { id: "plant", name: "Desk plant", category: "Room", slot: "plant", price: 15 },
  { id: "light", name: "Moon lamp", category: "Room", slot: "lamp", price: 30 },
  { id: "books", name: "Study stack", category: "Room", slot: "books", price: 20 },
  { id: "cherry", name: "Cherry blossom", category: "Themes", slot: "theme", price: 60 },
  { id: "sea", name: "Sea breeze", category: "Themes", slot: "theme", price: 60 },
  { id: "freeze", name: "Streak freeze", category: "Freezes", slot: "freeze", price: 75 },
  { id: "gold", name: "Gold shelf", category: "Displays", slot: "shelf", price: 25 },
  { id: "jade", name: "Jade shelf", category: "Displays", slot: "shelf", price: 35 },
  { id: "seoul", name: "Seoul", word: "서울", category: "Postcards", slot: "pin", price: 20 },
  { id: "hallasan", name: "Mount Halla", word: "한라산", category: "Postcards", slot: "pin", price: 25 },
  { id: "snow", name: "Winter", word: "겨울", category: "Postcards", slot: "pin", price: 15 },
  ...additions,
  { id: "sunrise", name: "Sunrise", word: "해돋이", category: "Postcards", slot: "pin", price: 20 },
]
export const pins = ["pin", "pin2", "pin3", "pin4"]
export function slotFor(worn: Record<string, string>, item: Item) {
  if (!item.word) return item.slot
  return pins.find((s) => worn[s] === item.id) ?? pins.find((s) => !worn[s])
}
export const byId = (id: string) => catalog.find((item) => item.id === id)
type Receipt = { id: string; cost: number; previous?: string; used: number }
export type Locker = { spent: number; owned: string[]; worn: Record<string, string>; receipts?: Receipt[] }
export function lastPurchase(s: ProgressState) {
  return s.locker?.receipts?.find(
    (r) => r.id !== "freeze" || (s.streak.freezes > 0 && r.used === s.streak.frozenDates.length),
  )
}
export function undo(s: ProgressState, id: string): ProgressState {
  const locker = s.locker,
    receipt = lastPurchase(s)
  if (!locker || !receipt || receipt.id !== id) return s
  const worn = { ...locker.worn }
  const slot = Object.keys(worn).find((k) => worn[k] === id)
  if (slot) worn[slot] = receipt.previous ?? ""
  return {
    ...s,
    streak: id === "freeze" ? { ...s.streak, freezes: s.streak.freezes - 1 } : s.streak,
    locker: {
      spent: locker.spent - receipt.cost,
      owned: locker.owned.filter((x) => x !== id),
      worn,
      receipts: locker.receipts?.filter((r) => r !== receipt),
    },
  }
}
export const empty: Locker = { spent: 0, owned: [], worn: {} }
export const level = (xp: number) => 1 + Math.floor(xp / 250)
export function prize(boss: boolean, previous: number) {
  return previous === 0 ? (boss ? 25 : 10) : 1
}
export function balance(s: ProgressState) {
  return (
    LESSONS.reduce(
      (sum, l) =>
        s.completedLessonIds.includes(l.id)
          ? sum + prize(!!l.boss, 0) + Math.max(0, (s.lessonAttempts[l.id] ?? 1) - 1)
          : sum,
      0,
    ) - (s.locker?.spent ?? 0)
  )
}
export function redeem(s: ProgressState, id: string): ProgressState {
  const item = catalog.find((t) => t.id === id)
  if (!item) return s
  const locker = s.locker ?? empty
  const owned = locker.owned.includes(id)
  const cost = owned ? 0 : item.price
  if (balance(s) < cost) return s
  const spent = locker.spent + cost
  const receipts = owned
    ? locker.receipts
    : [
        {
          id,
          cost,
          previous: item.word ? undefined : locker.worn[item.slot],
          used: s.streak.frozenDates.length,
        },
        ...(locker.receipts ?? []),
      ]
  if (id === "freeze") {
    if (s.streak.freezes >= FREEZE_CAP) return s
    return {
      ...s,
      locker: { ...locker, spent, receipts },
      streak: { ...s.streak, freezes: s.streak.freezes + 1 },
    }
  }
  const slot = slotFor(locker.worn, item)
  if (!slot) return s
  const worn = { ...locker.worn, [slot]: locker.worn[slot] === id ? "" : id }
  return { ...s, locker: { spent, receipts, owned: owned ? locker.owned : [...locker.owned, id], worn } }
}
export const badges = [
  [100, "First steps", "🌱"],
  [250, "Rising star", "⭐"],
  [500, "Sound scout", "🎧"],
  [1000, "Bookworm", "📚"],
  [2000, "Trailblazer", "🔥"],
  [4000, "Tiger spirit", "🐯"],
  [6000, "Pathfinder", "🏔️"],
  [10000, "Maeil legend", "🏆"],
] as const
