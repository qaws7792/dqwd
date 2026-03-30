import { NavLink, Outlet, useNavigate } from "react-router"
import {
  LayoutDashboardIcon,
  SparklesIcon,
  FlagIcon,
  ChevronLeftIcon,
} from "lucide-react"

const NAV_ITEMS = [
  { to: "/admin", icon: LayoutDashboardIcon, label: "대시보드", end: true },
  { to: "/admin/sparks", icon: SparklesIcon, label: "Spark 관리" },
  { to: "/admin/reports", icon: FlagIcon, label: "신고 관리" },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh bg-background">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-56 flex-col border-r border-border bg-background">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-border px-5">
          <button
            type="button"
            onClick={() => navigate("/app/today")}
            className="p-1 text-muted-foreground/40 hover:text-muted-foreground"
          >
            <ChevronLeftIcon className="size-4" />
          </button>
          <span className="font-heading text-lg font-bold tracking-tight text-foreground">
            DRAFT
          </span>
          <span className="rounded bg-red-500/10 px-1.5 py-0.5 text-[10px] font-medium text-red-400">
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-primary/10 font-medium text-ring"
                        : "text-muted-foreground/60 hover:bg-muted hover:text-foreground"
                    }`
                  }
                >
                  <item.icon className="size-4" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-full bg-red-500/20 text-xs font-bold text-red-400">
              A
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">관리자</p>
              <p className="text-[10px] text-muted-foreground/40">
                admin@draft.app
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1">
        <Outlet />
      </main>
    </div>
  )
}

