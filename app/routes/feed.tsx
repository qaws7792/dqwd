import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { ChevronLeftIcon, MoreHorizontalIcon } from "lucide-react"
import {
  MOCK_POSTS,
  SPARKS,
  truncateText,
  getRelativeTime,
} from "~/lib/mock-data"
import type { Post } from "~/lib/mock-data"

function FeedPostCard({ post, index }: { post: Post; index: number }) {
  const [reactions, setReactions] = useState(post.reactions)
  const [activeReaction, setActiveReaction] = useState<string | null>(null)

  function toggleReaction(type: "empathy" | "perspective" | "heart") {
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
      <div>
        {posts.map((post, i) => (
          <FeedPostCard key={post.id} post={post} index={i} />
        ))}
      </div>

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

