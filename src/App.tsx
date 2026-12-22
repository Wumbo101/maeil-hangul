import { asset } from "@/lib/asset"
import { useEffect } from "react"
import {
  BrowserRouter,
  HashRouter,
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom"
import { House, BookOpen, Dumbbell, ChartNoAxesColumn } from "lucide-react"
import { CelebrationDialog } from "@/components/CelebrationDialog"
import { SfxRoot } from "@/components/SfxRoot"
import { Bolt, Flame } from "@/components/Flame"
import { SettingsDialog } from "@/components/SettingsDialog"
import { ProgressProvider, useProgress } from "@/lib/progress"
import { Shop } from "@/pages/Shop"
import { HomePage } from "@/pages/HomePage"
import { LessonPage } from "@/pages/LessonPage"
import { PathPage } from "@/pages/PathPage"
import { ReviewPage } from "@/pages/ReviewPage"
import { StreakPage } from "@/pages/StreakPage"

const nav = [
  ["/", House, "Home"],
  ["/learn", BookOpen, "Learn"],
  ["/review", Dumbbell, "Practice"],
  ["/streak", ChartNoAxesColumn, "Progress"],
] as const
function Header() {
  const { state, due } = useProgress()
  return (
    <header className="masthead">
      <div className="wrap topbar">
        <Link className="brand" to="/">
          <img alt="" width="48" height="46" src={asset("favicon.svg")} />
          Maeil
        </Link>
        <nav aria-label="Main">
          {nav.map(([to, Icon, label]) => (
            <NavLink key={to} to={to} end>
              <Icon strokeWidth={2.55} />
              {label}
              {to === "/review" && due.length > 0 && <sup>{due.length}</sup>}
            </NavLink>
          ))}
        </nav>
        <div className="tallies">
          <Link to="/streak" aria-label={state.streak.current + " day streak"}>
            <Flame lit={state.streak.current > 0} />
            {state.streak.current}
          </Link>
          <Link to="/streak" aria-label={state.xp + " total XP"}>
            <Bolt />
            {state.xp.toLocaleString()} XP
          </Link>
          <SettingsDialog />
        </div>
      </div>
    </header>
  )
}
function Frame() {
  const { state } = useProgress()
  const theme = state.locker?.worn.theme ?? ""
  useEffect(() => {
    document.documentElement.dataset.palette = theme
  }, [theme])
  const { pathname } = useLocation()
  const lesson = pathname.startsWith("/lesson/")
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      {!lesson && <Header />}
      <main className={lesson ? "session" : "wrap content"}>
        <Outlet key={pathname} />
      </main>
      <CelebrationDialog />
    </>
  )
}
const local = window.location.protocol === "file:"
const Router = local ? HashRouter : BrowserRouter
export default function App() {
  return (
    <ProgressProvider>
      <SfxRoot />
      <Router basename={local ? "/" : import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Routes>
          <Route element={<Frame />}>
            <Route index element={<HomePage />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/learn" element={<PathPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/streak" element={<StreakPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </ProgressProvider>
  )
}
