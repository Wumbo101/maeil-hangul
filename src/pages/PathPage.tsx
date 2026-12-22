import { Link } from "react-router-dom"
import { Check, LockKeyhole, Play, ChevronRight, Clock3 } from "lucide-react"
import { LESSONS, nextLesson, isLessonUnlocked } from "@/data/lessons"
import { useProgress } from "@/lib/progress"

export function PathList({ preview = false }: { preview?: boolean }) {
  const {
    state: { completedLessonIds: done },
  } = useProgress()
  const next = nextLesson(done)
  const start = preview ? Math.min(next ? LESSONS.indexOf(next) : LESSONS.length, LESSONS.length - 4) : 0
  const lessons = preview ? LESSONS.slice(start, start + 4) : LESSONS
  return (
    <section className="path">
      <div className="heading">
        {preview ? (
          <>
            <h2>Learning path</h2>
            <Link className="more" to="/learn">
              View all <ChevronRight />
            </Link>
          </>
        ) : (
          <>
            <h1>Learning path</h1>
            <span>
              {done.length} of {LESSONS.length} complete
            </span>
          </>
        )}
      </div>
      {!preview && (
        <div className="track">
          <i style={{ width: (done.length / LESSONS.length) * 100 + "%" }} />
        </div>
      )}
      <ol>
        {lessons.map((lesson, i) => {
          const current = lesson === next
          const open = isLessonUnlocked(done, lesson.id)
          const inner = (
            <>
              <span className={"glyph tone" + ((start + i) % 5)} lang="ko">
                {lesson.hero}
              </span>
              <span className="row-copy">
                <small>Lesson {start + i + 1}</small>
                <b>{lesson.title}</b>
              </span>
              <span className="time">
                <Clock3 />
                {lesson.minutes} min
              </span>
              <span className="row-icon">
                {current ? <Play fill="currentColor" /> : open ? <Check /> : <LockKeyhole />}
              </span>
            </>
          )
          return (
            <li key={lesson.id}>
              {!preview && i % 10 === 0 && (
                <h2 className="my-4 text-lg font-extrabold">
                  {i / 10 + 1} · {lesson.section}
                </h2>
              )}
              {open ? (
                <Link
                  className={"path-row " + (current ? "current" : "done")}
                  to={"/lesson/" + lesson.id}
                  aria-label={(current ? "Start " : "Replay ") + lesson.title}
                >
                  {inner}
                </Link>
              ) : (
                <div
                  className="path-row locked"
                  aria-label="Locked"
                  title="Complete the previous lesson to unlock"
                >
                  {inner}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
export function PathPage() {
  return (
    <div className="narrow">
      <PathList />
    </div>
  )
}
