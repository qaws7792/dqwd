import { useState } from "react"
import { useNavigate, Link } from "react-router"
import { ChevronLeftIcon, CheckCheckIcon } from "lucide-react"
import { MOCK_NOTIFICATIONS, getRelativeTime } from "~/lib/mock-data"
import type { Notification } from "~/lib/mock-data"

const NOTIFICATION_ICONS: Record<Notification["type"], string> = {
  echo: "💬",
  reaction: "✦",
  system: "📢",
  spark: "🔥",
}

const NOTIFICATION_COLORS: Record<Notification["type"], string> = {
  echo: "bg-primary/10",
  reaction: "bg-amber-500/10",
  system: "bg-emerald-500/10",
  spark: "bg-rose-500/10",
}

function groupByDate(notifications: Notification[]) {
  const groups: Record<string, Notification[]> = {}
  for (const n of notifications) {
    const date = new Date(n.createdAt)
    const today = new Date("2026-03-31T15:00:00")
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    let key: string
    if (date.toDateString() === today.toDateString()) {
      key = "오늘"
    } else if (date.toDateString() === yesterday.toDateString()) {
      key = "어제"
    } else {
      key = `${date.getMonth() + 1}월 ${date.getDate()}일`
    }

    if (!groups[key]) groups[key] = []
    groups[key].push(n)
  }
  return groups
}

export default function Notifications() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)
  const groups = groupByDate(notifications)
  const unreadCount = notifications.filter((n) => !n.read).length

  function markAllRead() {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  function markRead(id: string) {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate(-1)} className="p-1.5">
            <ChevronLeftIcon className="size-5 text-muted-foreground" />
          </button>
          <h1 className="text-base font-medium text-foreground">알림</h1>
          {unreadCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="flex items-center gap-1 p-1.5 text-xs text-muted-foreground/50 hover:text-ring"
          >
            <CheckCheckIcon className="size-3.5" />
            모두 읽음
          </button>
        )}
      </div>

      {/* Notification list */}
      <div className="flex-1">
        {Object.entries(groups).map(([date, items]) => (
          <div key={date}>
            <div className="sticky top-14 z-5 bg-background/90 px-5 py-2 backdrop-blur-sm">
              <p className="text-xs font-medium text-muted-foreground/40">
                {date}
              </p>
            </div>
            {items.map((notif) => (
              <Link
                key={notif.id}
                to={notif.link ?? "#"}
                onClick={() => markRead(notif.id)}
                className={`flex gap-3 px-5 py-4 transition-colors ${
                  notif.read ? "opacity-50" : "border-l-2 border-l-primary"
                }`}
              >
                {/* Icon */}
                <div
                  className={`flex size-9 items-center justify-center rounded-xl ${
                    NOTIFICATION_COLORS[notif.type]
                  }`}
                >
                  <span className="text-sm">
                    {NOTIFICATION_ICONS[notif.type]}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="text-sm leading-snug text-foreground">
                    {notif.message}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground/30">
                    {notif.time}
                  </p>
                </div>

                {/* Unread indicator */}
                {!notif.read && (
                  <div className="mt-1.5 size-2 rounded-full bg-primary" />
                )}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

