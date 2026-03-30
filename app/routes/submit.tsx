import { useState } from "react"
import { useNavigate } from "react-router"
import { XIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { useAppState, setState } from "~/lib/store"
import { SPARKS, truncateText } from "~/lib/mock-data"

export default function Submit() {
  const navigate = useNavigate()
  const { currentDraft, currentSparkId, user } = useAppState()
  const [publishMode, setPublishMode] = useState<"anonymous" | "nickname">(
    "nickname"
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const spark = SPARKS.find((s) => s.id === currentSparkId) ?? SPARKS[0]
  const nickname = user?.nickname ?? "파란 아보카도"

  function handleSubmit() {
    setIsSubmitting(true)
    setState({ publishMode, todayWritten: true, currentDraft: "" })

    // 0.5s loading animation
    setTimeout(() => {
      navigate("/feed", { replace: true })
    }, 500)
  }

  if (isSubmitting) {
    return (
      <div className="draft-container flex min-h-svh flex-col items-center justify-center bg-background">
        {/* Particle effect placeholder */}
        <div className="relative">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute size-2 rounded-full bg-primary"
              style={{
                animation: `fade-in 0.5s ease-out both`,
                animationDelay: `${i * 0.05}s`,
                top: `${Math.sin((i * Math.PI) / 4) * 40}px`,
                left: `${Math.cos((i * Math.PI) / 4) * 40}px`,
                opacity: 0.6 - i * 0.05,
              }}
            />
          ))}
          <span className="text-3xl">✦</span>
        </div>
        <p className="animate-fade-in mt-4 text-sm text-muted-foreground">
          올리는 중...
        </p>
      </div>
    )
  }

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background px-6 pb-8">
      {/* Top bar */}
      <div className="flex h-14 items-center pt-8">
        <button
          type="button"
          onClick={() => navigate("/editor")}
          className="p-1.5 text-muted-foreground"
        >
          <XIcon className="size-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center pt-4">
        {/* Message */}
        <div className="text-center">
          <h1 className="font-heading text-[22px] leading-snug font-bold text-foreground">
            이게 당신의 초안이에요.
          </h1>
          <p className="mt-1 font-heading text-[22px] leading-snug font-bold text-foreground">
            완벽할 필요 없어요.
          </p>
        </div>

        {/* Preview card */}
        <div className="mt-8 w-full rounded-2xl border border-border bg-muted/50 p-5">
          <p className="text-[15px] leading-[1.7] text-foreground/80">
            {truncateText(
              currentDraft ||
                "오늘 아침 눈을 뜨자마자 든 생각은 따뜻한 봄바람이었다. 현관문을 여는 순간 겨울 내내 움츠렸던 어깨가 펴지는 느낌이었다...",
              200
            )}
          </p>
          {(currentDraft?.length ?? 0) > 200 && (
            <div className="mt-2 h-6 bg-gradient-to-b from-transparent to-background" />
          )}
        </div>

        {/* Publish mode */}
        <div className="mt-8 w-full">
          <h3 className="text-sm font-medium text-muted-foreground">
            어떻게 올릴까요?
          </h3>
          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setPublishMode("anonymous")}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                publishMode === "anonymous"
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-muted/50"
              }`}
            >
              <div
                className={`flex size-5 items-center justify-center rounded-full border-2 ${
                  publishMode === "anonymous"
                    ? "border-primary bg-primary"
                    : "border-border"
                }`}
              >
                {publishMode === "anonymous" && (
                  <div className="size-2 rounded-full bg-white" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  익명으로 올리기
                </p>
                <p className="text-xs text-muted-foreground/50">
                  닉네임 없이, 글만
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPublishMode("nickname")}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                publishMode === "nickname"
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-muted/50"
              }`}
            >
              <div
                className={`flex size-5 items-center justify-center rounded-full border-2 ${
                  publishMode === "nickname"
                    ? "border-primary bg-primary"
                    : "border-border"
                }`}
              >
                {publishMode === "nickname" && (
                  <div className="size-2 rounded-full bg-white" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {nickname}(으)로 올리기
                </p>
                <p className="text-xs text-muted-foreground/50">
                  내 닉네임과 함께
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 flex flex-col gap-3">
        <Button
          size="xl"
          className="w-full rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
          onClick={handleSubmit}
        >
          올리기
        </Button>
        <button
          type="button"
          onClick={() => navigate("/editor")}
          className="text-center text-sm text-muted-foreground/50 transition-colors hover:text-muted-foreground"
        >
          계속 수정할게요
        </button>
      </div>
    </div>
  )
}

