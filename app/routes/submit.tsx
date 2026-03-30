import { useState } from "react"
import { useNavigate } from "react-router"
import { XIcon, ClockIcon, Trash2Icon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { useAppState, setState } from "~/lib/store"
import { SPARKS, truncateText } from "~/lib/mock-data"

export default function Submit() {
  const navigate = useNavigate()
  const { currentDraft, currentSparkId, user, submittedPostIds, submittedAt } =
    useAppState()
  const [publishMode, setPublishMode] = useState<"anonymous" | "nickname">(
    "nickname"
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const spark = SPARKS.find((s) => s.id === currentSparkId) ?? SPARKS[0]
  const nickname = user?.nickname ?? "파란 아보카도"

  // SUBMIT-005: 제출 후 2시간 수정 가능 여부 체크
  const lastSubmittedId = submittedPostIds[submittedPostIds.length - 1]
  const lastSubmittedTime = lastSubmittedId
    ? submittedAt[lastSubmittedId]
    : null
  const canEditRecent = lastSubmittedTime
    ? Date.now() - new Date(lastSubmittedTime).getTime() < 2 * 60 * 60 * 1000
    : false

  function handleSubmit() {
    setIsSubmitting(true)
    const newPostId = `post-submitted-${Date.now()}`
    setState({
      publishMode,
      todayWritten: true,
      currentDraft: "",
      submittedPostIds: [...submittedPostIds, newPostId],
      submittedAt: { ...submittedAt, [newPostId]: new Date().toISOString() },
    })

    // 0.5s loading animation
    setTimeout(() => {
      navigate("/feed", { replace: true })
    }, 500)
  }

  // SUBMIT-006: 삭제 시 Echo 비공개 처리
  function handleDeleteSubmitted() {
    if (lastSubmittedId) {
      const newHidden = [
        ...((useAppState as any)().hiddenPostIds ?? []),
        lastSubmittedId,
      ]
      setState({
        hiddenPostIds: newHidden,
        submittedPostIds: submittedPostIds.filter(
          (id) => id !== lastSubmittedId
        ),
      })
    }
    setShowDeleteConfirm(false)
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

        {/* SUBMIT-005: 최근 제출 글 수정 가능 안내 */}
        {canEditRecent && (
          <div className="mt-4 flex w-full items-center gap-2 rounded-xl border border-ring/20 bg-ring/5 px-4 py-3">
            <ClockIcon className="size-4 text-ring" />
            <p className="text-xs text-ring/80">
              최근 제출한 글을 2시간 이내에 수정할 수 있어요
            </p>
            <button
              type="button"
              onClick={() => navigate("/editor")}
              className="ml-auto text-xs font-medium text-ring"
            >
              수정
            </button>
          </div>
        )}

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
          className="w-full rounded-2xl shadow-lg shadow-primary/20"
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

        {/* SUBMIT-006: 제출 글 삭제 */}
        {canEditRecent && (
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="mt-2 flex items-center justify-center gap-1.5 text-sm text-red-400/60 transition-colors hover:text-red-400"
          >
            <Trash2Icon className="size-3.5" />
            최근 제출한 글 삭제
          </button>
        )}
      </div>

      {/* SUBMIT-006: 삭제 확인 모달 */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDeleteConfirm(false)}
          />
          <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h3 className="text-base font-semibold text-foreground">
              정말 삭제할까요?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground/60">
              삭제하면 이 글에 달린 Echo도 비공개 처리돼요
            </p>
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => setShowDeleteConfirm(false)}
              >
                취소
              </Button>
              <Button
                className="flex-1 rounded-xl bg-red-500 text-white hover:bg-red-600"
                onClick={handleDeleteSubmitted}
              >
                삭제
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
