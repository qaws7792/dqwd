import { useNavigate } from "react-router"
import { ChevronLeftIcon, ShareIcon } from "lucide-react"
import { MOCK_WEEKLY_RECAP, MOCK_POSTS, getRelativeTime } from "~/lib/mock-data"

export default function WeeklyRecap() {
  const navigate = useNavigate()
  const recap = MOCK_WEEKLY_RECAP

  const myPosts = MOCK_POSTS.filter((p) => !p.anonymous).slice(0, 3)

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate(-1)} className="p-1.5">
            <ChevronLeftIcon className="size-5 text-muted-foreground" />
          </button>
          <h1 className="text-base font-medium text-foreground">
            Weekly Recap
          </h1>
        </div>
        <button type="button" className="p-1.5 text-muted-foreground/40">
          <ShareIcon className="size-4" />
        </button>
      </div>

      <div className="flex-1 px-5 pb-10">
        {/* Hero card */}
        <div className="mt-6 rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-6">
          <p className="text-xs text-ring/70">{recap.weekRange}</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
            이번 주의 기록
          </h2>

          {/* Stats grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-muted p-3.5">
              <p className="font-mono text-2xl font-bold text-ring">
                {recap.totalPosts}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/50">
                작성한 글
              </p>
            </div>
            <div className="rounded-xl bg-muted p-3.5">
              <p className="font-mono text-2xl font-bold text-amber-400">
                {recap.totalEchoes}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/50">
                받은 Echo
              </p>
            </div>
            <div className="rounded-xl bg-muted p-3.5">
              <p className="font-mono text-2xl font-bold text-emerald-400">
                {recap.totalChars.toLocaleString()}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/50">
                총 글자 수
              </p>
            </div>
            <div className="rounded-xl bg-muted p-3.5">
              <p className="font-mono text-2xl font-bold text-rose-400">
                {recap.streak}일
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground/50">
                연속 출석
              </p>
            </div>
          </div>
        </div>

        {/* Most reacted post */}
        {recap.mostReactedPost && (
          <div className="mt-6">
            <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
              가장 많은 반응을 받은 글
            </p>
            <div className="rounded-2xl border border-primary/10 bg-primary/3 p-5">
              <p className="font-display text-sm leading-relaxed text-foreground/80 italic">
                "{recap.mostReactedPost.preview}"
              </p>
              <div className="mt-3 flex gap-3 text-xs">
                <span className="text-ring">
                  ✦ {recap.mostReactedPost.reactions}
                </span>
                <span className="text-amber-400">
                  Echo {recap.mostReactedPost.echoes}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Keywords */}
        <div className="mt-6">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            이번 주 키워드
          </p>
          <div className="flex flex-wrap gap-2">
            {recap.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-lg bg-muted px-3 py-1.5 text-sm text-foreground/70"
              >
                #{keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Highlight */}
        <div className="mt-6">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            하이라이트
          </p>
          <div className="rounded-2xl border border-border bg-muted/50 p-5">
            <p className="font-display text-base leading-relaxed text-foreground">
              {recap.highlight}
            </p>
          </div>
        </div>

        {/* This week's posts */}
        <div className="mt-6">
          <p className="mb-3 text-xs font-medium tracking-widest text-muted-foreground/40 uppercase">
            이번 주 글 목록
          </p>
          <div className="space-y-2">
            {myPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-xl border border-border bg-muted/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/40">
                    {getRelativeTime(post.createdAt)}
                  </span>
                  <div className="flex gap-2 text-xs text-muted-foreground/30">
                    <span>✦ {post.reactions.empathy}</span>
                    <span>Echo {post.echoCount}</span>
                  </div>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/70">
                  {post.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

