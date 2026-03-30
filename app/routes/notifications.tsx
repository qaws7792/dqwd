import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router"
import {
  ChevronLeftIcon,
  CheckCheckIcon,
  BellIcon,
  MoonIcon,
  Settings2Icon,
} from "lucide-react"
import { MOCK_NOTIFICATIONS, getRelativeTime } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"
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
  const { settings } = useAppState()
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)
  const [showPushPrompt, setShowPushPrompt] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [pushGranted, setPushGranted] = useState(false)

  // NOTIF-007: 수면 모드 활성 여부
  const isSleepActive =
    settings.sleepMode &&
    (() => {
      const now = new Date("2026-03-31T23:30:00") // Mock: 밤 11:30
      const hour = now.getHours()
      const sleepStartHour = parseInt(settings.sleepStart.split(":")[0])
      const sleepEndHour = parseInt(settings.sleepEnd.split(":")[0])
      return hour >= sleepStartHour || hour < sleepEndHour
    })()

  // NOTIF-002: 첫 방문 시 푸시 알림 권한 요청 (mock)
  useEffect(() => {
    const hasAsked = localStorage.getItem("push-permission-asked")
    if (!hasAsked) {
      setTimeout(() => setShowPushPrompt(true), 1000)
    }
  }, [])

  // Filter by settings — NOTIF-006: 유형별 토글
  const filteredNotifications = notifications.filter((n) => {
    if (n.type === "echo" && !settings.echoNotif) return false
    if (n.type === "reaction" && !settings.reactionNotif) return false
    if (n.type === "spark" && !settings.sparkNotif) return false
    return true
  })

  // REACT-004: 반응 알림 묶기 (같은 게시글의 반응을 하나로)
  const grouped = groupNotifications(filteredNotifications)
  const groups = groupByDate(grouped)
  const unreadCount = grouped.filter((n) => !n.read).length

  function groupNotifications(notifs: Notification[]): Notification[] {
    const reactionMap = new Map<string, Notification>()
    const result: Notification[] = []

    for (const n of notifs) {
      if (n.type === "reaction" && n.link) {
        const existing = reactionMap.get(n.link)
        if (existing) {
          existing.message = `여러 사람이 당신의 글에 반응했어요`
          if (!existing.read && n.read) existing.read = false
        } else {
          reactionMap.set(n.link, { ...n })
          result.push(reactionMap.get(n.link)!)
        }
      } else {
        result.push(n)
      }
    }
    return result
  }

  function markAllRead() {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  function markRead(id: string) {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  function handlePushPermission(grant: boolean) {
    setPushGranted(grant)
    localStorage.setItem("push-permission-asked", "true")
    setShowPushPrompt(false)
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
        <div className="flex items-center gap-2">
          {/* NOTIF-006: 알림 설정 버튼 */}
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="p-1.5 text-muted-foreground/40 hover:text-muted-foreground"
          >
            <Settings2Icon className="size-4" />
          </button>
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
      </div>

      {/* NOTIF-007: 수면 모드 활성 배너 */}
      {isSleepActive && (
        <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-5 py-3">
          <MoonIcon className="size-4 text-ring/60" />
          <p className="text-xs text-muted-foreground/60">
            수면 모드 활성 중 · {settings.sleepStart}~{settings.sleepEnd}
          </p>
        </div>
      )}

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

        {/* NOTIF-005: Trending 알림 — 계속 최하단에 노출 */}
        <div className="border-t border-border px-5 py-4">
          <div className="flex items-center gap-3 rounded-xl bg-amber-500/5 p-3">
            <span className="text-lg">🔥</span>
            <div className="flex-1">
              <p className="text-sm text-foreground">
                당신의 글이 Trending Chain에 올랐어요!
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/40">
                3시간 전
              </p>
            </div>
          </div>
        </div>

        {/* NOTIF-003: 미작성 리마인더 */}
        <div className="border-t border-border px-5 py-4">
          <div className="flex items-center gap-3 rounded-xl bg-ring/5 p-3">
            <span className="text-lg">✏️</span>
            <div className="flex-1">
              <p className="text-sm text-foreground">
                오늘의 Spark가 기다리고 있어요
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/40">
                매일 오후 8시 리마인더
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* NOTIF-002: 푸시 알림 권한 요청 모달 */}
      {showPushPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-ring/10">
              <BellIcon className="size-6 text-ring" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">
              알림을 받을까요?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground/60">
              Spark 알림, Echo, 반응 소식을 놓치지 않으려면 알림을 켜주세요
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => handlePushPermission(false)}
                className="flex-1 rounded-xl border border-border px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted"
              >
                나중에
              </button>
              <button
                type="button"
                onClick={() => handlePushPermission(true)}
                className="flex-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white"
              >
                알림 켜기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIF-006: 알림 유형별 설정 시트 */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSettings(false)}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card p-6 pb-10 md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <div className="flex justify-center">
              <div className="h-1 w-8 rounded-full bg-secondary" />
            </div>
            <h3 className="mt-4 text-center text-base font-semibold text-foreground">
              알림 설정
            </h3>
            <div className="mt-6 space-y-4">
              {(
                [
                  {
                    key: "sparkNotif",
                    label: "Spark 알림",
                    desc: "매일 오전 9시",
                  },
                  {
                    key: "echoNotif",
                    label: "Echo 알림",
                    desc: "내 글에 Echo가 달릴 때",
                  },
                  {
                    key: "reactionNotif",
                    label: "반응 알림",
                    desc: "내 글에 반응이 달릴 때",
                  },
                ] as const
              ).map(({ key, label, desc }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setState({
                      settings: { ...settings, [key]: !settings[key] },
                    })
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground/40">{desc}</p>
                  </div>
                  <div
                    className={`flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
                      settings[key] ? "bg-primary" : "bg-secondary"
                    }`}
                  >
                    <div
                      className={`size-5 rounded-full bg-white shadow transition-transform ${
                        settings[key] ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setState({
                    settings: { ...settings, sleepMode: !settings.sleepMode },
                  })
                }}
                className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-muted/50"
              >
                <div className="flex-1">
                  <p className="text-sm text-foreground">수면 모드</p>
                  <p className="text-xs text-muted-foreground/40">
                    {settings.sleepStart}~{settings.sleepEnd} 알림 차단
                  </p>
                </div>
                <div
                  className={`flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
                    settings.sleepMode ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <div
                    className={`size-5 rounded-full bg-white shadow transition-transform ${
                      settings.sleepMode ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
