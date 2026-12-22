import { useState } from "react"
import { ChevronLeft, ChevronRight, Snowflake, Trophy, Medal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MonthCalendar } from "@/components/MonthCalendar"
import { addDays, parseLocalDate } from "@/lib/dates"
import { useProgress } from "@/lib/progress"
import { DAILY_GOAL_XP, FREEZE_CAP, MILESTONES, goalMetOn } from "@/lib/streak"
import { RewardLink } from "./Shop"
import { Streak, Quests } from "./HomePage"
export function StreakPage() {
  const { state, today } = useProgress()
  const { streak } = state
  const now = parseLocalDate(today)
  const [offset, setOffset] = useState(0)
  const cursor = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const next = MILESTONES.find((d) => d > streak.current)
  return (
    <div className="stats">
      <div>
        <Streak />
        <RewardLink />
        <div className="panel numbers">
          <span>
            <b>
              {streak.longest} {streak.longest === 1 ? "day" : "days"}
            </b>
            Best streak
          </span>
          <span>
            <b>{streak.goalDates.length}</b>Daily goals met
          </span>
          <span>
            <b>{state.completedLessonIds.length}</b>Lessons completed
          </span>
          <span>
            <b>{state.xp.toLocaleString()}</b>Total XP
          </span>
        </div>
        <section className="panel">
          <h2>
            <Trophy />
            Streak milestones
          </h2>
          <p>
            {goalMetOn(streak, today)
              ? "Today’s streak is safe."
              : "Finish a lesson or earn " + DAILY_GOAL_XP + " XP today."}{" "}
            {next
              ? "Next milestone in " +
                (next - streak.current) +
                (next - streak.current === 1 ? " day." : " days.")
              : "You reached every milestone!"}
          </p>
          {MILESTONES.map((d) => (
            <div className={"medal " + (streak.longest >= d ? "done" : "")} key={d}>
              <Medal />
              <strong>{d} days</strong>
              <div className="track">
                <i style={{ width: Math.min(100, (100 * streak.longest) / d) + "%" }} />
              </div>
              <span>{streak.longest >= d ? "Earned" : streak.longest + " / " + d}</span>
            </div>
          ))}
        </section>
      </div>
      <div>
        <section className="panel calendar">
          <div className="month-buttons">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Previous month"
              onClick={() => setOffset(offset - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Next month"
              disabled={!offset}
              onClick={() => setOffset(offset + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
          <MonthCalendar
            year={cursor.getFullYear()}
            month={cursor.getMonth()}
            streak={streak}
            today={today}
          />
        </section>
        <Quests />
        <section className="panel">
          <h2>
            <Snowflake />
            Streak freezes
          </h2>
          {streak.frozenDates.includes(addDays(today, -1)) && <p>A freeze covered yesterday.</p>}
          <p>
            Each freeze protects one missed day. They apply automatically if you have enough to cover the
            whole gap. Earn one every 7 streak days and hold up to {FREEZE_CAP}.
          </p>
        </section>
      </div>
    </div>
  )
}
