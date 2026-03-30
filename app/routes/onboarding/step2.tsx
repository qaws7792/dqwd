import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import {
  NICKNAME_SUGGESTIONS,
  containsBannedWord,
  containsPersonalInfo,
  checkNicknameDuplicate,
} from "~/lib/mock-data"
import { setState } from "~/lib/store"

export default function OnboardingStep2() {
  const navigate = useNavigate()
  const [selectedChip, setSelectedChip] = useState<string | null>(null)
  const [customName, setCustomName] = useState("")
  const [suggestionSet, setSuggestionSet] = useState(0)
  const [error, setError] = useState("")
  const [isChecking, setIsChecking] = useState(false)

  const suggestions =
    NICKNAME_SUGGESTIONS[suggestionSet] ?? NICKNAME_SUGGESTIONS[0]
  const nickname = customName || selectedChip || ""
  const isValid = nickname.length >= 2 && nickname.length <= 20 && !error

  function handleChipSelect(name: string) {
    setSelectedChip(name)
    setCustomName(name)
    setError("")
  }

  function handleRefresh() {
    setSuggestionSet((prev) => (prev + 1) % NICKNAME_SUGGESTIONS.length)
    setSelectedChip(null)
  }

  function handleCustomInput(value: string) {
    setCustomName(value)
    setSelectedChip(null)

    // AUTH-010: 글자 수 검사
    if (value.length > 0 && value.length < 2) {
      setError("2자 이상 입력해주세요")
      return
    }
    if (value.length > 20) {
      setError("20자 이하로 입력해주세요")
      return
    }

    // AUTH-011: 욕설, 혐오, 개인정보 필터링
    if (value.length >= 2 && containsBannedWord(value)) {
      setError("사용할 수 없는 단어가 포함되어 있어요")
      return
    }
    if (containsPersonalInfo(value)) {
      setError("개인정보가 포함된 닉네임은 사용할 수 없어요")
      return
    }

    // AUTH-009: 실시간 중복 검사 (mock 시뮬레이션)
    if (value.length >= 2) {
      setIsChecking(true)
      // Simulate async check
      setTimeout(() => {
        if (checkNicknameDuplicate(value)) {
          setError("이미 사용 중인 닉네임이에요")
        } else {
          setError("")
        }
        setIsChecking(false)
      }, 300)
    } else {
      setError("")
    }
  }

  function handleSubmit() {
    if (!isValid) return
    const colors = [
      "#7C6FFF",
      "#3B82F6",
      "#10B981",
      "#EC4899",
      "#F59E0B",
      "#8B5CF6",
    ]
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    // AUTH-012: 닉네임 설정 1회 필수, 30일 변경 제한
    setState({
      user: {
        nickname,
        avatarColor: randomColor,
        email: "user@draft.app",
        joinDate: "2026-03-31",
        isPro: false,
      },
      nicknameLastChanged: new Date().toISOString(),
    })
    navigate("/onboarding/3")
  }

  return (
    <div className="draft-container flex flex-col bg-background px-6 pb-8">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 pt-16">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-secondary" />
      </div>

      {/* Content */}
      <div className="mt-12 flex flex-1 flex-col">
        <h1 className="font-heading text-[26px] font-bold text-foreground">
          뭐라고 불릴까?
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          나중에 바꿀 수 있어요 (30일에 1회)
        </p>

        {/* Nickname suggestions — AUTH-008 */}
        <div className="mt-8 flex flex-wrap gap-2">
          {suggestions.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => handleChipSelect(name)}
              className={`rounded-xl border px-4 py-2.5 text-sm transition-all ${
                selectedChip === name
                  ? "border-primary bg-primary/10 text-ring"
                  : "border-border bg-muted text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {name}
            </button>
          ))}
          <button
            type="button"
            onClick={handleRefresh}
            className="rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-border hover:text-foreground"
          >
            ↻ 다시 생성
          </button>
        </div>

        {/* Divider */}
        <div className="mt-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">또는 직접 입력</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Custom input */}
        <div className="mt-6">
          <div className="relative">
            <Input
              value={customName}
              onChange={(e) => handleCustomInput(e.target.value)}
              placeholder="닉네임 입력 (2~20자)"
              className="rounded-xl"
              aria-invalid={!!error}
            />
            <span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">
              {isChecking ? "확인 중..." : `${customName.length}/20`}
            </span>
          </div>
          {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
          {!error && customName.length >= 2 && !isChecking && (
            <p className="mt-2 text-sm text-emerald-400">
              사용 가능한 닉네임이에요
            </p>
          )}
        </div>
      </div>

      {/* Bottom CTA */}
      <Button
        size="xl"
        className="w-full rounded-2xl"
        disabled={!isValid || isChecking}
        onClick={handleSubmit}
      >
        이 닉네임으로 시작
      </Button>
    </div>
  )
}
