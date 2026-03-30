import { useState } from "react"
import { useNavigate } from "react-router"
import { Button } from "~/components/ui/button"
import { SPARKS, SPARK_TYPE_LABELS } from "~/lib/mock-data"
import { setState } from "~/lib/store"

const EXAMPLE_SPARKS = SPARKS.slice(0, 3)

const SPARK_COLORS: Record<string, { bg: string; text: string }> = {
  sensory: { bg: "bg-draft-spark-sensory", text: "text-draft-spark-sensory-text" },
  opinion: { bg: "bg-draft-spark-opinion", text: "text-draft-spark-opinion-text" },
  recall: { bg: "bg-draft-spark-recall", text: "text-draft-spark-recall-text" },
}

export default function OnboardingStep3() {
  const navigate = useNavigate()
  const [activeCard, setActiveCard] = useState(0)

  function handleStart() {
    setState({
      isLoggedIn: true,
      hasCompletedOnboarding: true,
    })
    navigate("/editor", { replace: true })
  }

  return (
    <div className="draft-container flex flex-col bg-background px-6 pb-8">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 pt-16">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-primary" />
      </div>

      {/* Content */}
      <div className="mt-12 flex flex-1 flex-col">
        <h1 className="font-heading text-[26px] font-bold text-foreground">
          이런 주제들이
          <br />
          매일 올라와요
        </h1>

        {/* Spark cards carousel */}
        <div className="mt-10 flex flex-col gap-4">
          {EXAMPLE_SPARKS.map((spark, i) => {
            const color = SPARK_COLORS[spark.type]
            const isActive = activeCard === i
            return (
              <button
                key={spark.id}
                type="button"
                onClick={() => setActiveCard(i)}
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? `${color.bg} border-border shadow-lg`
                    : "border-border bg-muted/50 opacity-60"
                }`}
              >
                <span
                  className={`inline-block rounded-lg px-2 py-0.5 text-xs font-medium ${
                    isActive
                      ? `${color.text} bg-input`
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {SPARK_TYPE_LABELS[spark.type]}
                </span>
                <p
                  className={`mt-3 font-display text-lg leading-relaxed ${
                    isActive ? color.text : "text-muted-foreground"
                  }`}
                >
                  {spark.text}
                </p>
              </button>
            )
          })}
        </div>

        {/* Page indicator */}
        <div className="mt-6 flex justify-center gap-1.5">
          {EXAMPLE_SPARKS.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeCard === i ? "w-6 bg-primary" : "w-1.5 bg-secondary"
              }`}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          매일 오전 9시에 새 주제가 공개돼요
        </p>
      </div>

      {/* Bottom CTA */}
      <Button
        size="xl"
        className="w-full rounded-2xl bg-primary text-white hover:bg-primary/90"
        onClick={handleStart}
      >
        오늘 Spark 쓰러 가기
      </Button>
    </div>
  )
}

