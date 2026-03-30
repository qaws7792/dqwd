import { useState } from "react"
import { Link, useNavigate } from "react-router"
import {
  BellIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  BookmarkIcon,
  CalendarIcon,
  LockIcon,
} from "lucide-react"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { SPARKS } from "~/lib/mock-data"
import { useAppState, setState } from "~/lib/store"

const todaySpark = SPARKS[0]

export default function Today() {
  const navigate = useNavigate()
  const { todayWritten, user, savedSparks } = useAppState()
  const isPro = user?.isPro ?? false
  const [hintOpen, setHintOpen] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const isSaved = savedSparks.includes(todaySpark.id)

  function handleWrite() {
    setState({ currentSparkId: todaySpark.id })
    navigate("/editor")
  }

  // SPARK-007: 주제 저장 (Pro)
  function handleSaveSpark() {
    if (!isPro) {
      navigate("/pro")
      return
    }
    if (isSaved) {
      setState({
        savedSparks: savedSparks.filter((id) => id !== todaySpark.id),
      })
    } else {
      setState({ savedSparks: [...savedSparks, todaySpark.id] })
    }
  }

  return (
    <div className="flex flex-col px-5">
      {/* Header */}
      <div className="flex h-14 items-center justify-between pt-2">
        <span className="font-heading text-base font-bold tracking-[0.12em] text-foreground">
          DRAFT
        </span>
        <div className="flex items-center gap-2">
          {/* SPARK-008: 과거 Spark 달력 보기 */}
          <button
            type="button"
            onClick={() => setShowCalendar(true)}
            className="relative p-2 text-muted-foreground"
          >
            <CalendarIcon className="size-5" />
          </button>
          <Link to="/notifications" className="relative p-2">
            <BellIcon className="size-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 size-2 rounded-full bg-primary" />
          </Link>
        </div>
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
              {/* Spark label + save */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-ring">✦</span>
                  <span className="text-xs font-semibold tracking-wider text-ring/70 uppercase">
                    오늘의 Spark
                  </span>
                </div>
                {/* SPARK-007: 주제 저장 버튼 */}
                <button
                  type="button"
                  onClick={handleSaveSpark}
                  className={`flex items-center gap-1 rounded-lg p-1.5 transition-colors ${
                    isSaved
                      ? "text-ring"
                      : "text-muted-foreground/30 hover:text-ring"
                  }`}
                >
                  <BookmarkIcon
                    className={`size-4 ${isSaved ? "fill-ring" : ""}`}
                  />
                  {!isPro && (
                    <Badge variant="outline" size="sm" className="text-[8px]">
                      Pro
                    </Badge>
                  )}
                </button>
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
              className="w-full rounded-2xl shadow-lg shadow-primary/20"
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

      {/* SPARK-008: 과거 Spark 아카이브 달력 모달 */}
      {showCalendar && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCalendar(false)}
          />
          <div className="animate-slide-up relative w-full max-w-120 rounded-t-3xl border-t border-border bg-card p-6 pb-10 md:mt-auto md:mb-auto md:rounded-3xl md:border">
            <div className="flex justify-center">
              <div className="h-1 w-8 rounded-full bg-secondary" />
            </div>
            <h3 className="mt-4 text-center text-base font-semibold text-foreground">
              과거 Spark 아카이브
            </h3>
            {/* Mock calendar grid */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-center gap-2 text-sm text-foreground">
                <span>2026년 3월</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
                  <span key={d} className="py-1 text-muted-foreground/40">
                    {d}
                  </span>
                ))}
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1
                  const hasSpark = day <= 30 // All days have sparks
                  const isToday = day === 31
                  const sparkForDay = SPARKS[i % SPARKS.length]
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        if (hasSpark && !isToday) {
                          setState({ currentSparkId: sparkForDay.id })
                          setShowCalendar(false)
                          navigate("/editor")
                        }
                      }}
                      className={`rounded-lg py-2 text-xs transition-colors ${
                        isToday
                          ? "bg-primary font-bold text-white"
                          : hasSpark
                            ? "text-foreground hover:bg-muted"
                            : "text-muted-foreground/20"
                      }`}
                    >
                      {day}
                      {hasSpark && !isToday && (
                        <span className="mt-0.5 block text-[6px] text-ring">
                          ●
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
            {/* Past sparks list */}
            <div className="mt-6 space-y-2">
              {SPARKS.slice(1, 4).map((spark, i) => (
                <button
                  key={spark.id}
                  type="button"
                  onClick={() => {
                    setState({ currentSparkId: spark.id })
                    setShowCalendar(false)
                    navigate("/editor")
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted"
                >
                  <span className="text-xs text-muted-foreground/40">
                    3/{28 - i}
                  </span>
                  <p className="flex-1 text-sm text-foreground/80">
                    {spark.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
