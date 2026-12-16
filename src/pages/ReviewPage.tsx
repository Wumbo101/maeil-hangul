import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ChevronRight, Headphones, Layers, Timer, RotateCw } from "lucide-react"
import { jamoById } from "@/data/jamo"
import { LESSONS, nextLesson } from "@/data/lessons"
import { DrillSession } from "@/components/DrillSession"
import { AudioButton } from "@/components/AudioButton"
import { audioClips } from "@/data/audio-manifest"
import { buildLessonExercises, buildReviewExercises, type Exercise } from "@/lib/exercises"
import { hashSeed, mulberry32, shuffle } from "@/lib/rng"
import { useProgress } from "@/lib/progress"
import { upcomingCards, type SrsCard } from "@/lib/srs"
import { REVIEW_XP } from "@/lib/streak"
import { playSessionEnd } from "@/lib/sfx"
import { romanize } from "@/lib/hangul"

function cardText(card: SrsCard) {
  const id = card.id.split(":")[1]
  if (card.id.startsWith("jamo:")) {
    const j = jamoById(id)
    return { hangul: j.char, detail: j.romanization + " · " + audioClips[j.char].speak }
  }
  const word = LESSONS.flatMap((l) => [...l.words, ...l.builds]).find((w) => w.hangul === id)
  return {
    hangul: id,
    detail:
      (word && "romanization" in word ? word.romanization : romanize(id)) +
      (word ? " · " + word.meaning : ""),
  }
}

export function ReviewPage() {
  const { state, today, due, presentCelebration } = useProgress()
  const [round, setRound] = useState<Exercise[] | null>(null)
  const [summary, setSummary] = useState<{ correct: number; total: number; xp: number } | null>(null)
  const upcoming = upcomingCards(state.cards, today)
  const lessons = LESSONS.filter((l) => state.completedLessonIds.includes(l.id))
  if (!lessons.length) lessons.push(LESSONS[0])
  const next = nextLesson(state.completedLessonIds)
  function start(review: boolean) {
    const seed = hashSeed(today + ":" + state.xp + ":" + Date.now())
    const pool = review
      ? buildReviewExercises(due, seed, next ? LESSONS.indexOf(next) : LESSONS.length - 1)
      : shuffle(
          lessons.flatMap((l) => buildLessonExercises(l, seed)),
          mulberry32(seed),
        ).slice(0, 5)
    setRound(pool)
    setSummary(null)
    window.scrollTo(0, 0)
  }
  if (round)
    return (
      <div className="session practice-round">
        <DrillSession
          exercises={round}
          xpEach={REVIEW_XP}
          onExit={() => {
            playSessionEnd(presentCelebration(), false)
            setRound(null)
          }}
          onFinish={(result) => {
            playSessionEnd(presentCelebration(), true)
            setSummary(result)
            setRound(null)
            window.scrollTo(0, 0)
          }}
        />
      </div>
    )
  return (
    <div className="narrow practice">
      <h1>Practice</h1>
      {summary && (
        <div className="review-nudge" role="status">
          {summary.correct} of {summary.total} right on the first try · +{summary.xp} XP{" "}
          <Link to="/">Home →</Link>
        </div>
      )}
      <section className="panel">
        <h2>
          <Timer />
          Quick round
        </h2>
        <p>
          Five questions from{" "}
          {state.completedLessonIds.length ? "your completed lessons" : "the first lesson"}. Earn 5 XP for
          each answer you get right on the first try.
        </p>
        <button className="action" onClick={() => start(false)}>
          Start quick round <ArrowRight size={19} />
        </button>
      </section>
      <section className="panel">
        <h2>
          <RotateCw />
          Review {due.length > 0 ? "· " + due.length + " due" : ""}
        </h2>
        <p>
          {due.length
            ? "Retry missed items. Each success moves the next review out to 1, 3 or 7 days."
            : "You’re caught up. Missed letters and words will appear here."}
        </p>
        {due.length > 0 && (
          <>
            <button className="action" onClick={() => start(true)}>
              Start review <ArrowRight size={19} />
            </button>
            {due.map((card) => {
              const { hangul, detail } = cardText(card)
              return (
                <div className="sample" key={card.id}>
                  <span>
                    <b lang="ko">{hangul}</b>
                    {detail}
                  </span>
                  <AudioButton text={hangul} />
                </div>
              )
            })}
          </>
        )}
        {upcoming.length > 0 && (
          <details>
            <summary>Upcoming reviews ({upcoming.length})</summary>
            {upcoming.map((card) => (
              <div className="batchim" key={card.id}>
                <b lang="ko">{cardText(card).hangul}</b>
                {card.due}
              </div>
            ))}
          </details>
        )}
      </section>
      <section className="panel">
        <h2>
          <Headphones />
          Sound library
        </h2>
        <p>Tap to hear an example. Consonants pair with ㅏ. English sounds are approximate.</p>
        {LESSONS.map((l) => (
          <details key={l.id}>
            <summary>
              <Layers size={17} />
              {l.title}
              <ChevronRight size={17} />
            </summary>
            {l.newJamo.map((id) => {
              const j = jamoById(id)
              return (
                <div className="sample" key={id}>
                  <span>
                    <b lang="ko">{j.char}</b>
                    {j.romanization} · Hear {audioClips[j.char].speak}
                  </span>
                  <AudioButton text={j.char} />
                </div>
              )
            })}
            {l.words.map((w) => (
              <div className="sample" key={w.hangul}>
                <span>
                  <b lang="ko">{w.hangul}</b>
                  {w.romanization} · {w.meaning}
                </span>
                <AudioButton text={w.hangul} />
              </div>
            ))}
          </details>
        ))}
      </section>
      {next && (
        <Link to={"/lesson/" + next.id} className="subaction">
          Learn · {next.title} →
        </Link>
      )}
    </div>
  )
}
