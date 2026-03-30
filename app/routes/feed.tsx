import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { ChevronLeftIcon, MoreHorizontalIcon, FlameIcon } from "lucide-react"
import {
  MOCK_POSTS,
  MOCK_ECHOES,
  SPARKS,
  truncateText,
  getRelativeTime,
} from "~/lib/mock-data"
import { useAppState } from "~/lib/store"
import type { Post } from "~/lib/mock-data"

function FeedPostCard({ post, index }: { post: Post; index: number }) {
  const { user } = useAppState()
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

  return (
    <div
      className="animate-fade-in border-b border-border px-5 py-5"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="flex size-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: post.avatarColor }}
          >
            {post.anonymous ? "?" : post.author[0]}
          </div>
          <span className="text-sm font-medium text-foreground">
            {post.anonymous ? "익명" : post.author}
            {isOwnPost && <span className="ml-1 text-xs text-ring">(나)</span>}
          </span>
          <span className="text-xs text-muted-foreground/40">
            {getRelativeTime(post.createdAt)}
          </span>
        </div>
        <button type="button" className="p-1 text-muted-foreground/30">
          <MoreHorizontalIcon className="size-4" />
        </button>
      </div>

      <Link to={`/post/${post.id}`} className="mt-3 block">
        <p className="text-[15px] leading-[1.7] text-foreground/90">
          {truncateText(post.content, 150)}
        </p>
        {post.content.length > 150 && (
          <span className="text-sm text-ring">더 읽기</span>
        )}
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {(
            [
              ["empathy", "✦", "bg-primary/10 text-ring"],
              ["perspective", "⚡", "bg-amber-500/10 text-amber-400"],
              ["heart", "♡", "bg-rose-500/10 text-rose-400"],
            ] as const
          ).map(([type, icon, activeClass]) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleReaction(type)}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                activeReaction === type
                  ? activeClass
                  : "text-muted-foreground/40 hover:bg-muted"
              }`}
            >
              {icon} <span>{reactions[type]}</span>
            </button>
          ))}
        </div>
        <Link
          to={`/editor/echo/${post.id}`}
          className="text-xs text-muted-foreground/40 hover:text-ring"
        >
          Echo 쓰기 →
        </Link>
      </div>
      {/* REACT-003: 자기 글 반응 차단 안내 */}
      {showOwnBlock && (
        <p className="animate-fade-in mt-1 text-center text-[11px] text-muted-foreground/40">
          내 글에는 반응할 수 없어요
        </p>
      )}
    </div>
  )
}

export default function Feed() {
  const navigate = useNavigate()
  const spark = SPARKS[0]
  const posts = MOCK_POSTS.filter((p) => p.sparkId === "spark-today")

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/90 px-5 backdrop-blur-xl">
        <div className="flex h-14 items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/app/today")}
            className="p-1"
          >
            <ChevronLeftIcon className="size-5 text-muted-foreground" />
          </button>
          <p className="flex-1 truncate text-center text-xs text-muted-foreground/60">
            {spark.text}
          </p>
        </div>
      </div>

      {/* Response count banner */}
      <div className="animate-fade-in border-b border-border px-5 py-4">
        <div className="flex items-center justify-center gap-2 rounded-xl bg-primary/5 py-3">
          <span className="text-ring">✦</span>
          <span className="text-sm font-medium text-foreground">
            오늘 247명이 응답했어요
          </span>
        </div>
      </div>

      {/* Posts */}
      {posts.length > 0 ? (
        <div>
          {posts.map((post, i) => (
            <FeedPostCard key={post.id} post={post} index={i} />
          ))}
        </div>
      ) : (
        /* FEED-005: 콘텐츠 없는 경우 이전 Trending Chain 노출 */
        <div className="flex flex-col items-center gap-6 px-5 py-16">
          <div className="text-center">
            <p className="text-base font-medium text-foreground/60">
              아직 글이 없어요
            </p>
            <p className="mt-1 text-sm text-muted-foreground/40">
              첫 글이 올라올 때까지 지난 Trending Chain을 둘러보세요
            </p>
          </div>
          {/* Fallback: 이전 Trending Chain */}
          <div className="w-full rounded-2xl border border-amber-500/10 bg-gradient-to-br from-amber-500/5 to-transparent p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-amber-400">
              <FlameIcon className="size-4" />
              어제의 인기 체인
            </div>
            <div className="mt-3 space-y-2">
              <p className="line-clamp-1 text-sm text-foreground/80">
                {truncateText(MOCK_POSTS[3]?.content ?? "", 60)}
              </p>
              {MOCK_ECHOES[0] && (
                <p className="line-clamp-1 border-l-2 border-primary/30 pl-3 text-sm text-foreground/60">
                  ↳ {truncateText(MOCK_ECHOES[0].content, 50)}
                </p>
              )}
            </div>
            <Link
              to={`/post/${MOCK_POSTS[3]?.id}`}
              className="mt-3 inline-flex text-xs font-medium text-amber-400"
            >
              보기 →
            </Link>
          </div>
        </div>
      )}

      {/* Bottom nav to app */}
      <div className="flex justify-center py-6">
        <Link
          to="/app/discover"
          className="text-xs text-muted-foreground/40 hover:text-ring"
        >
          전체 피드 보기 →
        </Link>
      </div>
    </div>
  )
}
