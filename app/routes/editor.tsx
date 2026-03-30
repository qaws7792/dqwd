import { useState, useEffect, useRef, useCallback } from "react"
import { useNavigate } from "react-router"
import { XIcon, BoldIcon, ItalicIcon, ZapIcon, Volume2Icon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { TiptapEditor, useTiptapControls } from "~/components/tiptap-editor"
import { SPARKS, NUDGE_QUESTIONS, MOCK_DRAFTS } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"
import type { useEditor } from "@tiptap/react"

export default function Editor() {
  const navigate = useNavigate()
  const {
    currentSparkId,
    currentDraft,
    focusModeEnabled,
    user,
    nudgeUsedToday,
    settings,
  } = useAppState()
  const spark = SPARKS.find((s) => s.id === currentSparkId) ?? SPARKS[0]
  const isPro = user?.isPro ?? false

  const [content, setContent] = useState(currentDraft || "")
  const [showExitSheet, setShowExitSheet] = useState(false)
  const [showNudge, setShowNudge] = useState(false)
  const [nudgeStep, setNudgeStep] = useState(0)
  const [nudgeInput, setNudgeInput] = useState("")
  const [nudgeAnswers, setNudgeAnswers] = useState<string[]>([])
  const [nudgeDismissedAt, setNudgeDismissedAt] = useState<number | null>(null)
  const [focusMode, setFocusMode] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showDraftFullAlert, setShowDraftFullAlert] = useState(false)
  const [showFocusBGM, setShowFocusBGM] = useState(false)
  const [prevContentLen, setPrevContentLen] = useState(0)
  const editorRef = useRef<ReturnType<typeof useEditor> | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { toggleBold, toggleItalic, isBoldActive, isItalicActive, focus } =
    useTiptapControls(editorRef)

  const charCount = content.length
  const canSubmit = charCount >= 50
  const showCharCount = charCount >= 50

  // EDITOR-003: 앱 비활성화(beforeunload) 시 즉시 저장
  useEffect(() => {
    function saveOnExit() {
      if (content) {
        localStorage.setItem(
          "draft-app-state",
          JSON.stringify({
            ...JSON.parse(localStorage.getItem("draft-app-state") || "{}"),
            currentDraft: content,
          })
        )
      }
    }
    window.addEventListener("beforeunload", saveOnExit)
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") saveOnExit()
    })
    return () => {
      window.removeEventListener("beforeunload", saveOnExit)
    }
  }, [content])

  // Auto-save every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (content) {
        setState({ currentDraft: content })
      }
    }, 10000)
    return () => clearInterval(interval)
  }, [content])

  // EDITOR-012: 전체 선택 삭제 시 확인 토스트
  useEffect(() => {
    if (prevContentLen >= 50 && content.length === 0 && !showDeleteConfirm) {
      setShowDeleteConfirm(true)
      setTimeout(() => setShowDeleteConfirm(false), 4000)
    }
    setPrevContentLen(content.length)
  }, [content.length])

  // Idle detection for Nudge activation
  const nudgeDelay = (settings.nudgeDelay ?? 30) * 1000
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (content.length >= 200) return // NUDGE-006
    if (nudgeDismissedAt && Date.now() - nudgeDismissedAt < 600000) return // 10 min cooldown

    // NUDGE-007: Free 유저 일 3회 제한
    if (!isPro && nudgeUsedToday >= 3) return

    idleTimerRef.current = setTimeout(() => {
      if (!showNudge && content.length < 200) {
        setShowNudge(true)
        if (!isPro) {
          setState({ nudgeUsedToday: nudgeUsedToday + 1 })
        }
      }
    }, nudgeDelay)
  }, [
    content.length,
    nudgeDismissedAt,
    showNudge,
    nudgeDelay,
    isPro,
    nudgeUsedToday,
  ])

  useEffect(() => {
    resetIdleTimer()
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [content, resetIdleTimer])

  function handleContentChange(value: string) {
    setContent(value)
    resetIdleTimer()
  }

  function handleSubmit() {
    if (!canSubmit) return
    setState({ currentDraft: content })
    navigate("/submit")
  }

  function handleClose() {
    if (charCount >= 50) {
      setShowExitSheet(true)
    } else {
      navigate(-1)
    }
  }

  function handleSaveDraft() {
    // EDITOR-014: 초안 10개 도달 시 선택
    if (MOCK_DRAFTS.length >= 10) {
      setShowDraftFullAlert(true)
      setShowExitSheet(false)
      return
    }
    setState({ currentDraft: content })
    navigate("/app/today")
  }

  function handleDeleteDraft() {
    setState({ currentDraft: "" })
    navigate("/app/today")
  }

  function handleNudgeAnswer() {
    if (!nudgeInput.trim()) return
    const newAnswers = [...nudgeAnswers, nudgeInput]
    setNudgeAnswers(newAnswers)
    setNudgeInput("")

    if (nudgeStep >= 4) {
      setTimeout(() => {
        setShowNudge(false)
        setNudgeStep(0)
        setNudgeAnswers([])
        focus()
      }, 3000)
    } else {
      setNudgeStep((s) => s + 1)
    }
  }

  function handleNudgeDismiss() {
    setShowNudge(false)
    setNudgeDismissedAt(Date.now())
    setNudgeStep(0)
    setNudgeAnswers([])
  }

  // EDITOR-010: Focus Mode
  function toggleFocusMode() {
    const newMode = !focusMode
    setFocusMode(newMode)
    if (newMode) {
      setShowFocusBGM(true)
    } else {
      setShowFocusBGM(false)
    }
  }

  return (
    <div
      className={`draft-container flex min-h-svh flex-col bg-background ${focusMode ? "grayscale" : ""}`}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-xl">
        <button
          type="button"
          onClick={handleClose}
          className="p-1.5 text-muted-foreground"
        >
          <XIcon className="size-5" />
        </button>
        <p className="max-w-[55%] truncate text-center text-xs text-muted-foreground/50">
          {spark.text}
        </p>
        <Button
          size="sm"
          className={`rounded-xl text-xs ${
            canSubmit
              ? "bg-primary text-white hover:bg-primary/90"
              : "bg-muted text-muted-foreground/30"
          }`}
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          올리기
        </Button>
      </div>

      {/* Focus mode BGM bar — EDITOR-010 */}
      {focusMode && showFocusBGM && (
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <Volume2Icon className="size-3.5" />
            <span>집중 BGM 재생 중</span>
          </div>
          <button
            type="button"
            onClick={() => setShowFocusBGM(false)}
            className="text-xs text-muted-foreground/40"
          >
            끄기
          </button>
        </div>
      )}

      {/* Text area */}
      <div className="flex-1 px-5 pt-6">
        <TiptapEditor
          content={content}
          onUpdate={handleContentChange}
          placeholder="여기서부터 시작해봐..."
          className="w-full flex-1 resize-none bg-transparent text-lg leading-[1.8] text-foreground placeholder:text-muted-foreground/20"
          style={{ minHeight: "calc(100svh - 160px)" }}
          autoFocus
          editorRef={editorRef}
        />
      </div>

      {/* Bottom toolbar — EDITOR-009: 볼드/이탤릭만 */}
      <div className="sticky bottom-0 z-20 flex h-11 items-center gap-1 border-t border-border bg-background/95 px-4 backdrop-blur-xl">
        <button
          type="button"
          className={`rounded-md p-2 transition-colors ${
            isBoldActive()
              ? "bg-muted text-ring"
              : "text-muted-foreground/40 hover:bg-muted hover:text-muted-foreground"
          }`}
          onClick={toggleBold}
          aria-label="볼드"
        >
          <BoldIcon className="size-4" />
        </button>
        <button
          type="button"
          className={`rounded-md p-2 transition-colors ${
            isItalicActive()
              ? "bg-muted text-ring"
              : "text-muted-foreground/40 hover:bg-muted hover:text-muted-foreground"
          }`}
          onClick={toggleItalic}
          aria-label="이탤릭"
        >
          <ItalicIcon className="size-4" />
        </button>
        <div className="mx-2 h-4 w-px bg-input" />
        <button
          type="button"
          onClick={toggleFocusMode}
          className={`rounded-md p-2 transition-colors ${
            focusMode
              ? "text-ring"
              : "text-muted-foreground/40 hover:bg-muted hover:text-muted-foreground"
          }`}
          aria-label="Focus Mode"
        >
          <ZapIcon className="size-4" />
        </button>
        {!isPro && (
          <span className="ml-1 rounded bg-primary/10 px-1.5 py-0.5 text-[9px] text-ring">
            Pro
          </span>
        )}
        <div className="flex-1" />
        {/* NUDGE-007: Free 횟수 표시 */}
        {!isPro && (
          <span className="mr-2 text-[10px] text-muted-foreground/30">
            Nudge {nudgeUsedToday}/3
          </span>
        )}
        {showCharCount && (
          <span
            className={`font-mono text-xs ${canSubmit ? "text-ring" : "text-muted-foreground/30"}`}
          >
            {charCount}
          </span>
        )}
      </div>

      {/* EDITOR-012: 전체 삭제 확인 토스트 */}
      {showDeleteConfirm && (
        <div className="animate-fade-in fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-border bg-card px-4 py-3 shadow-lg">
          <p className="text-sm text-foreground">처음부터 시작하는 거 맞죠?</p>
        </div>
      )}

      {/* Exit confirmation sheet */}
      {showExitSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowExitSheet(false)}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card p-6 pb-10 md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <h3 className="text-center text-base font-semibold text-foreground">
              초안을 어떻게 할까요?
            </h3>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                size="xl"
                className="w-full rounded-2xl bg-primary text-white"
                onClick={handleSaveDraft}
              >
                초안으로 저장
              </Button>
              <Button
                size="xl"
                variant="outline"
                className="w-full rounded-2xl"
                onClick={() => setShowExitSheet(false)}
              >
                계속 쓰기
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="w-full rounded-2xl text-red-400 hover:text-red-300"
                onClick={handleDeleteDraft}
              >
                삭제하기
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* EDITOR-014: 초안 10개 도달 경고 */}
      {showDraftFullAlert && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDraftFullAlert(false)}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card p-6 pb-10 md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <h3 className="text-center text-base font-semibold text-foreground">
              초안이 가득 찼어요
            </h3>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              최대 10개까지 저장할 수 있어요
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                size="xl"
                className="w-full rounded-2xl bg-primary text-white"
                onClick={() => {
                  // Replace oldest draft
                  setState({ currentDraft: content })
                  setShowDraftFullAlert(false)
                  navigate("/app/today")
                }}
              >
                가장 오래된 초안 교체
              </Button>
              <Button
                size="xl"
                variant="outline"
                className="w-full rounded-2xl"
                onClick={() => {
                  setState({ currentDraft: "" })
                  setShowDraftFullAlert(false)
                  navigate("/app/today")
                }}
              >
                현재 내용 삭제
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="w-full rounded-2xl"
                onClick={() => setShowDraftFullAlert(false)}
              >
                돌아가기
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Nudge panel */}
      {showNudge && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={handleNudgeDismiss}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <div className="flex justify-center pt-3">
              <div className="h-1 w-8 rounded-full bg-secondary" />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {NUDGE_QUESTIONS.map((_, i) => (
                    <span
                      key={i}
                      className={`size-1.5 rounded-full ${
                        i <= nudgeStep ? "bg-ring" : "bg-secondary"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNudgeDismiss}
                  className="p-1 text-muted-foreground/40"
                >
                  <XIcon className="size-4" />
                </button>
              </div>

              <div className="mt-6">
                {nudgeStep === 0 && nudgeAnswers.length === 0 ? (
                  <>
                    <p className="text-sm text-muted-foreground/60">
                      막혔나요?
                    </p>
                    <p className="text-sm text-muted-foreground/60">
                      질문 하나 해도 될까요?
                    </p>
                  </>
                ) : nudgeAnswers.length > 0 && nudgeStep < 5 ? (
                  <div className="mb-3 rounded-xl bg-muted p-3">
                    <p className="text-xs text-muted-foreground/40">
                      내 답변: "{nudgeAnswers[nudgeAnswers.length - 1]}"
                    </p>
                  </div>
                ) : null}

                {nudgeStep >= 5 ? (
                  <p className="mt-4 font-display text-base leading-relaxed text-foreground">
                    이제 써봐. 방금 한 말 그대로
                  </p>
                ) : (
                  <p className="mt-4 font-display text-base leading-relaxed text-foreground">
                    "{NUDGE_QUESTIONS[nudgeStep]}"
                  </p>
                )}

                {nudgeStep < 5 && (
                  <div className="mt-5 flex gap-2">
                    <input
                      value={nudgeInput}
                      onChange={(e) => setNudgeInput(e.target.value)}
                      placeholder="짧게라도"
                      className="flex-1 rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground/30 focus:border-ring/50"
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleNudgeAnswer()
                      }
                    />
                    <Button
                      size="default"
                      className="rounded-xl bg-primary text-white"
                      onClick={handleNudgeAnswer}
                      disabled={!nudgeInput.trim()}
                    >
                      답하기
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
