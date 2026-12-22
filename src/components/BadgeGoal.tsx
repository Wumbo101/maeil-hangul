import { badges } from "@/lib/rewards"
export function BadgeGoal({ xp, compact = false }: { xp: number; compact?: boolean }) {
  const at = badges.findIndex(([n]) => xp < n)
  const [goal, title, icon] = badges[at < 0 ? badges.length - 1 : at]
  const start = at > 0 ? badges[at - 1][0] : 0
  const remaining = Math.max(0, goal - xp)
  const desc = remaining ? remaining.toLocaleString() + " XP to " + title : "All badges earned"
  return (
    <div
      className={"goal-badge" + (compact ? " compact" : "")}
      title={desc}
      aria-label={xp.toLocaleString() + " XP · " + desc}
    >
      <span className="goal-icon">{icon}</span>
      <div>
        <div className="goal-label">
          <b>{compact ? xp.toLocaleString() + " XP" : title}</b>
          {!compact && <small>{remaining ? remaining.toLocaleString() + " XP left" : "Complete"}</small>}
        </div>
        <div
          className="xp-meter"
          role="progressbar"
          aria-label={title}
          aria-valuemin={start}
          aria-valuemax={goal}
          aria-valuenow={Math.min(xp, goal)}
        >
          <i style={{ width: Math.min(100, (100 * (xp - start)) / (goal - start)) + "%" }} />
        </div>
        {compact && <small>{title}</small>}
      </div>
    </div>
  )
}
