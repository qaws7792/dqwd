import { useState } from "react"
import { useNavigate, useParams, Link } from "react-router"
import {
  ChevronLeftIcon,
  MoreHorizontalIcon,
  ShareIcon,
  SparklesIcon,
  EyeOffIcon,
} from "lucide-react"
import {
  MOCK_POSTS,
  MOCK_ECHOES,
  SPARKS,
  getRelativeTime,
} from "~/lib/mock-data"
import { useAppState } from "~/lib/store"

export default function PostDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { user } = useAppState()
  const post = MOCK_POSTS.find((p) => p.id === id) ?? MOCK_POSTS[0]
  const echoes = MOCK_ECHOES.filter((e) => e.parentId === post.id)
  const spark = SPARKS.find((s) => s.id === post.sparkId)

  // REACT-003: 자신의 글 여부 확인
  const isOwnPost = post.isOwn || post.author === user?.nickname

  const [reactions, setReactions] = useState(post.reactions)
  const [activeReaction, setActiveReaction] = useState<string | null>(null)
  const [showOwnBlock, setShowOwnBlock] = useState(false)

  function toggleReaction(type: "empathy" | "perspective" | "heart") {
    // REACT-003: 자신의 글에 반응 불가
    if (isOwnPost) {
      setShowOwnBlock(true)
      setTimeout(() => setShowOwnBlock(false), 2000)
      return
    }

    if (activeReaction === type) {
      setActiveReaction(null)
      setReactions((r) => ({ ...r, [type]: r[type] - 1 }))
    } else {
      if (activeReaction) {
        setReactions((r) => ({
          ...r,
          [activeReaction as keyof typeof r]:
            r[activeReaction as keyof typeof r] - 1,
        }))
      }
      setActiveReaction(type)
      setReactions((r) => ({ ...r, [type]: r[type] + 1 }))
    }
  }

  const totalReactions =
    reactions.empathy + reactions.perspective + reactions.heart

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl">
        <button type="button" onClick={() => navigate(-1)} className="p-1.5">
          <ChevronLeftIcon className="size-5 text-muted-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <button type="button" className="p-1.5 text-muted-foreground/40">
            <ShareIcon className="size-4" />
          </button>
          <button type="button" className="p-1.5 text-muted-foreground/40">
            <MoreHorizontalIcon className="size-4" />
          </button>
        </div>
      </div>

      {/* Post content */}
      <div className="px-5 pt-6">
        {/* Spark prompt */}
        {spark && (
          <div className="mb-5 rounded-xl bg-primary/5 px-4 py-3">
            <p className="text-xs text-ring/70">Spark</p>
            <p className="mt-0.5 font-display text-sm text-foreground/80">
              {spark.text}
            </p>
          </div>
        )}

        {/* Author */}
        <div className="flex items-center gap-3">
          <div
            className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: post.avatarColor }}
          >
            {post.anonymous ? "?" : post.author[0]}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {post.anonymous ? "익명" : post.author}
              {isOwnPost && (
                <span className="ml-1.5 text-xs text-ring">(내 글)</span>
              )}
            </p>
            <p className="text-xs text-muted-foreground/40">
              {getRelativeTime(post.createdAt)}
            </p>
          </div>
        </div>

        {/* Full content */}
        <div className="mt-5">
          <p className="text-[15px] leading-[1.8] whitespace-pre-wrap text-foreground/90">
            {post.content}
          </p>
        </div>

        {/* Reactions */}
        <div className="mt-8 flex items-center gap-2 border-t border-border pt-5">
          {(
            [
              [
                "empathy",
                "✦ 공감",
                "bg-primary/10 text-ring border-primary/20",
              ],
              [
                "perspective",
                "⚡ 시각",
                "bg-amber-500/10 text-amber-400 border-amber-500/20",
              ],
              [
                "heart",
                "♡ 좋아요",
                "bg-rose-500/10 text-rose-400 border-rose-500/20",
              ],
            ] as const
          ).map(([type, label, activeClass]) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleReaction(type)}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm transition-all ${
                activeReaction === type
                  ? activeClass
                  : "border-border text-muted-foreground/50 hover:bg-muted"
              }`}
            >
              {label} {/* REACT-005: 반응 수는 작성자만 볼 수 있음 */}
              {isOwnPost ? (
                <span className="font-mono text-xs">{reactions[type]}</span>
              ) : (
                <EyeOffIcon className="size-3 text-muted-foreground/30" />
              )}
            </button>
          ))}
        </div>

        {/* REACT-003: 자기 글 반응 차단 토스트 */}
        {showOwnBlock && (
          <div className="animate-fade-in mt-2 text-center text-xs text-muted-foreground/50">
            내 글에는 반응할 수 없어요
          </div>
        )}

        {/* REACT-005: 전체 반응 수 (작성자만) */}
        {isOwnPost && (
          <div className="mt-3 rounded-xl bg-muted/50 p-3 text-center">
            <p className="text-xs text-muted-foreground/50">
              총{" "}
              <span className="font-mono text-foreground">
                {totalReactions}
              </span>
              개의 반응
            </p>
          </div>
        )}

        {/* Echo count + CTA + Reflect */}
        <div className="mt-4 flex items-center justify-between py-4">
          <p className="text-sm text-muted-foreground/50">
            Echo {post.echoCount}개
          </p>
          <div className="flex items-center gap-2">
            {/* REFLECT: 피드백 받기 버튼 (내 글만) */}
            {isOwnPost && (
              <Link
                to={`/reflect?postId=${post.id}`}
                className="flex items-center gap-1.5 rounded-xl bg-ring/10 px-4 py-2 text-sm font-medium text-ring hover:bg-ring/20"
              >
                <SparklesIcon className="size-3.5" />
                피드백 받기
              </Link>
            )}
            <Link
              to={`/editor/echo/${post.id}`}
              className="rounded-xl bg-muted px-4 py-2 text-sm font-medium text-ring hover:bg-muted"
            >
              Echo 쓰기
            </Link>
          </div>
        </div>
      </div>

      {/* Echo list — ECHO-010: 체인 뷰 들여쓰기/연결선 */}
      {echoes.length > 0 && (
        <div className="border-t border-border">
          <p className="px-5 pt-4 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            Echoes
          </p>
          {echoes.map((echo, i) => (
            <div key={echo.id} className="border-b border-border px-5 py-4">
              <div className="flex gap-3">
                {/* ECHO-010: Connect line with depth visualization */}
                <div className="flex w-5 flex-col items-center pt-1">
                  <div
                    className="flex size-5 items-center justify-center rounded-full text-[8px] font-bold text-white"
                    style={{ backgroundColor: echo.avatarColor }}
                  >
                    {echo.anonymous ? "?" : echo.author[0]}
                  </div>
                  {i < echoes.length - 1 && (
                    <div className="mt-1 w-px flex-1 bg-gradient-to-b from-ring/30 to-transparent" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {echo.anonymous ? "익명" : echo.author}
                    </span>
                    <span className="text-xs text-muted-foreground/30">
                      {getRelativeTime(echo.createdAt)}
                    </span>
                    {/* ECHO-010: depth indicator */}
                    <span className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground/40">
                      depth {i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                    {echo.content}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      className="text-xs text-muted-foreground/30 hover:text-ring"
                    >
                      ✦ {echo.reactions.empathy}
                    </button>
                    <button
                      type="button"
                      className="text-xs text-muted-foreground/30 hover:text-amber-400"
                    >
                      ⚡ {echo.reactions.perspective}
                    </button>
                    <Link
                      to={`/editor/echo/${echo.id}`}
                      className="text-xs text-muted-foreground/30 hover:text-ring"
                    >
                      Echo →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom padding */}
      <div className="h-8" />
    </div>
  )
}
