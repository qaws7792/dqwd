import { useState, useEffect, useRef, useCallback } from "react"
import { useNavigate } from "react-router"
import { XIcon, BoldIcon, ItalicIcon, ZapIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { TiptapEditor, useTiptapControls } from "~/components/tiptap-editor"
import { SPARKS, NUDGE_QUESTIONS } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"
import type { useEditor } from "@tiptap/react"

export default function Editor() {
  const navigate = useNavigate()
  const { currentSparkId, currentDraft, focusModeEnabled, user } = useAppState()
  const spark = SPARKS.find((s) => s.id === currentSparkId) ?? SPARKS[0]

  const [content, setContent] = useState(currentDraft || "")
  const [showExitSheet, setShowExitSheet] = useState(false)
  const [showNudge, setShowNudge] = useState(false)
  const [nudgeStep, setNudgeStep] = useState(0)
  const [nudgeInput, setNudgeInput] = useState("")
  const [nudgeAnswers, setNudgeAnswers] = useState<string[]>([])
  const [nudgeDismissedAt, setNudgeDismissedAt] = useState<number | null>(null)
  const [focusMode, setFocusMode] = useState(false)
  const editorRef = useRef<ReturnType<typeof useEditor> | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { toggleBold, toggleItalic, isBoldActive, isItalicActive, focus } =
    useTiptapControls(editorRef)

  const charCount = content.length
  const canSubmit = charCount >= 50
  const showCharCount = charCount >= 50

  // Auto-save every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (content) {
        setState({ currentDraft: content })
      }
    }, 10000)
    return () => clearInterval(interval)
  }, [content])

  // Idle detection for Nudge activation
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (content.length >= 200) return // Don't trigger if already 200+ chars
    if (nudgeDismissedAt && Date.now() - nudgeDismissedAt < 600000) return // 10 min cooldown

    idleTimerRef.current = setTimeout(() => {
      if (!showNudge && content.length < 200) {
        setShowNudge(true)
      }
    }, 30000) // 30 seconds
  }, [content.length, nudgeDismissedAt, showNudge])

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
      // Last question - show closing message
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

  return (
    <div
      className={`draft-container flex min-h-svh flex-col bg-background ${focusMode ? "focus-mode" : ""}`}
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

      {/* Bottom toolbar */}
      <div className="sticky bottom-0 z-20 flex h-11 items-center gap-1 border-t border-border bg-background/95 px-4 backdrop-blur-xl">
        <button
          type="button"
          className={`rounded-md p-2 transition-colors ${
            isBoldActive()
              ? "bg-muted text-ring"
              : "text-muted-foreground/40 hover:bg-muted hover:text-muted-foreground"
          }`}
          onClick={toggleBold}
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
        >
          <ItalicIcon className="size-4" />
        </button>
        <div className="mx-2 h-4 w-px bg-input" />
        <button
          type="button"
          onClick={() => setFocusMode(!focusMode)}
          className={`rounded-md p-2 transition-colors ${
            focusMode
              ? "text-ring"
              : "text-muted-foreground/40 hover:bg-muted hover:text-muted-foreground"
          }`}
        >
          <ZapIcon className="size-4" />
        </button>
        <div className="flex-1" />
        {showCharCount && (
          <span
            className={`font-mono text-xs ${canSubmit ? "text-ring" : "text-muted-foreground/30"}`}
          >
            {charCount}
          </span>
        )}
      </div>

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

      {/* Nudge panel */}
      {showNudge && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={handleNudgeDismiss}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card md:mt-auto md:mb-auto md:rounded-3xl md:border">
            {/* Drag handle */}
            <div className="flex justify-center pt-3">
              <div className="h-1 w-8 rounded-full bg-secondary" />
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Progress dots */}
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
