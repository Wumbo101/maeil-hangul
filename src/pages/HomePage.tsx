import { Tiger } from "@/components/Tiger"
import { RewardLink } from "./Shop"
import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Check, ChevronRight, Clock3, Snowflake, Sparkles } from "lucide-react"
import { AudioButton } from "@/components/AudioButton"
import { Bolt, Flame } from "@/components/Flame"
import { jamoById } from "@/data/jamo"
import { LESSONS, nextLesson } from "@/data/lessons"
import { addDays, daysBetween, parseLocalDate } from "@/lib/dates"
import { useProgress } from "@/lib/progress"
import { DAILY_GOAL_XP, dailyQuests, goalMetOn, QUEST_BONUS } from "@/lib/streak"
import { PathList } from "./PathPage"

function Hero() {
  const { state } = useProgress()
  const lesson = nextLesson(state.completedLessonIds)
  const chars = lesson?.newJamo.map((id) => jamoById(id).char).join(" ")
  return (
    <section className="hero">
      <Tiger worn={state.locker?.worn} />
      <Link className="dress" to="/shop" aria-label="Dress your tiger" />
      <div className="hero-copy">
        <span className="chapter">
          <BookOpen size={16} />
          {lesson
            ? "Lesson " + (1 + LESSONS.indexOf(lesson)) + " of " + LESSONS.length
            : "All lessons complete"}
        </span>
        <h1>{lesson?.title ?? "Daily practice"}</h1>
        <p lang="ko" className={lesson && lesson.newJamo.length > 5 ? "wide-letters" : ""}>
          {chars ||
            lesson?.words
              .filter((w) => w.hangul.length <= 2)
              .slice(0, 2)
              .map((w) => w.hangul)
              .join("  ") ||
            "잘했어요!"}
        </p>
        <div className="launch">
          <Link to={lesson ? "/lesson/" + lesson.id : "/review"}>
            {lesson ? "Start lesson" : "Practice"} <ArrowRight size={21} strokeWidth={3} />
          </Link>
          <span>
            <Clock3 size={16} />
            {lesson?.minutes ?? 2} min
          </span>
        </div>
      </div>
    </section>
  )
}
export function Week() {
  const {
    state: { streak },
    today,
  } = useProgress()
  const start = addDays(today, -((parseLocalDate(today).getDay() + 6) % 7))
  return (
    <div className="week">
      {["M", "T", "W", "T", "F", "S", "S"].map((label, i) => {
        const date = addDays(start, i)
        const frozen = streak.frozenDates.includes(date)
        const met = streak.goalDates.includes(date)
        return (
          <span
            key={date}
            className={(date === today ? "today " : "") + (met ? "met" : frozen ? "frozen" : "")}
            aria-current={date === today ? "date" : undefined}
            aria-label={date + (met ? " goal reached" : frozen ? " frozen" : "")}
          >
            {label}
            <i>
              {met ? (
                <Check strokeWidth={3.5} size={18} />
              ) : frozen ? (
                <Snowflake size={18} />
              ) : date === today ? (
                <Flame lit={false} />
              ) : null}
            </i>
          </span>
        )
      })}
    </div>
  )
}
export function Streak() {
  const {
    state: { streak },
    today,
  } = useProgress()
  const met = goalMetOn(streak, today)
  return (
    <Link className="panel streak" to="/streak" aria-label={streak.current + " day streak. View progress"}>
      <div className="streak-intro">
        <Flame lit={met} />
        <div>
          <h2>
            <strong>{streak.current}</strong> day streak
          </h2>
          <p>
            {met
              ? "Goal reached! See you tomorrow."
              : "1 lesson or " +
                (DAILY_GOAL_XP - (streak.xpByDate[today] ?? 0)) +
                " XP to " +
                (streak.current ? "keep it going" : "start")}
          </p>
        </div>
        <ChevronRight />
      </div>
      <Week />
      <div className="ice">
        <Snowflake size={20} />
        {streak.freezes} streak freeze{streak.freezes === 1 ? "" : "s"} available
      </div>
    </Link>
  )
}
function Target() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <circle cx="20" cy="24" r="18" fill="#df365b" />
      <circle cx="20" cy="22" r="18" fill="#ff6276" />
      <circle cx="20" cy="22" r="13" fill="white" />
      <circle cx="20" cy="22" r="9" fill="#ff526e" />
      <circle cx="20" cy="22" r="4" fill="white" />
      <path d="M20 22L36 6" stroke="#464073" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M29 13V7l8-7v6h6l-8 7Z" fill="#38b4ea" />
      <path d="M29 13l8-7h6l-8 7Z" fill="#367ad6" />
    </svg>
  )
}
function Book() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <g transform="rotate(-10 22 22)">
        <rect x="6" y="4" rx="5" width="32" height="36" fill="#5333bf" />
        <rect x="9" y="27" rx="4" width="28" height="10" fill="#eee9ff" />
        <path d="M6 34V8q0-6 6-6h23q3 0 3 3v24H12q-5 0-6 5" fill="#9666fc" />
        <path d="M12 2v27q-5 0-6 5V8q0-6 6-6" fill="#6c40df" />
        <path d="M19 11h12m-12 5h8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 32h7v11l-3.5-3-3.5 3" fill="#ff715c" />
      </g>
    </svg>
  )
}
export function Quests() {
  const {
    state: { streak },
    today,
  } = useProgress()
  const quests = dailyQuests(streak, today)
  const complete = quests.every((q) => q.value >= q.max)
  return (
    <section className="panel quests">
      <div className="heading">
        <h2>Daily quests</h2>
        <span className={complete ? "earned" : ""} title="Finish all three quests to earn bonus XP">
          {complete ? <Check size={16} /> : <Sparkles size={15} fill="currentColor" />}+{QUEST_BONUS} XP
        </span>
      </div>
      {quests.map(({ label, value, max }, i) => {
        const Icon = [Bolt, Target, Book][i]
        return (
          <div key={label} className={"quest quest" + i}>
            <Icon />
            <div>
              <p>
                {label}
                <span>
                  {value >= max ? <Check size={18} strokeWidth={3} /> : Math.min(value, max) + " / " + max}
                </span>
              </p>
              <div className="track">
                <i style={{ width: Math.min(value / max, 1) * 100 + "%" }} />
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
function DailyWord() {
  const { today } = useProgress()
  const words = LESSONS.filter((l) => !l.id.startsWith("reading-")).flatMap((l) => l.words)
  const word = words[daysBetween("2000-01-01", today) % words.length]
  return (
    <section className="panel word">
      <h2>
        <Sparkles size={17} fill="currentColor" /> Word of the day
      </h2>
      <div>
        <div>
          <b lang="ko">{word.hangul}</b>
          <span>{word.romanization}</span>
          <p>{word.meaning}</p>
        </div>
        <AudioButton text={word.hangul} />
      </div>
    </section>
  )
}
export function HomePage() {
  const { due } = useProgress()
  return (
    <div className="dashboard">
      <Hero />
      <Streak />
      <div className="path-area">
        {due.length > 0 && (
          <Link to="/review" className="review-nudge">
            {due.length} {due.length === 1 ? "card" : "cards"} ready to review <ArrowRight size={18} />
          </Link>
        )}
        <RewardLink />
        <PathList preview />
      </div>
      <aside>
        <Quests />
        <DailyWord />
      </aside>
    </div>
  )
}
