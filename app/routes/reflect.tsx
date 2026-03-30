import { useState, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router"
import {
  ArrowLeftIcon,
  SparklesIcon,
  LockIcon,
  CopyIcon,
  CheckIcon,
} from "lucide-react"
import { Button } from "~/components/ui/button"
import { MOCK_REFLECT_FLOW, MOCK_POSTS } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"

// DRAFT-REFLECT-001~006: AI Reflect 전체 구현
export default function Reflect() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const postId = searchParams.get("postId")
  const { user, reflectUsedMonth } = useAppState()
  const isPro = user?.isPro ?? false
  const post = MOCK_POSTS.find((p: { id: string }) => p.id === postId)

  const freeLimit = 2
  const isOverLimit = !isPro && reflectUsedMonth >= freeLimit

  const [step, setStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [selectedTone, setSelectedTone] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const tones = [
    { id: "warm", label: "따뜻하게", emoji: "🤗" },
    { id: "sharp", label: "날카롭게", emoji: "🔍" },
    { id: "poetic", label: "시적으로", emoji: "✨" },
  ]

  // REFLECT-002: 톤 선택 후 분석 시작
  function handleToneSelect(toneId: string) {
    setSelectedTone(toneId)
    setIsLoading(true)

    // Mock AI processing delay (2-3s)
    setTimeout(() => {
      setIsLoading(false)
      setShowResult(true)
      // REFLECT-005: 사용 횟수 차감
      if (!isPro) {
        setState({ reflectUsedMonth: reflectUsedMonth + 1 })
      }
    }, 2500)
  }

  // REFLECT-006: Reflect 결과 복사
  function handleCopy() {
    const result = MOCK_REFLECT_FLOW[step]
    if (result) {
      navigator.clipboard.writeText(result.feedback)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  function handleNextStep() {
    if (step < MOCK_REFLECT_FLOW.length - 1) {
      setStep(step + 1)
      setShowResult(false)
      setSelectedTone(null)
    }
  }

  const currentResult = MOCK_REFLECT_FLOW[step]

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 flex h-12 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="p-1.5 text-muted-foreground"
        >
          <ArrowLeftIcon className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-ring" />
          <span className="text-sm font-medium text-foreground">
            AI Reflect
          </span>
        </div>
        <div className="flex-1" />
        {/* REFLECT-004: 잔여 횟수 표시 */}
        {!isPro && (
          <span className="text-xs text-muted-foreground/50">
            {freeLimit - reflectUsedMonth > 0
              ? freeLimit - reflectUsedMonth
              : 0}
            /{freeLimit}회 남음
          </span>
        )}
        {isPro && <span className="text-xs text-ring">Pro 무제한</span>}
      </div>

      <div className="flex-1 p-5">
        {/* REFLECT-003: 무료 한도 초과 시 Pro 유도 */}
        {isOverLimit ? (
          <div className="mt-20 flex flex-col items-center gap-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-muted">
              <LockIcon className="size-7 text-muted-foreground/40" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                이번 달 Reflect를 모두 사용했어요
              </h2>
              <p className="mt-2 text-sm text-muted-foreground/60">
                Pro로 업그레이드하면 무제한으로 피드백을 받을 수 있어요
              </p>
            </div>
            <Button
              className="rounded-2xl bg-primary px-8 text-white"
              onClick={() => navigate("/pro")}
            >
              Pro 알아보기
            </Button>
          </div>
        ) : (
          <>
            {/* 원문 미리보기 */}
            {post && (
              <div className="mb-6 rounded-2xl border border-border bg-muted/30 p-4">
                <p className="text-xs text-muted-foreground/40">내 글</p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/80">
                  {post.content}
                </p>
              </div>
            )}

            {/* Step indicator */}
            <div className="mb-6 flex items-center gap-2">
              {MOCK_REFLECT_FLOW.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full ${
                    i <= step ? "bg-ring" : "bg-secondary"
                  }`}
                />
              ))}
            </div>

            {/* REFLECT-001: 질문 표시 */}
            {!showResult && !isLoading && (
              <div>
                <p className="text-xs text-muted-foreground/50">
                  Step {step + 1} of {MOCK_REFLECT_FLOW.length}
                </p>
                <h2 className="mt-3 font-display text-lg leading-relaxed text-foreground">
                  {currentResult?.question}
                </h2>

                {/* REFLECT-002: 톤 선택 */}
                <div className="mt-8">
                  <p className="mb-3 text-sm text-muted-foreground/60">
                    어떤 스타일로 피드백 받을래요?
                  </p>
                  <div className="flex gap-3">
                    {tones.map((tone) => (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => handleToneSelect(tone.id)}
                        className={`flex flex-1 flex-col items-center gap-2 rounded-2xl border p-4 transition-all ${
                          selectedTone === tone.id
                            ? "border-ring bg-ring/10"
                            : "border-border hover:border-ring/30"
                        }`}
                      >
                        <span className="text-2xl">{tone.emoji}</span>
                        <span className="text-xs text-foreground/70">
                          {tone.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Loading state */}
            {isLoading && (
              <div className="mt-16 flex flex-col items-center gap-4">
                <div className="relative flex size-16 items-center justify-center">
                  <div className="absolute inset-0 animate-ping rounded-full bg-ring/20" />
                  <SparklesIcon className="size-7 animate-pulse text-ring" />
                </div>
                <p className="text-sm text-muted-foreground/60">
                  AI가 글을 읽고 있어요...
                </p>
              </div>
            )}

            {/* REFLECT-001: 피드백 결과 */}
            {showResult && currentResult && (
              <div className="animate-fade-in">
                <div className="rounded-2xl border border-ring/20 bg-ring/5 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <SparklesIcon className="size-4 text-ring" />
                      <span className="text-xs font-medium text-ring">
                        AI Reflect
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-muted"
                    >
                      {copied ? (
                        <CheckIcon className="size-4 text-green-500" />
                      ) : (
                        <CopyIcon className="size-4" />
                      )}
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-[1.8] text-foreground/90">
                    {currentResult.feedback}
                  </p>
                </div>

                {/* Keywords */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {currentResult.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground/70"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex gap-3">
                  {step < MOCK_REFLECT_FLOW.length - 1 ? (
                    <Button
                      className="flex-1 rounded-2xl bg-primary text-white"
                      onClick={handleNextStep}
                    >
                      다음 질문
                    </Button>
                  ) : (
                    <Button
                      className="flex-1 rounded-2xl bg-primary text-white"
                      onClick={() => navigate(-1)}
                    >
                      완료
                    </Button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
