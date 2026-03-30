import { useState, useRef } from "react"
import { useNavigate, useParams } from "react-router"
import { XIcon, BoldIcon, ItalicIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { TiptapEditor, useTiptapControls } from "~/components/tiptap-editor"
import { MOCK_POSTS, truncateText } from "~/lib/mock-data"
import { setState } from "~/lib/store"
import type { useEditor } from "@tiptap/react"

export default function EditorEcho() {
  const navigate = useNavigate()
  const { id } = useParams()
  const parentPost = MOCK_POSTS.find((p) => p.id === id) ?? MOCK_POSTS[0]

  const [content, setContent] = useState("")
  const editorRef = useRef<ReturnType<typeof useEditor> | null>(null)
  const { toggleBold, toggleItalic, isBoldActive, isItalicActive } =
    useTiptapControls(editorRef)
  const charCount = content.length
  const canSubmit = charCount >= 50

  function handleSubmit() {
    if (!canSubmit) return
    setState({ currentDraft: content, todayWritten: true })
    navigate("/app/discover", { replace: true })
  }

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Top bar */}
      <div className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="p-1.5 text-muted-foreground"
        >
          <XIcon className="size-5" />
        </button>
        <span className="text-xs font-medium text-muted-foreground/60">
          Echo 쓰기
        </span>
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

      {/* Parent post quote */}
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <div className="border-l-[3px] border-primary/40 pl-4">
          <div className="flex items-center gap-2">
            <div
              className="flex size-5 items-center justify-center rounded-full text-[8px] font-bold text-white"
              style={{ backgroundColor: parentPost.avatarColor }}
            >
              {parentPost.anonymous ? "?" : parentPost.author[0]}
            </div>
            <span className="text-xs text-muted-foreground/50">
              {parentPost.anonymous ? "익명" : parentPost.author}
            </span>
          </div>
          <p className="mt-2 font-display text-sm leading-relaxed text-muted-foreground/70 italic">
            "{truncateText(parentPost.content, 100)}"
          </p>
        </div>
      </div>

      {/* Separator */}
      <div className="flex justify-center py-2">
        <div className="flex gap-1">
          <span className="size-1 rounded-full bg-secondary" />
          <span className="size-1 rounded-full bg-input" />
          <span className="size-1 rounded-full bg-muted" />
        </div>
      </div>

      {/* Text area */}
      <div className="flex-1 px-5">
        <TiptapEditor
          content={content}
          onUpdate={setContent}
          placeholder="이 글을 읽고 든 생각은..."
          className="w-full flex-1 resize-none bg-transparent text-lg leading-[1.8] text-foreground placeholder:text-muted-foreground/20"
          style={{ minHeight: "calc(100svh - 240px)" }}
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
              : "text-muted-foreground/40 hover:bg-muted"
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
              : "text-muted-foreground/40 hover:bg-muted"
          }`}
          onClick={toggleItalic}
        >
          <ItalicIcon className="size-4" />
        </button>
        <div className="flex-1" />
        {charCount >= 50 && (
          <span className="font-mono text-xs text-ring">{charCount}</span>
        )}
      </div>
    </div>
  )
}
