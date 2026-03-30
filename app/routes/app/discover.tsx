import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { MoreHorizontalIcon, FlameIcon, TrendingUpIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import {
  MOCK_POSTS,
  MOCK_ECHOES,
  truncateText,
  getRelativeTime,
} from "~/lib/mock-data"
import type { Post } from "~/lib/mock-data"

function PostCard({ post, index }: { post: Post; index: number }) {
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
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Author row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="flex size-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: post.avatarColor }}
          >
            {post.anonymous ? "?" : post.author[0]}
          </div>
          <div>
            <span className="text-sm font-medium text-foreground">
              {post.anonymous ? "익명" : post.author}
            </span>
            <span className="ml-2 text-xs text-muted-foreground/50">
              {getRelativeTime(post.createdAt)}
            </span>
          </div>
        </div>
        <button type="button" className="p-1 text-muted-foreground/40">
          <MoreHorizontalIcon className="size-4" />
        </button>
      </div>

      {/* Content */}
      <Link to={`/post/${post.id}`} className="mt-3 block">
        <p className="text-[15px] leading-[1.7] text-foreground/90">
          {truncateText(post.content, 150)}
        </p>
        {post.content.length > 150 && (
          <span className="text-sm text-ring">더 읽기</span>
        )}
        {/* ECHO-006: Echo count indicator */}
        {post.echoCount > 0 && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-xs text-ring/60">
              Echo {post.echoCount}개
            </span>
            {post.echoCount >= 5 && (
              <Badge
                variant="outline"
                className="border-amber-400/20 text-[9px] text-amber-400"
              >
                <FlameIcon className="mr-0.5 size-2.5" /> Hot
              </Badge>
            )}
          </div>
        )}
      </Link>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggleReaction("empathy")}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
              activeReaction === "empathy"
                ? "bg-primary/10 text-ring"
                : "text-muted-foreground/50 hover:bg-muted hover:text-muted-foreground"
            }`}
          >
            ✦ <span>{reactions.empathy}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleReaction("perspective")}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
              activeReaction === "perspective"
                ? "bg-amber-500/10 text-amber-400"
                : "text-muted-foreground/50 hover:bg-muted hover:text-muted-foreground"
            }`}
          >
            ⚡ <span>{reactions.perspective}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleReaction("heart")}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
              activeReaction === "heart"
                ? "bg-rose-500/10 text-rose-400"
                : "text-muted-foreground/50 hover:bg-muted hover:text-muted-foreground"
            }`}
          >
            ♡ <span>{reactions.heart}</span>
          </button>
        </div>
        <Link
          to={`/editor/echo/${post.id}`}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-muted-foreground/50 transition-colors hover:bg-muted hover:text-ring"
        >
          Echo 쓰기 →
        </Link>
      </div>
    </div>
  )
}

export default function Discover() {
  const navigate = useNavigate()
  const todayPosts = MOCK_POSTS.filter((p) => p.sparkId === "spark-today")
  const allPosts = MOCK_POSTS

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/90 px-5 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between">
          <h1 className="font-heading text-lg font-bold text-foreground">
            Discover
          </h1>
        </div>
      </div>

      {/* Trending Chain – ECHO-006/007 */}
      <div className="border-b border-border px-5 py-5">
        <div className="rounded-2xl border border-amber-500/10 bg-gradient-to-br from-amber-500/5 to-transparent p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-amber-400">
            <FlameIcon className="size-4" />
            지금 뜨는 체인
            <Badge className="ml-1 bg-amber-500/20 text-[10px] text-amber-300">
              <TrendingUpIcon className="mr-0.5 size-3" /> Trending
            </Badge>
          </div>
          <p className="mt-3 text-xs text-muted-foreground/50">
            ✦ 오늘 아침 처음 든 생각은?
          </p>
          <div className="mt-3 space-y-2">
            <p className="line-clamp-1 text-sm text-foreground/80">
              {truncateText(MOCK_POSTS[3].content, 60)}
            </p>
            <p className="line-clamp-1 border-l-2 border-primary/30 pl-3 text-sm text-foreground/60">
              ↳ {truncateText(MOCK_ECHOES[0].content, 50)}
            </p>
            <p className="line-clamp-1 border-l-2 border-primary/20 pl-3 text-sm text-foreground/50">
              ↳ {truncateText(MOCK_ECHOES[1].content, 50)}
            </p>
          </div>
          <Link
            to={`/post/${MOCK_POSTS[3].id}`}
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-400"
          >
            총 7개의 Echo · 체인 보기 →
          </Link>
        </div>
      </div>

      {/* Section header */}
      <div className="px-5 pt-4 pb-1">
        <span className="text-xs font-semibold tracking-wider text-muted-foreground/40 uppercase">
          모든 글
        </span>
      </div>

      {/* Feed */}
      <div>
        {allPosts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {/* Load more */}
      <div className="flex justify-center py-8">
        <span className="text-xs text-muted-foreground/30">
          더 이상 글이 없어요
        </span>
      </div>
    </div>
  )
}
