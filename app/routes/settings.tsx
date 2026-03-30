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
  ShieldIcon,
  PauseCircleIcon,
  FileTextIcon,
} from "lucide-react"
import { Button } from "~/components/ui/button"
import { useAppState, setState, resetState } from "~/lib/store"

export default function Settings() {
  const navigate = useNavigate()
  const { user, settings, accountDeactivated } = useAppState()
  const [sleepMode, setSleepMode] = useState(settings.sleepMode)
  const [showDeactivate, setShowDeactivate] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState("")
  const [deactivateReason, setDeactivateReason] = useState("")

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

  // SETTINGS-002: 계정 비활성화
  function handleDeactivate() {
    setState({
      accountDeactivated: true,
      deactivateRequestDate: new Date().toISOString(),
    })
    setShowDeactivate(false)
    navigate("/", { replace: true })
  }

  // SETTINGS-002: 계정 삭제
  function handleDeleteAccount() {
    if (deleteConfirmText !== "삭제합니다") return
    setState({
      deleteRequestDate: new Date().toISOString(),
    })
    setShowDelete(false)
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

        {/* SETTINGS-004: 개인정보 처리방침 / 이용약관 */}
        <div className="px-5 py-3">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            법적 고지
          </p>
          <div className="divide-y divide-border rounded-2xl border border-border bg-muted/50">
            <button
              type="button"
              onClick={() => setShowPrivacy(true)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <ShieldIcon className="size-4 text-muted-foreground/50" />
              <span className="flex-1 text-sm text-foreground">
                개인정보 처리방침
              </span>
              <ChevronRightIcon className="size-4 text-muted-foreground/20" />
            </button>
            <button
              type="button"
              onClick={() => setShowPrivacy(true)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <FileTextIcon className="size-4 text-muted-foreground/50" />
              <span className="flex-1 text-sm text-foreground">이용약관</span>
              <ChevronRightIcon className="size-4 text-muted-foreground/20" />
            </button>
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
            {/* SETTINGS-002: 계정 비활성화 */}
            <button
              type="button"
              onClick={() => setShowDeactivate(true)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <PauseCircleIcon className="size-4 text-red-400/60" />
              <div className="flex-1">
                <span className="text-sm text-red-400/80">계정 비활성화</span>
                <p className="text-xs text-red-400/40">30일 후 자동 삭제</p>
              </div>
            </button>
            {/* SETTINGS-002: 계정 삭제 */}
            <button
              type="button"
              onClick={() => setShowDelete(true)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <TrashIcon className="size-4 text-red-400/60" />
              <div className="flex-1">
                <span className="text-sm text-red-400/80">계정 삭제</span>
                <p className="text-xs text-red-400/40">모든 데이터 영구 삭제</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* SETTINGS-002: 비활성화 확인 모달 */}
      {showDeactivate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDeactivate(false)}
          />
          <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h3 className="text-base font-semibold text-foreground">
              계정을 비활성화할까요?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground/60">
              비활성화하면 30일 동안 프로필과 글이 숨겨져요. 30일 후 자동으로
              계정이 삭제돼요.
            </p>
            <div className="mt-4">
              <label className="text-xs text-muted-foreground/50">
                사유 (선택)
              </label>
              <textarea
                value={deactivateReason}
                onChange={(e) => setDeactivateReason(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/30 focus:border-ring/50"
                rows={2}
                placeholder="떠나는 이유를 알려주시면 서비스 개선에 참고할게요"
              />
            </div>
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => setShowDeactivate(false)}
              >
                취소
              </Button>
              <Button
                className="flex-1 rounded-xl bg-red-500 text-white hover:bg-red-600"
                onClick={handleDeactivate}
              >
                비활성화
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS-002: 삭제 확인 모달 */}
      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDelete(false)}
          />
          <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h3 className="text-base font-semibold text-foreground">
              정말 계정을 삭제할까요?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground/60">
              삭제하면 모든 글, Echo, 반응 데이터가 영구적으로 삭제돼요. 이
              작업은 되돌릴 수 없어요.
            </p>
            <div className="mt-4">
              <label className="text-xs text-red-400/60">
                확인을 위해 "삭제합니다"를 입력하세요
              </label>
              <input
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-red-500/20 bg-muted px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/30 focus:border-red-500/50"
                placeholder="삭제합니다"
              />
            </div>
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => setShowDelete(false)}
              >
                취소
              </Button>
              <Button
                className="flex-1 rounded-xl bg-red-500 text-white hover:bg-red-600"
                disabled={deleteConfirmText !== "삭제합니다"}
                onClick={handleDeleteAccount}
              >
                영구 삭제
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS-004: 개인정보/이용약관 인앱 뷰어 */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background">
          <div className="flex h-14 items-center gap-3 border-b border-border px-4">
            <button
              type="button"
              onClick={() => setShowPrivacy(false)}
              className="p-1.5"
            >
              <ChevronLeftIcon className="size-5 text-muted-foreground" />
            </button>
            <h2 className="text-base font-medium text-foreground">
              개인정보 처리방침
            </h2>
          </div>
          <div className="flex-1 overflow-auto p-5">
            <div className="mx-auto max-w-xl space-y-4 text-sm leading-relaxed text-foreground/80">
              <h3 className="text-base font-semibold text-foreground">
                1. 개인정보 수집 항목
              </h3>
              <p>DRAFT는 서비스 제공을 위해 최소한의 개인정보를 수집합니다.</p>
              <ul className="list-disc space-y-1 pl-5 text-muted-foreground/60">
                <li>이메일 주소 (계정 인증용)</li>
                <li>닉네임 (서비스 내 표시용)</li>
                <li>작성한 글, Echo, 반응 데이터</li>
              </ul>
              <h3 className="text-base font-semibold text-foreground">
                2. 수집 목적
              </h3>
              <p>
                수집된 정보는 서비스 제공, 본인 인증, 서비스 개선을 위해
                사용됩니다.
              </p>
              <h3 className="text-base font-semibold text-foreground">
                3. 보관 기간
              </h3>
              <p>
                계정 삭제 시 모든 개인정보는 즉시 파기됩니다. 비활성화 후 30일이
                경과하면 자동 삭제됩니다.
              </p>
              <h3 className="text-base font-semibold text-foreground">
                4. 제3자 제공
              </h3>
              <p>DRAFT는 이용자의 개인정보를 제3자에게 제공하지 않습니다.</p>
              <h3 className="text-base font-semibold text-foreground">
                5. 이용자 권리
              </h3>
              <p>
                이용자는 언제든지 계정 비활성화 또는 삭제를 통해 개인정보 처리를
                중단할 수 있습니다.
              </p>
              <p className="pt-4 text-xs text-muted-foreground/40">
                시행일: 2026년 1월 1일
              </p>
            </div>
          </div>
        </div>
      )}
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
