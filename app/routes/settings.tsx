import { useState } from "react"
import { useNavigate } from "react-router"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  BellIcon,
  MoonIcon,
  ClockIcon,
  UserIcon,
  TrashIcon,
  LogOutIcon,
  SunIcon,
  MonitorIcon,
} from "lucide-react"
import { useAppState, setState, resetState } from "~/lib/store"

export default function Settings() {
  const navigate = useNavigate()
  const { user, settings } = useAppState()
  const [sleepMode, setSleepMode] = useState(settings.sleepMode)

  function handleToggle(key: string) {
    const newSettings = {
      ...settings,
      [key]: !settings[key as keyof typeof settings],
    }
    setState({ settings: newSettings })
  }

  function handleNudgeDelay(value: 15 | 30 | 60 | 120) {
    setState({ settings: { ...settings, nudgeDelay: value } })
  }

  function handleTheme(value: "light" | "dark" | "system") {
    setState({ settings: { ...settings, theme: value } })
  }

  function handleLogout() {
    resetState()
    navigate("/", { replace: true })
  }

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-xl">
        <button type="button" onClick={() => navigate(-1)} className="p-1.5">
          <ChevronLeftIcon className="size-5 text-muted-foreground" />
        </button>
        <h1 className="text-base font-medium text-foreground">설정</h1>
      </div>

      <div className="flex-1 pb-10">
        {/* Profile section */}
        <div className="px-5 py-5">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            프로필
          </p>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-muted/50 p-4">
            <div
              className="flex size-12 items-center justify-center rounded-full text-lg font-bold text-white"
              style={{ backgroundColor: user?.avatarColor ?? "#5B4CF6" }}
            >
              {user?.nickname?.[0] ?? "?"}
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">
                {user?.nickname ?? "파란 아보카도"}
              </p>
              <p className="text-xs text-muted-foreground/50">
                {user?.email ?? "user@draft.app"}
              </p>
            </div>
            <ChevronRightIcon className="size-4 text-muted-foreground/20" />
          </div>
        </div>

        {/* Theme settings */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            화면 테마
          </p>
          <div className="rounded-2xl border border-border bg-muted/50 p-4">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { value: "light", label: "라이트", Icon: SunIcon },
                  { value: "dark", label: "다크", Icon: MoonIcon },
                  { value: "system", label: "기기 설정", Icon: MonitorIcon },
                ] as const
              ).map(({ value, label, Icon }) => {
                const active = (settings.theme ?? "system") === value
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleTheme(value)}
                    className={`flex flex-col items-center gap-2 rounded-xl border py-3.5 text-xs font-medium transition-all ${
                      active
                        ? "border-primary bg-primary/10 text-draft-violet-light"
                        : "border-border bg-transparent text-muted-foreground/50 hover:bg-muted"
                    }`}
                  >
                    <Icon className="size-4.5" />
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Notification settings */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            알림
          </p>
          <div className="divide-y divide-border rounded-2xl border border-border bg-muted/50">
            <ToggleRow
              icon={<BellIcon className="size-4" />}
              label="오늘의 Spark 알림"
              sublabel="매일 오전 9시"
              checked={settings.sparkNotif}
              onChange={() => handleToggle("sparkNotif")}
            />
            <ToggleRow
              icon={<BellIcon className="size-4" />}
              label="Echo 알림"
              sublabel="내 글에 Echo가 달릴 때"
              checked={settings.echoNotif}
              onChange={() => handleToggle("echoNotif")}
            />
            <ToggleRow
              icon={<BellIcon className="size-4" />}
              label="반응 알림"
              sublabel="내 글에 반응이 달릴 때"
              checked={settings.reactionNotif}
              onChange={() => handleToggle("reactionNotif")}
            />
          </div>
        </div>

        {/* Writing settings */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            글쓰기
          </p>
          <div className="divide-y divide-border rounded-2xl border border-border bg-muted/50">
            {/* Nudge delay */}
            <div className="px-4 py-4">
              <div className="flex items-center gap-3">
                <ClockIcon className="size-4 text-muted-foreground/50" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">Nudge 대기 시간</p>
                  <p className="text-xs text-muted-foreground/40">
                    입력 멈춤 후 Nudge 시작까지
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2 pl-7">
                {([15, 30, 60, 120] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => handleNudgeDelay(v as 15 | 30 | 60 | 120)}
                    className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                      settings.nudgeDelay === v
                        ? "bg-primary text-white"
                        : "bg-muted text-muted-foreground/50 hover:bg-input"
                    }`}
                  >
                    {v < 60 ? `${v}초` : `${v / 60}분`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sleep mode */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            수면 모드
          </p>
          <div className="divide-y divide-border rounded-2xl border border-border bg-muted/50">
            <ToggleRow
              icon={<MoonIcon className="size-4" />}
              label="수면 모드"
              sublabel="밤 11시~아침 7시 알림 차단"
              checked={sleepMode}
              onChange={() => {
                setSleepMode(!sleepMode)
                setState({ settings: { ...settings, sleepMode: !sleepMode } })
              }}
            />
          </div>
        </div>

        {/* Danger zone */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-red-400/60 uppercase">
            위험 영역
          </p>
          <div className="divide-y divide-red-500/5 rounded-2xl border border-red-500/10 bg-red-500/2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <LogOutIcon className="size-4 text-red-400/60" />
              <span className="text-sm text-red-400/80">로그아웃</span>
            </button>
            <button
              type="button"
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <TrashIcon className="size-4 text-red-400/60" />
              <span className="text-sm text-red-400/80">계정 삭제</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ToggleRow({
  icon,
  label,
  sublabel,
  checked,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  sublabel?: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center gap-3 px-4 py-4 text-left"
    >
      <span className="text-muted-foreground/50">{icon}</span>
      <div className="flex-1">
        <p className="text-sm text-foreground">{label}</p>
        {sublabel && (
          <p className="text-xs text-muted-foreground/40">{sublabel}</p>
        )}
      </div>
      <div
        className={`flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
          checked ? "bg-primary" : "bg-secondary"
        }`}
      >
        <div
          className={`size-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </button>
  )
}
