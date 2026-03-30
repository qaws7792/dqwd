import { useState } from "react"
import { Link, useNavigate } from "react-router"
import {
  DownloadIcon,
  LockIcon,
  GlobeIcon,
  EyeOffIcon,
  CalendarIcon,
  BarChart3Icon,
} from "lucide-react"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"
import {
  MOCK_POSTS,
  MOCK_DRAFTS,
  MOCK_WEEKLY_RECAP,
  MOCK_MONTHLY_RECAP,
  truncateText,
  SPARK_TYPE_LABELS,
} from "~/lib/mock-data"
import type { Post, SparkType } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"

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
  const navigate = useNavigate()
  const { user, postVisibility } = useAppState()
  const isPro = user?.isPro ?? false
  const [showExport, setShowExport] = useState(false)
  const [showMonthlyRecap, setShowMonthlyRecap] = useState(false)
  const [exportLoading, setExportLoading] = useState(false)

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

  // ARCHIVE-004: 비공개/공개 전환
  function toggleVisibility(postId: string) {
    const current = postVisibility[postId] ?? "public"
    const newVisibility = current === "public" ? "private" : "public"
    setState({
      postVisibility: { ...postVisibility, [postId]: newVisibility },
    })
  }

  // ARCHIVE-005: Pro 내보내기
  function handleExport() {
    if (!isPro) {
      navigate("/pro")
      return
    }
    setExportLoading(true)
    setTimeout(() => {
      setExportLoading(false)
      setShowExport(true)
    }, 1500)
  }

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
            onClick={handleExport}
            className="flex items-center gap-1.5 text-xs text-muted-foreground/50"
          >
            <DownloadIcon className="size-3.5" />
            {!isPro && (
              <Badge variant="outline" size="sm">
                Pro
              </Badge>
            )}
            {isPro && <span>내보내기</span>}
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

      {/* ARCHIVE-006: 월간 리캡 */}
      <div className="border-b border-border px-5 py-5">
        <button
          type="button"
          onClick={() => setShowMonthlyRecap(true)}
          className="block w-full text-left"
        >
          <div className="rounded-2xl border border-ring/10 bg-gradient-to-br from-ring/5 to-transparent p-5">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <CalendarIcon className="size-4 text-ring" />
              3월 월간 리캡
            </p>
            <div className="mt-3 grid grid-cols-3 gap-4">
              <div>
                <p className="text-xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.totalPosts}
                </p>
                <p className="text-[11px] text-muted-foreground/50">
                  작성한 글
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.totalEchoes}
                </p>
                <p className="text-[11px] text-muted-foreground/50">
                  받은 Echo
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.writingStreak}
                </p>
                <p className="text-[11px] text-muted-foreground/50">
                  연속 작성일
                </p>
              </div>
            </div>
          </div>
        </button>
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
          const visibility = postVisibility[post.id] ?? "public"
          return (
            <div
              key={post.id}
              className={`animate-fade-in py-4 transition-colors ${isLocked ? "opacity-60" : ""}`}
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
                  {/* ARCHIVE-004: 비공개/공개 토글 */}
                  {!isLocked && (
                    <button
                      type="button"
                      onClick={() => toggleVisibility(post.id)}
                      className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] transition-colors ${
                        visibility === "public"
                          ? "text-ring/60 hover:bg-ring/10"
                          : "text-muted-foreground/40 hover:bg-muted"
                      }`}
                    >
                      {visibility === "public" ? (
                        <>
                          <GlobeIcon className="size-3" />
                          공개
                        </>
                      ) : (
                        <>
                          <EyeOffIcon className="size-3" />
                          비공개
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
              <Link to={isLocked ? "/pro" : `/post/${post.id}`}>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLocked
                      ? "text-foreground/30 blur-[3px]"
                      : "text-foreground/80"
                  }`}
                >
                  {truncateText(post.content, 100)}
                </p>
              </Link>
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
            </div>
          )
        })}
      </div>

      {/* Locked posts hint */}
      <div className="px-5 py-8 text-center">
        <p className="text-xs text-muted-foreground/30">
          Pro로 전체 기록에 접근할 수 있어요
        </p>
      </div>

      {/* ARCHIVE-005: Pro 내보내기 완료 모달 */}
      {showExport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowExport(false)}
          />
          <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-ring/10">
              <DownloadIcon className="size-6 text-ring" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">
              내보내기 준비 완료
            </h3>
            <p className="mt-2 text-sm text-muted-foreground/60">
              {posts.length}개의 글이 Markdown 파일로 준비되었어요
            </p>
            <Button
              className="mt-6 w-full rounded-xl bg-primary text-white"
              onClick={() => setShowExport(false)}
            >
              확인
            </Button>
          </div>
        </div>
      )}

      {/* ARCHIVE-006: 월간 리캡 상세 모달 */}
      {showMonthlyRecap && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMonthlyRecap(false)}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card p-6 pb-10 md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <div className="flex justify-center">
              <div className="h-1 w-8 rounded-full bg-secondary" />
            </div>
            <h3 className="mt-4 text-center text-lg font-semibold text-foreground">
              <BarChart3Icon className="mr-2 mb-1 inline size-5 text-ring" />
              3월 리캡
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.totalPosts}
                </p>
                <p className="text-xs text-muted-foreground/50">작성한 글</p>
              </div>
              <div className="rounded-xl bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.totalEchoes}
                </p>
                <p className="text-xs text-muted-foreground/50">받은 Echo</p>
              </div>
              <div className="rounded-xl bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.totalReactions}
                </p>
                <p className="text-xs text-muted-foreground/50">받은 반응</p>
              </div>
              <div className="rounded-xl bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {MOCK_MONTHLY_RECAP.writingStreak}
                </p>
                <p className="text-xs text-muted-foreground/50">최장 연속일</p>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-ring/5 p-4">
              <p className="text-xs text-ring/70">가장 많은 Echo를 받은 글</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80 italic">
                "{MOCK_MONTHLY_RECAP.topPost}"
              </p>
            </div>
            <div className="mt-4">
              <p className="text-xs text-muted-foreground/50">자주 쓴 키워드</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {MOCK_MONTHLY_RECAP.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground/70"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
            <Button
              className="mt-6 w-full rounded-xl bg-primary text-white"
              onClick={() => setShowMonthlyRecap(false)}
            >
              닫기
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
