import { Link } from "react-router"
import { DownloadIcon, LockIcon } from "lucide-react"
import { Badge } from "~/components/ui/badge"
import {
  MOCK_POSTS,
  MOCK_DRAFTS,
  MOCK_WEEKLY_RECAP,
  truncateText,
  SPARK_TYPE_LABELS,
} from "~/lib/mock-data"
import type { Post, SparkType } from "~/lib/mock-data"
import { useAppState } from "~/lib/store"

const SPARK_TAG_COLORS: Record<SparkType, string> = {
  sensory: "text-draft-spark-sensory-text bg-primary/10",
  opinion: "text-draft-spark-opinion-text bg-pink-500/10",
  recall: "text-draft-spark-recall-text bg-amber-500/10",
}

function findSparkType(sparkId: string): SparkType {
  if (sparkId.includes("2") || sparkId.includes("5")) return "opinion"
  if (sparkId.includes("3") || sparkId.includes("4")) return "recall"
  return "sensory"
}

export default function Archive() {
  const { user } = useAppState()
  const myPosts = MOCK_POSTS.filter(
    (p) => p.author === user?.nickname || p.isOwn
  ).concat(MOCK_POSTS.slice(0, 3).map((p) => ({ ...p, isOwn: true })))

  // Deduplicate by id
  const seen = new Set<string>()
  const posts = myPosts.filter((p) => {
    if (seen.has(p.id)) return false
    seen.add(p.id)
    return true
  })

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/90 px-5 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between">
          <h1 className="font-heading text-lg font-bold text-foreground">
            Archive
          </h1>
          <button
            type="button"
            className="flex items-center gap-1.5 text-xs text-muted-foreground/50"
          >
            <DownloadIcon className="size-3.5" />
            <Badge variant="outline" size="sm">
              Pro
            </Badge>
          </button>
        </div>
      </div>

      {/* Drafts section */}
      {MOCK_DRAFTS.length > 0 && (
        <div className="border-b border-border px-5 py-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              초안 ({MOCK_DRAFTS.length}개)
            </h2>
            <button type="button" className="text-xs text-ring">
              모두 보기
            </button>
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
            {MOCK_DRAFTS.map((draft) => (
              <Link
                key={draft.id}
                to="/editor"
                className="min-w-[200px] shrink-0 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted"
              >
                <p className="line-clamp-2 text-sm leading-relaxed text-foreground/80">
                  "{truncateText(draft.content, 60)}"
                </p>
                <p className="mt-2 text-xs text-muted-foreground/40">
                  {draft.updatedAt.split("T")[0]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Weekly recap */}
      <div className="border-b border-border px-5 py-5">
        <Link to="/weekly-recap" className="block">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/8 to-transparent p-5">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              📊 지난주 리캡
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-foreground">
                {MOCK_WEEKLY_RECAP.postCount}
              </span>
              <span className="text-sm text-muted-foreground">개의 글 ·</span>
              <span className="text-sm text-muted-foreground">
                총 {MOCK_WEEKLY_RECAP.totalChars.toLocaleString()}자
              </span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground/60">
              가장 많이 Echo된 문장:
            </p>
            <p className="mt-1 font-display text-sm leading-relaxed text-foreground/70 italic">
              "{truncateText(MOCK_WEEKLY_RECAP.topEchoSentence, 60)}"
            </p>
          </div>
        </Link>
      </div>

      {/* Date group */}
      <div className="px-5 pt-5 pb-2">
        <span className="text-xs font-semibold text-muted-foreground/40">
          2026년 3월
        </span>
      </div>

      {/* Post list */}
      <div className="divide-y divide-border px-5">
        {posts.map((post, i) => {
          const sparkType = findSparkType(post.sparkId)
          const isLocked = i >= 4 // Simulate 30+ day old posts
          return (
            <Link
              key={post.id}
              to={isLocked ? "/pro" : `/post/${post.id}`}
              className={`animate-fade-in block py-4 transition-colors ${isLocked ? "opacity-60" : ""}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${SPARK_TAG_COLORS[sparkType]}`}
                >
                  {SPARK_TYPE_LABELS[sparkType]}
                </span>
                <div className="flex items-center gap-2">
                  {isLocked && (
                    <LockIcon className="size-3 text-muted-foreground/30" />
                  )}
                  <span className="text-[10px] text-muted-foreground/30">
                    공개
                  </span>
                </div>
              </div>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isLocked
                    ? "text-foreground/30 blur-[3px]"
                    : "text-foreground/80"
                }`}
              >
                {truncateText(post.content, 100)}
              </p>
              <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground/30">
                <span>{post.createdAt.split("T")[0]}</span>
                <span>·</span>
                <span>
                  반응{" "}
                  {post.reactions.empathy +
                    post.reactions.perspective +
                    post.reactions.heart}
                </span>
                <span>·</span>
                <span>Echo {post.echoCount}</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Locked posts hint */}
      <div className="px-5 py-8 text-center">
        <p className="text-xs text-muted-foreground/30">
          Pro로 전체 기록에 접근할 수 있어요
        </p>
      </div>
    </div>
  )
}
