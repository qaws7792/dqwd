import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { BellIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { SPARKS } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"

const todaySpark = SPARKS[0]

export default function Today() {
  const navigate = useNavigate()
  const { todayWritten, user } = useAppState()
  const [hintOpen, setHintOpen] = useState(false)

  function handleWrite() {
    setState({ currentSparkId: todaySpark.id })
    navigate("/editor")
  }

  return (
    <div className="flex flex-col px-5">
      {/* Header */}
      <div className="flex h-14 items-center justify-between pt-2">
        <span className="font-heading text-base font-bold tracking-[0.12em] text-foreground">
          DRAFT
        </span>
        <Link to="/notifications" className="relative p-2">
          <BellIcon className="size-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 size-2 rounded-full bg-primary" />
        </Link>
      </div>

      {todayWritten ? (
        /* ── Completed state ── */
        <div className="animate-fade-in mt-8">
          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-sm text-ring">
              <span className="text-base">✦</span>
              오늘도 썼어요
            </div>
            <p className="mt-4 font-display text-lg leading-relaxed text-foreground">
              {todaySpark.text}
            </p>
            <div className="mt-4 rounded-xl bg-muted p-3">
              <p className="line-clamp-2 text-sm text-muted-foreground">
                "오늘 아침 눈을 뜨자마자 든 생각은 따뜻한 봄바람이었다..."
              </p>
            </div>
            <Link
              to="/app/archive"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ring"
            >
              내 글 보기 →
            </Link>
          </div>

          {/* Discover prompt */}
          <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-5 text-center">
            <p className="text-sm text-muted-foreground">
              247명이 같은 주제로 썼어요
            </p>
            <Button
              variant="outline"
              className="mt-3 rounded-xl"
              onClick={() => navigate("/app/discover")}
            >
              다른 글 읽기
            </Button>
          </div>

          {/* Tomorrow preview */}
          <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-5 text-center">
            <p className="text-sm text-muted-foreground">
              내일 Spark 주제는
              <br />
              내일 오전 9시에 공개돼요
            </p>
            <p className="mt-2 font-mono text-xs text-primary">17:59:42</p>
          </div>
        </div>
      ) : (
        /* ── Unanswered state ── */
        <div className="mt-4 flex flex-1 flex-col">
          {/* Spark card */}
          <div className="relative mt-4">
            {/* Glow effect */}
            <div className="absolute inset-0 -m-2 rounded-[28px] bg-primary/5 blur-xl" />

            <div className="animate-pulse-glow relative overflow-hidden rounded-3xl border border-border bg-card p-7">
              {/* Spark label */}
              <div className="flex items-center gap-2">
                <span className="text-ring">✦</span>
                <span className="text-xs font-semibold tracking-wider text-ring/70 uppercase">
                  오늘의 Spark
                </span>
              </div>

              {/* Question */}
              <h2 className="mt-5 font-display text-2xl leading-relaxed text-foreground">
                {todaySpark.text}
              </h2>

              {/* Hint toggle */}
              <button
                type="button"
                onClick={() => setHintOpen(!hintOpen)}
                className="mt-5 flex items-center gap-1 text-sm text-muted-foreground/60 transition-colors hover:text-muted-foreground"
              >
                {hintOpen ? "힌트 숨기기" : "힌트 보기"}
                {hintOpen ? (
                  <ChevronUpIcon className="size-3.5" />
                ) : (
                  <ChevronDownIcon className="size-3.5" />
                )}
              </button>

              {/* Hint content */}
              {hintOpen && (
                <div className="animate-fade-in mt-3 rounded-xl bg-muted p-4">
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span>💡</span>
                    {todaySpark.hint}
                  </p>
                </div>
              )}

              {/* Decorative corner */}
              <div className="pointer-events-none absolute -right-8 -bottom-8 size-32 rounded-full bg-primary/5 blur-2xl" />
            </div>
          </div>

          {/* Response count */}
          <p className="mt-5 text-center text-[13px] text-muted-foreground/50">
            지금까지 247명이 응답했어요
          </p>

          {/* Spacer */}
          <div className="flex-1" />

          {/* CTA */}
          <div className="flex flex-col gap-3 pb-4">
            <Button
              size="xl"
              className="w-full rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
              onClick={handleWrite}
            >
              지금 쓰기
            </Button>
            <Link
              to="/editor"
              className="text-center text-sm text-muted-foreground/50 transition-colors hover:text-muted-foreground"
              onClick={() => setState({ currentSparkId: "spark-2" })}
            >
              어제 Spark 보기
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
