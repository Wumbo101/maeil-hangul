import { useState } from "react"
import { Settings } from "lucide-react"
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
          <DialogDescription>
            Progress stays in this browser. Automatic audio uses Korean text-to-speech recordings. You can
            always tap a speaker to listen.
          </DialogDescription>
        </DialogHeader>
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
              This wipes your streak, XP, and lessons on this device.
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
