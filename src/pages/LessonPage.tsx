import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Tiger } from "@/components/Tiger"
import { prize, level, badges } from "@/lib/rewards"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AudioButton } from "@/components/AudioButton"
import { DrillSession } from "@/components/DrillSession"
import { audioClips } from "@/data/audio-manifest"
import { jamoById, type Jamo } from "@/data/jamo"
import { isLessonUnlocked, lessonById, lessonIndex, nextLesson, type Lesson } from "@/data/lessons"
import { buildLessonExercises } from "@/lib/exercises"
import { jamoChars, romanize } from "@/lib/hangul"
import { DRILL_XP, LESSON_BONUS } from "@/lib/streak"
import { useProgress } from "@/lib/progress"
import { playSessionEnd } from "@/lib/sfx"

function Example({ hangul, caption }: { hangul: string; caption: string }) {
  return (
    <div className="sample">
      <span>
        <b lang="ko">{hangul}</b>
        <span>{caption}</span>
      </span>
      <AudioButton text={hangul} />
    </div>
  )
}

function Letter({ letter, lesson }: { letter: Jamo; lesson: Lesson }) {
  const sample = audioClips[letter.char].speak
  const word = lesson.words.find((w) => jamoChars(w.hangul).includes(letter.char) && w.hangul !== sample)
  return (
    <article className="teaching">
      <h1 lang="ko">{letter.char}</h1>
      <h2>{letter.romanization}</h2>
      <p className="hint">{letter.hint}</p>
      <p>{letter.detail}</p>
      <Example
        hangul={sample}
        caption={
          romanize(sample) +
          (sample === "유리" ? " · glass" : letter.kind === "consonant" ? " · with ㅏ" : " · vowel sound")
        }
      />
      {letter.char === "ㅇ" ? (
        <Example hangul="강" caption="gang · river · final ng" />
      ) : (
        word && <Example hangul={word.hangul} caption={word.romanization + " · " + word.meaning} />
      )}
    </article>
  )
}

export function LessonPage() {
  const { lessonId = "" } = useParams()
  const lesson = lessonById(lessonId)
  const { state, finishLesson, presentCelebration } = useProgress()
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<"teach" | "drill" | "done">("teach")
  const [summary, setSummary] = useState({ correct: 0, total: 0, xp: 0 })
  const [retry, setRetry] = useState(0)
  const [startingXp] = useState(state.xp)
  const finished = useRef(false)
  const exercises = useMemo(
    () => (lesson ? buildLessonExercises(lesson, (state.lessonAttempts[lesson.id] ?? 0) + retry) : []),
    [lesson, state.lessonAttempts, retry],
  )
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index, phase])
  if (!lesson || !isLessonUnlocked(state.completedLessonIds, lesson.id))
    return (
      <div className="p-8">
        <h1 className="mb-4">{lesson ? "Finish the previous lesson first." : "Lesson not found"}</h1>
        <Link className="text-primary" to="/learn">
          See learning path
        </Link>
      </div>
    )
  if (phase === "drill")
    return (
      <DrillSession
        sprint={lesson.sprint}
        exercises={exercises}
        xpEach={DRILL_XP}
        onExit={() => {
          playSessionEnd(presentCelebration(), false)
          setPhase("teach")
        }}
        onFinish={(result) => {
          if (finished.current) return
          if (lesson.boss && result.correct < 8) {
            setSummary(result)
            setPhase("done")
            playSessionEnd(presentCelebration(), false)
            return
          }
          finished.current = true
          const bonus = state.completedLessonIds.includes(lesson.id) ? 0 : LESSON_BONUS
          finishLesson(lesson.id)
          setSummary({ ...result, xp: result.xp + bonus })
          setPhase("done")
          playSessionEnd(presentCelebration(), true)
        }}
      />
    )
  if (phase === "done") {
    if (lesson.boss && summary.correct < 8)
      return (
        <div className="finish">
          <small>Boss challenge</small>
          <h1>{summary.correct} / 10</h1>
          <p>Get 8 right on your first tries to pass. You earned {summary.xp} XP.</p>
          <button
            className="action"
            onClick={() => {
              setRetry(retry + 1)
              setPhase("drill")
            }}
          >
            Try again
          </button>
          <Link to="/review">Practice first</Link>
        </div>
      )
    const next = nextLesson(state.completedLessonIds)
    return (
      <div className="finish">
        <Tiger worn={state.locker?.worn} mini />
        <small>Lesson complete</small>
        <h1>{lesson.title}</h1>
        <h2>+{summary.xp} XP</h2>
        {badges
          .filter(([n]) => startingXp < n && n <= state.xp)
          .map(([, title, icon]) => (
            <b key={title}>
              {icon} New badge · {title}
            </b>
          ))}
        <Link to="/shop" className="loot">
          💎 +{prize(!!lesson.boss, (state.lessonAttempts[lesson.id] ?? 1) - 1)}{" "}
          {(state.lessonAttempts[lesson.id] ?? 1) > 1 ? "gem" : "gems"} · Level {level(state.xp)} · Shop →
        </Link>
        <p>
          {summary.correct} of {summary.total} right on the first try.
        </p>
        <p>
          {summary.correct === summary.total ? "Perfect round!" : "Visit Practice to work on tricky sounds."}
        </p>
        {next ? (
          <Link className="action" to={"/lesson/" + next.id}>
            Next up · {next.title}
            <ArrowRight size={19} />
          </Link>
        ) : (
          <Link className="action" to="/review">
            Practice all lessons
          </Link>
        )}
        <Link className="subaction" to="/">
          Back home
        </Link>
      </div>
    )
  }
  const concept = index === 0 ? lesson.concept : null
  const intro = lesson.newJamo.length + Number(!!lesson.concept)
  const count = intro + (lessonIndex(lesson.id) >= 10 ? Math.ceil(lesson.words.length / 4) : 0)
  const start = (index - intro) * 4
  const last = index === count - 1
  return (
    <div className="study">
      <div className="study-top">
        <Link to="/" aria-label="Close lesson">
          <X />
        </Link>
        <Progress value={(100 * (index + 1)) / count} className="h-3" />
        <b>
          {index + 1} / {count}
        </b>
      </div>
      <small>
        Lesson {lessonIndex(lesson.id) + 1} · {lesson.title}
      </small>
      {index >= intro ? (
        <article className="concept">
          <h1>{lesson.title}</h1>
          {lesson.words.slice(start, start + 4).map((w) => (
            <Example
              key={w.hangul}
              hangul={w.hangul}
              caption={(lessonIndex(lesson.id) < 15 ? w.romanization + " · " : "") + w.meaning}
            />
          ))}
        </article>
      ) : concept ? (
        <article className="concept">
          <h1>{concept.title}</h1>
          <p>{concept.body}</p>
          {concept.examples?.map((example) => (
            <Example
              key={example.hangul}
              {...example}
              caption={lesson.id === "real-words" ? example.caption.split(" · ").at(-1)! : example.caption}
            />
          ))}
          {concept.table?.map((row) => (
            <div key={row.label} className="batchim">
              <b lang="ko">{row.label}</b>
              {row.value}
            </div>
          ))}
        </article>
      ) : (
        <Letter letter={jamoById(lesson.newJamo[index - Number(!!lesson.concept)])} lesson={lesson} />
      )}
      <div className="study-actions">
        {index > 0 && (
          <Button variant="secondary" aria-label="Previous card" onClick={() => setIndex(index - 1)}>
            <ArrowLeft />
          </Button>
        )}
        <Button onClick={() => (last ? setPhase("drill") : setIndex(index + 1))}>
          {last ? "Start practice" : "Next"} <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
