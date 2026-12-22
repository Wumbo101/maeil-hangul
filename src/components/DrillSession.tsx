import { useEffect, useRef, useState } from "react"
import { audioClips } from "@/data/audio-manifest"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { AudioButton } from "@/components/AudioButton"
import { builtSyllable, type Exercise } from "@/lib/exercises"
import { useProgress } from "@/lib/progress"
import { playPronunciation, pronunciationPlaying } from "@/lib/speech"
import { playCorrect, playWrong } from "@/lib/sfx"
import { jamoById } from "@/data/jamo"

type Item = { exercise: Exercise; misses: number; graded: boolean }

function clipText(exercise: Exercise): string {
  if (exercise.listen) return exercise.listen
  if (exercise.kind === "match") return exercise.answerId ?? ""
  if (exercise.character) return exercise.character
  if (exercise.answerId) {
    try {
      return jamoById(exercise.answerId).char
    } catch {
      return ""
    }
  }
  return ""
}

function emptySlots(exercise: Exercise | undefined) {
  const only = exercise?.build?.initialChoices.length === 1 ? exercise.build.initialChoices[0] : ""
  return { initial: only, medial: "", final: "" }
}

export function DrillSession({
  exercises,
  speed = false,
  sprint = false,
  xpEach,
  onExit,
  onFinish,
}: {
  exercises: Exercise[]
  speed?: boolean
  sprint?: boolean
  xpEach: number
  onExit: () => void
  onFinish: (summary: { correct: number; total: number; xp: number }) => void
}) {
  const { recordAnswer, state } = useProgress()
  const [queue, setQueue] = useState<Item[]>(() =>
    exercises.map((exercise) => ({ exercise, misses: 0, graded: false })),
  )
  const [picked, setPicked] = useState<string | null>(null)
  const [slots, setSlots] = useState(() => emptySlots(exercises[0]))
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle")
  const [firstCorrect, setFirstCorrect] = useState(0)
  const [xp, setXp] = useState(0)
  const [confirmExit, setConfirmExit] = useState(false)
  const [round, setRound] = useState(0)
  const gradedThisRound = useRef(new Map<string, boolean>())
  const correctRun = useRef(0)
  const reported = useRef(false)
  const timer = useRef<number | null>(null)

  const [seconds, setSeconds] = useState(speed ? 30 : 45)
  useEffect(() => {
    if (!speed && !sprint) return
    const end = Date.now() + (speed ? 30000 : 45000)
    const interval = setInterval(() => setSeconds(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 200)
    return () => clearInterval(interval)
  }, [speed, sprint])
  const current = queue[0]
  const questionKey = `${current?.exercise.id ?? ""}:${round}`
  const [seenKey, setSeenKey] = useState(questionKey)
  if (current && questionKey !== seenKey) {
    setSeenKey(questionKey)
    setSlots(emptySlots(current.exercise))
    setPicked(null)
    setStatus("idle")
  }
  const total = exercises.length
  const progress = total === 0 ? 0 : Math.round(((total - queue.length) / total) * 100)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    if ((queue.length > 0 && (!speed || seconds > 0)) || reported.current) return
    reported.current = true
    onFinish({
      correct: firstCorrect,
      total: speed ? total - queue.length + Number(!!current?.graded) : total,
      xp,
    })
  }, [firstCorrect, onFinish, queue.length, total, xp, current, seconds, speed])

  function clearTimer() {
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = null
  }

  function advance(correct: boolean) {
    clearTimer()
    window.scrollTo(0, 0)
    setRound((value) => value + 1)
    setQueue((items) => {
      const [head, ...rest] = items
      if (!head) return items
      if (speed || correct || head.misses >= 2) return rest
      return [...rest, head]
    })
  }

  if (!current) return null
  const exercise = current.exercise
  const sample = exercise.character && audioClips[exercise.character]?.speak

  function gradeFirst(correct: boolean) {
    if (!current.graded) {
      recordAnswer(
        exercise.focusIds
          .filter((id) => {
            const previous = gradedThisRound.current.get(id)
            if (previous === false || previous === correct) return false
            gradedThisRound.current.set(id, correct)
            return true
          })
          .map((id) => ({ id, correct })),
        correct ? xpEach : 0,
      )
      if (correct) {
        setFirstCorrect((value) => value + 1)
        setXp((value) => value + xpEach)
      }
    }
    correctRun.current = correct ? correctRun.current + 1 : 0
    if (correct) {
      playCorrect(correctRun.current)
      if (state.sound && !speed) playPronunciation(clipText(exercise))
    } else playWrong()
    setQueue((items) =>
      items.map((item, index) =>
        index === 0 ? { ...item, graded: true, misses: correct ? item.misses : item.misses + 1 } : item,
      ),
    )
  }

  function advanceAfterFeedback() {
    clearTimer()
    let delay = exercise.kind === "build" ? 900 : 700
    // The MP3s include trailing silence. Leave room for the spoken part before the fanfare.
    if (queue.length === 1 && state.sound && state.effects) {
      const text = clipText(exercise)
      const syllables = (audioClips[text]?.speak ?? text).length
      delay = syllables <= 1 ? 900 : syllables <= 3 ? 1100 : 1250
    }
    const deadline = Date.now() + 3000
    function finishFeedback() {
      if (!speed && state.sound && pronunciationPlaying() && Date.now() < deadline) {
        timer.current = window.setTimeout(finishFeedback, 80)
        return
      }
      advance(true)
    }
    timer.current = window.setTimeout(finishFeedback, speed ? 300 : delay)
  }

  function answerChoice(id: string) {
    if (status !== "idle" || !exercise.answerId) return
    const correct = id === exercise.answerId
    setPicked(id)
    gradeFirst(correct)
    setStatus(correct ? "correct" : "wrong")
    if (correct) advanceAfterFeedback()
    else if (speed) timer.current = window.setTimeout(() => advance(false), 850)
  }

  function checkBuild() {
    if (status !== "idle" || !exercise.build) return
    const built = builtSyllable(slots.initial, slots.medial, slots.final)
    const correct = built === exercise.character
    gradeFirst(correct)
    setStatus(correct ? "correct" : "wrong")
    if (correct) advanceAfterFeedback()
  }

  const buildReady = Boolean(
    exercise.build && slots.initial && slots.medial && (exercise.build.final ? slots.final : true),
  )
  const preview = exercise.build ? builtSyllable(slots.initial, slots.medial, slots.final) : null

  return (
    <div className="drill flex min-h-full flex-col px-5 pt-4 pb-8">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={status === "correct"}
          className="rounded-full"
          aria-label="Leave practice"
          onClick={() => setConfirmExit(true)}
        >
          <X />
        </Button>
        {(speed || sprint) && <b>{seconds ? seconds + "s" : "Keep going"}</b>}
        <Progress value={speed ? (seconds / 30) * 100 : progress} className="h-3 flex-1 bg-muted" />
        <span className="w-12 text-right text-sm font-extrabold text-flame">+{xp}</span>
      </div>

      <p className="mt-6 text-xl font-extrabold" aria-live="polite">
        {exercise.prompt}
      </p>
      {exercise.listen && (
        <div className="flex items-center gap-4 mt-5">
          <AudioButton text={exercise.listen} label="Play challenge" />
          <b>Tap to listen</b>
        </div>
      )}
      {exercise.kind === "sound-to-char" && (
        <div className="mt-4">
          <AudioButton text={clipText(exercise)} label="Play sound example" />
        </div>
      )}
      {exercise.kind !== "build" && exercise.note ? (
        <p className="mt-1 text-lg font-extrabold text-ink">{exercise.note}</p>
      ) : null}

      {exercise.kind !== "build" && exercise.character ? (
        <div className="mt-6 flex items-center justify-center gap-3">
          <p
            lang="ko"
            className="question-char"
            style={{ fontSize: "min(92px," + 66 / exercise.character.length + "vw)" }}
          >
            {exercise.character}
          </p>
          <div className="grid justify-items-center gap-1">
            <AudioButton text={exercise.character} />
            {sample && sample !== exercise.character && <span lang="ko">{sample}</span>}
          </div>
        </div>
      ) : null}

      {exercise.kind === "build" && exercise.build ? (
        <div className="mt-2">
          <div className="flex min-h-28 items-center justify-center gap-3">
            <p className="font-display text-7xl leading-none text-ink">{preview ?? "·"}</p>
            {preview && audioClips[preview] ? <AudioButton text={preview} /> : null}
          </div>
          <p className="text-center text-base font-extrabold text-ink">
            {exercise.romanization}
            <span className="mt-1 block text-sm font-bold text-muted-foreground">{exercise.note}</span>
          </p>
          <SlotBank
            label="First consonant"
            choices={exercise.build.initialChoices}
            value={slots.initial}
            locked={exercise.build.initialChoices.length === 1}
            disabled={status !== "idle"}
            onPick={(initial) => setSlots((prev) => ({ ...prev, initial }))}
          />
          <SlotBank
            label="Vowel"
            choices={exercise.build.medialChoices}
            value={slots.medial}
            disabled={status !== "idle"}
            onPick={(medial) => setSlots((prev) => ({ ...prev, medial }))}
          />
          {exercise.build.final ? (
            <SlotBank
              label="Final consonant"
              choices={exercise.build.finalChoices}
              value={slots.final}
              disabled={status !== "idle"}
              onPick={(final) => setSlots((prev) => ({ ...prev, final }))}
            />
          ) : null}
        </div>
      ) : (
        <div
          className={
            exercise.choices?.every((choice) => choice.hangul)
              ? "mt-8 grid grid-cols-2 gap-3"
              : "mt-6 grid grid-cols-1 gap-3"
          }
        >
          {exercise.choices?.map((choice) => {
            const isAnswer = status !== "idle" && choice.id === exercise.answerId
            const isWrong = status === "wrong" && picked === choice.id && !isAnswer
            return (
              <Button
                key={choice.id}
                type="button"
                variant="outline"
                data-testid="choice"
                data-sfx="result"
                disabled={status !== "idle"}
                onClick={() => answerChoice(choice.id)}
                className={[
                  "h-auto min-h-16 rounded-2xl px-4 py-3 whitespace-normal",
                  choice.hangul ? "min-h-28 justify-center" : "justify-start text-left",
                  isAnswer ? "border-transparent bg-[#14804a] text-white hover:bg-[#14804a]" : "",
                  isWrong ? "border-transparent bg-[#d7263d] text-white hover:bg-[#d7263d]" : "",
                ].join(" ")}
              >
                <span className="flex flex-col items-start gap-0.5">
                  <span
                    lang={choice.hangul ? "ko" : undefined}
                    style={
                      choice.hangul && choice.title.length > 1
                        ? {
                            fontSize: "clamp(19px," + 30 / choice.title.length + "vw,36px)",
                            lineHeight: 1.3,
                            overflowWrap: "anywhere",
                          }
                        : undefined
                    }
                    className={
                      choice.hangul ? "font-display text-6xl leading-none" : "text-lg font-extrabold"
                    }
                  >
                    {choice.title}
                  </span>
                  {choice.detail ? (
                    <span
                      className={
                        isAnswer || isWrong
                          ? "text-sm font-bold text-white/90"
                          : "text-sm font-bold text-muted-foreground"
                      }
                    >
                      {choice.detail}
                    </span>
                  ) : null}
                </span>
              </Button>
            )
          })}
        </div>
      )}

      {status === "correct" ? (
        <p
          role="status"
          className="mt-5 rounded-2xl bg-[#e5f6ea] dark:bg-[#15392f] dark:text-[#8df2bc] px-4 py-3 font-extrabold text-[#146c38]"
        >
          {current.misses === 0 ? `That's it. +${xpEach} XP` : "Got it."}
        </p>
      ) : null}
      {status === "wrong" ? (
        <div
          role="alert"
          ref={(node) => {
            node?.scrollIntoView({ block: "nearest" })
          }}
          className="mt-5 rounded-2xl bg-[#fde8e6] dark:bg-[#472332] px-4 py-3"
        >
          <p className="font-extrabold text-[#9f1d2c] dark:text-[#ffafba]">{exercise.explain}</p>
          {!speed && (
            <Button
              type="button"
              className="mt-3 h-12 w-full rounded-2xl font-extrabold"
              onClick={() => advance(false)}
            >
              Continue
            </Button>
          )}
        </div>
      ) : null}

      {exercise.kind === "build" && status === "idle" ? (
        <Button
          type="button"
          data-sfx="result"
          className="mt-6 h-14 w-full rounded-2xl text-base font-extrabold"
          disabled={!buildReady}
          onClick={checkBuild}
        >
          Check
        </Button>
      ) : null}

      <Dialog open={confirmExit} onOpenChange={setConfirmExit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Leave this round?</DialogTitle>
            <DialogDescription>
              You’ll keep the XP you earned. This round will start over next time.
            </DialogDescription>
          </DialogHeader>
          <Button type="button" className="h-12 rounded-2xl font-extrabold" onClick={onExit}>
            Leave
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-12 rounded-2xl font-extrabold"
            onClick={() => setConfirmExit(false)}
          >
            Keep going
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function SlotBank({
  label,
  choices,
  value,
  disabled,
  locked = false,
  onPick,
}: {
  label: string
  choices: string[]
  value: string
  disabled: boolean
  locked?: boolean
  onPick: (value: string) => void
}) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-xs font-extrabold tracking-[0.14em] text-muted-foreground uppercase">{label}</p>
      <div className="slots flex flex-wrap gap-2">
        {choices.map((choice) => {
          const selected = value === choice
          return (
            <Button
              key={`${label}-${choice}`}
              type="button"
              variant={selected ? "default" : "outline"}
              disabled={disabled || locked}
              aria-pressed={selected}
              className="h-14 min-w-14 rounded-2xl font-display text-3xl"
              onClick={() => onPick(choice)}
            >
              {choice}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
