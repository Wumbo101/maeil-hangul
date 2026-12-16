import { Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { audioClips } from "@/data/audio-manifest"
import { playPronunciation } from "@/lib/speech"

export function AudioButton({ text, label }: { text: string; label?: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      className="rounded-full"
      data-sfx="result"
      aria-label={label ?? `Play ${audioClips[text]?.speak ?? text}`}
      onClick={() => playPronunciation(text)}
    >
      <Volume2 />
    </Button>
  )
}
