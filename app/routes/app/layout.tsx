import { Outlet, NavLink, useLocation } from "react-router"
import {
  SparklesIcon,
  CompassIcon,
  BookOpenIcon,
  UserCircleIcon,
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
    <div className="draft-container flex flex-col bg-background">
      {/* Page content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </div>

      {/* Tab bar */}
      <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-border bg-background/90 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-around px-2">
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
