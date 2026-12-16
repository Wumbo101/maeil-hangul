import { useId } from "react"
export function Flame({ className = "", lit = true }: { className?: string; lit?: boolean }) {
  const id = useId()
  return (
    <svg aria-hidden viewBox="0 0 56 64" className={className + (lit ? " flame-flicker" : "")}>
      <defs>
        <linearGradient id={id} x2=".2" y2="1">
          <stop stopColor="#ffae21" />
          <stop offset=".6" stopColor="#ff7120" />
          <stop offset="1" stopColor="#ff481d" />
        </linearGradient>
      </defs>
      <path
        fill={"url(#" + id + ")"}
        d="M29 1c-2-1-4 0-4 3 0 11-5 16-10 22-2-4-3-7-3-10 0-2-2-3-4 0C-5 35 2 62 28 63c26 1 34-28 17-43-1-1-3 0-3 2 0 4-1 5-2 7C42 17 36 6 29 1Z"
      />
      <path
        fill="#ffdb41"
        d="M27 58c-14-1-17-13-10-22 1-1 2-1 2 1l2 5q8-7 7-16c0-2 2-3 3-1 13 14 14 33-4 33Z"
      />
      <path fill="#fff59f" d="M28 57q-9-1-5-8l7-10q11 17-2 18" />
    </svg>
  )
}
export function Bolt() {
  return (
    <svg aria-hidden viewBox="0 0 40 46">
      <path fill="#ff9700" d="M23 1c3-2 7 1 6 5l-4 12h10q6 0 2 6L16 45q-6 2-5-4l4-13H4q-5-1-2-6Z" />
      <path fill="#ffcb1b" d="M23 1q5-2 4 3l-6 14h13q4 1 1 4L11 43l4-18H3q-4 0-1-4Z" />
      <path fill="#fff18b" d="M7 21 23 5l-8 13Z" />
    </svg>
  )
}
