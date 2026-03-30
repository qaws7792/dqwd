import { Link } from "react-router"
import {
  SettingsIcon,
  BookOpenIcon,
  BellIcon,
  CrownIcon,
  ChevronRightIcon,
  LogOutIcon,
} from "lucide-react"
import { useAppState, resetState } from "~/lib/store"
import { useNavigate } from "react-router"

const MENU_ITEMS = [
  { to: "/app/archive", icon: BookOpenIcon, label: "Archive" },
  { to: "/notifications", icon: BellIcon, label: "알림 센터", badge: 3 },
  { to: "/pro", icon: CrownIcon, label: "DRAFT Pro", pro: true },
  { to: "/settings", icon: SettingsIcon, label: "설정" },
] as const

export default function Me() {
  const { user } = useAppState()
  const navigate = useNavigate()

  const nickname = user?.nickname ?? "파란 아보카도"
  const avatarColor = user?.avatarColor ?? "#7C6FFF"
  const initial = nickname[0] ?? "D"

  function handleLogout() {
    resetState()
    navigate("/", { replace: true })
  }

  return (
    <div className="flex flex-col px-5">
      {/* Header */}
      <div className="flex h-14 items-center justify-between pt-2">
        <h1 className="font-heading text-lg font-bold text-foreground">Me</h1>
        <Link to="/settings" className="p-2 text-muted-foreground">
          <SettingsIcon className="size-5" />
        </Link>
      </div>

      {/* Profile */}
      <div className="mt-4 flex flex-col items-center">
        <div
          className="flex size-16 items-center justify-center rounded-full text-xl font-bold text-white"
          style={{ backgroundColor: avatarColor }}
        >
          {initial}
        </div>
        <h2 className="mt-3 text-lg font-semibold text-foreground">
          {nickname}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground/50">
          2026년 3월부터 · 32일째
        </p>
      </div>

      {/* Activity summary */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">12</p>
          <p className="mt-1 text-xs text-muted-foreground/50">개의 글</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">5</p>
          <p className="mt-1 text-xs text-muted-foreground/50">개의 Echo</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">3,847</p>
          <p className="mt-1 text-xs text-muted-foreground/50">총 글자 수</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <div className="flex items-center justify-center gap-1">
            <span className="text-2xl font-bold text-foreground">7</span>
            <span className="text-sm text-ring">✦</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground/50">일 연속</p>
        </div>
      </div>

      {/* Menu */}
      <div className="mt-8 flex flex-col">
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-3 border-b border-border py-4 transition-colors hover:bg-muted"
          >
            <item.icon className="size-4.5 text-muted-foreground/50" />
            <span className="flex-1 text-sm text-foreground">{item.label}</span>
            {"pro" in item && item.pro && (
              <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-ring">
                Pro
              </span>
            )}
            {"badge" in item && item.badge && (
              <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {item.badge}
              </span>
            )}
            <ChevronRightIcon className="size-4 text-muted-foreground/20" />
          </Link>
        ))}
      </div>

      {/* Logout */}
      <button
        type="button"
        onClick={handleLogout}
        className="mt-8 flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground/40 transition-colors hover:text-muted-foreground"
      >
        <LogOutIcon className="size-4" />
        로그아웃
      </button>
    </div>
  )
}
