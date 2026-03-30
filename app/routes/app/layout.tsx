import { Outlet, NavLink, useLocation, Link } from "react-router"
import {
  SparklesIcon,
  CompassIcon,
  BookOpenIcon,
  UserCircleIcon,
  PenLineIcon,
} from "lucide-react"

const TABS = [
  { to: "/app/today", icon: SparklesIcon, label: "Today" },
  { to: "/app/discover", icon: CompassIcon, label: "Discover" },
  { to: "/app/archive", icon: BookOpenIcon, label: "Archive" },
  { to: "/app/me", icon: UserCircleIcon, label: "Me" },
] as const

export default function AppLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-svh bg-background">
      {/* ── Desktop Sidebar (Threads/Instagram style) ── */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-18 flex-col border-r border-border bg-background md:flex xl:w-55">
        {/* Logo */}
        <div className="flex h-15 items-center justify-center xl:justify-start xl:px-5">
          <Link to="/app/today" className="flex items-center">
            <span className="font-heading text-lg font-bold tracking-[0.12em] text-foreground max-xl:hidden">
              DRAFT
            </span>
            <span className="font-heading text-xl font-bold text-ring xl:hidden">
              ✦
            </span>
          </Link>
        </div>

        {/* Nav items */}
        <nav className="flex flex-1 flex-col gap-0.5 px-2 pt-2 xl:px-3">
          {TABS.map(({ to, icon: Icon, label }) => {
            const isActive =
              location.pathname === to ||
              (to === "/app/today" && location.pathname === "/app")
            return (
              <NavLink
                key={to}
                to={to}
                className={`group flex items-center justify-center gap-4 rounded-xl p-3 transition-all hover:bg-muted/60 xl:justify-start ${
                  isActive ? "bg-muted" : ""
                }`}
              >
                <Icon
                  className={`size-6.5 shrink-0 transition-all group-hover:scale-105 ${
                    isActive
                      ? "stroke-[2.5] text-foreground"
                      : "text-muted-foreground"
                  }`}
                />
                <span
                  className={`text-[15px] leading-none max-xl:hidden ${
                    isActive
                      ? "font-bold text-foreground"
                      : "text-foreground/80"
                  }`}
                >
                  {label}
                </span>
              </NavLink>
            )
          })}
        </nav>

        {/* Write button */}
        <div className="px-2 pb-5 xl:px-3">
          <Link
            to="/editor"
            className="group flex items-center justify-center gap-4 rounded-xl border border-border p-3 transition-all hover:bg-muted/60 xl:justify-start"
          >
            <PenLineIcon className="size-6.5 shrink-0 text-muted-foreground transition-all group-hover:scale-105" />
            <span className="text-[15px] text-foreground/80 max-xl:hidden">
              Write
            </span>
          </Link>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 md:ml-18 xl:ml-55">
        <div className="mx-auto min-h-svh w-full max-w-160 md:border-x md:border-border">
          <div className="pb-20 md:pb-0">
            <Outlet />
          </div>
        </div>
      </div>

      {/* ── Mobile Bottom Tab Bar ── */}
      <nav className="fixed right-0 bottom-0 left-0 z-40 border-t border-border bg-background/90 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex h-16 max-w-160 items-center justify-around px-2">
          {TABS.map(({ to, icon: Icon, label }) => {
            const isActive =
              location.pathname === to ||
              (to === "/app/today" && location.pathname === "/app")
            return (
              <NavLink
                key={to}
                to={to}
                className="flex flex-col items-center gap-1 px-3 py-1"
              >
                <div className="relative">
                  <Icon
                    className={`size-5 transition-colors ${
                      isActive ? "text-ring" : "text-muted-foreground"
                    }`}
                  />
                  {/* Badge dot for Today */}
                  {to === "/app/today" && !isActive && (
                    <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-amber-500" />
                  )}
                </div>
                <span
                  className={`text-[10px] font-medium tracking-wide ${
                    isActive ? "text-ring" : "text-muted-foreground/60"
                  }`}
                >
                  {label}
                </span>
              </NavLink>
            )
          })}
        </div>
        {/* Safe area inset */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </nav>
    </div>
  )
}
