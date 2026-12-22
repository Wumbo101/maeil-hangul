import { useState } from "react"
import { Moon, Settings, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useProgress } from "@/lib/progress"

function ThemePicker() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  function choose(next: boolean) {
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (bar) bar.content = next ? "#191a2b" : "#ffffff"
    try {
      localStorage.setItem("maeil-theme", next ? "dark" : "light")
    } catch {
      // Keep the choice in this window when storage is unavailable.
    }
  }

  return (
    <fieldset className="theme-picker">
      <legend>Appearance</legend>
      <div>
        <button type="button" aria-pressed={dark} onClick={() => choose(true)}>
          <Moon size={18} />
          Dark
        </button>
        <button type="button" aria-pressed={!dark} onClick={() => choose(false)}>
          <Sun size={18} />
          Light
        </button>
      </div>
    </fieldset>
  )
}

export function SettingsDialog() {
  const { state, setSound, setEffects, reset } = useProgress()
  const [confirming, setConfirming] = useState(false)

  return (
    <Dialog onOpenChange={() => setConfirming(false)}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full" aria-label="Settings">
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Settings</DialogTitle>
          <DialogDescription>Your preferences and progress stay in this browser.</DialogDescription>
        </DialogHeader>
        <ThemePicker />
        <Button
          type="button"
          variant="secondary"
          className="h-12 justify-between rounded-2xl font-extrabold"
          onClick={() => setSound(!state.sound)}
        >
          Automatic pronunciation
          <span>{state.sound ? "On" : "Off"}</span>
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="h-12 justify-between rounded-2xl font-extrabold"
          onClick={() => setEffects(!state.effects)}
        >
          Sound effects
          <span>{state.effects ? "On" : "Off"}</span>
        </Button>
        {confirming ? (
          <div className="grid gap-2">
            <p className="text-sm font-bold text-ink">
              This clears your streak, XP, lessons, gems and collection in this browser.
            </p>
            <Button
              type="button"
              variant="destructive"
              className="h-12 rounded-2xl font-extrabold"
              onClick={() => {
                reset()
                setConfirming(false)
              }}
            >
              Reset everything
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-12 rounded-2xl font-extrabold"
              onClick={() => setConfirming(false)}
            >
              Keep my progress
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            className="h-12 rounded-2xl font-extrabold"
            onClick={() => setConfirming(true)}
          >
            Reset progress
          </Button>
        )}
      </DialogContent>
    </Dialog>
  )
}
