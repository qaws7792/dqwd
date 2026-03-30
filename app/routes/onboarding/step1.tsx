import { Link } from "react-router"
import { Button } from "~/components/ui/button"

export default function OnboardingStep1() {
  return (
    <div className="draft-container flex flex-col bg-background px-6 pb-8">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 pt-16">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-secondary" />
        <span className="size-2 rounded-full bg-secondary" />
      </div>

      {/* Illustration - Floating cards */}
      <div className="relative mt-16 flex flex-1 flex-col items-center justify-center">
        <div className="relative h-48 w-full max-w-[300px]">
          {/* Card layers */}
          <div
            className="animate-float absolute top-0 left-4 w-[85%] rounded-2xl border border-border bg-draft-spark-sensory px-5 py-4 font-display text-sm leading-relaxed text-draft-spark-sensory-text"
            style={{ transform: "rotate(-3deg)", animationDelay: "0s" }}
          >
            "오늘 아침 처음 든 생각은 뭐였어?"
          </div>
          <div
            className="animate-float absolute top-16 right-2 w-[80%] rounded-2xl border border-border bg-draft-spark-opinion px-5 py-4 font-display text-sm leading-relaxed text-draft-spark-opinion-text"
            style={{ transform: "rotate(2deg)", animationDelay: "2s" }}
          >
            "요즘 자주 쓰는 말이 있어?"
          </div>
          <div
            className="animate-float absolute bottom-0 left-8 w-[75%] rounded-2xl border border-border bg-draft-spark-recall px-5 py-4 font-display text-sm leading-relaxed text-draft-spark-recall-text"
            style={{ transform: "rotate(-1deg)", animationDelay: "4s" }}
          >
            "어릴 때랑 지금, 뭐가 달라졌어?"
          </div>
        </div>

        {/* Headline */}
        <div className="mt-16 text-center">
          <h1 className="font-heading text-[28px] leading-tight font-bold text-foreground">
            하고 싶은 말,
            <br />
            여기서
          </h1>
          <p className="mt-5 font-display text-base leading-[1.8] text-muted-foreground">
            잘 쓰지 않아도 돼.
            <br />
            완성하지 않아도 돼.
            <br />
            그냥 써봐.
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col gap-3">
        <Button
          size="xl"
          className="w-full rounded-2xl bg-primary text-white hover:bg-primary/90"
          render={<Link to="/onboarding/2" />}
        >
          다음
        </Button>
        <Link
          to="/auth/signup"
          className="text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          이미 계정이 있어요
        </Link>
      </div>
    </div>
  )
}

