import { asset } from "@/lib/asset"
import { audioClips } from "@/data/audio-manifest"

let player: HTMLAudioElement | null = null

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window
}

export function hasClip(text: string): boolean {
  return Boolean(text && audioClips[text])
}

/** Bundled recording. Call this inside the tap handler so Safari keeps the gesture. */
export function playPronunciation(text: string): void {
  if (player) player.pause()
  if (speechSupported() && window.speechSynthesis.speaking) window.speechSynthesis.cancel()
  if (!text || typeof Audio === "undefined") {
    speakKorean(audioClips[text]?.speak ?? text)
    return
  }
  const clip = audioClips[text]
  if (!clip) {
    speakKorean(audioClips[text]?.speak ?? text)
    return
  }
  const url = asset("audio/" + clip.file)
  if (!player) {
    player = new Audio()
    player.volume = 1
  }
  player.src = url
  const started = player.play()
  if (started) {
    started.catch((error) => {
      if (error.name !== "AbortError" && player?.getAttribute("src") === url) speakKorean(clip.speak)
    })
  }
}

/** Keep a spoken answer on screen until its recording ends. */
export function pronunciationPlaying(): boolean {
  return !!player && !player.paused && !player.ended
}

/** Last resort when a clip is missing or the device blocks playback. */
export function speakKorean(text: string): boolean {
  if (!speechSupported() || !text) return false
  try {
    const synth = window.speechSynthesis
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = "ko-KR"
    utter.rate = 0.85
    const voices = synth.getVoices()
    const voice = voices.find((item) => item.lang.toLowerCase().replace("_", "-").startsWith("ko"))
    if (voice) utter.voice = voice
    synth.cancel()
    synth.speak(utter)
    return true
  } catch {
    return false
  }
}
