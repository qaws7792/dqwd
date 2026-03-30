import { useState } from "react"
import { useNavigate } from "react-router"
import {
  ChevronLeftIcon,
  CheckIcon,
  SparklesIcon,
  ArchiveIcon,
  PaletteIcon,
  StarIcon,
} from "lucide-react"
import { Button } from "~/components/ui/button"
import { useAppState, setState } from "~/lib/store"

const FEATURES = [
  {
    icon: <ArchiveIcon className="size-5" />,
    title: "무제한 아카이브",
    desc: "365일 모든 글을 영구 보관",
    free: "최근 30일만",
    pro: "전체 보관",
  },
  {
    icon: <PaletteIcon className="size-5" />,
    title: "테마 커스터마이징",
    desc: "에디터 배경, 폰트, 분위기",
    free: "기본 테마",
    pro: "8가지 테마",
  },
  {
    icon: <SparklesIcon className="size-5" />,
    title: "지난 Spark 되돌아보기",
    desc: "과거 Spark에 다시 글쓰기",
    free: "불가",
    pro: "가능",
  },
  {
    icon: <StarIcon className="size-5" />,
    title: "Weekly Recap 상세",
    desc: "감정 분석, 키워드 트렌드",
    free: "기본 요약",
    pro: "상세 분석",
  },
]

export default function Pro() {
  const navigate = useNavigate()
  const { user } = useAppState()
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">(
    "yearly"
  )

  function handleSubscribe() {
    if (user) {
      setState({ user: { ...user, isPro: true } })
    }
    navigate("/app")
  }

  return (
    <div className="draft-container flex min-h-svh flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-xl">
        <button type="button" onClick={() => navigate(-1)} className="p-1.5">
          <ChevronLeftIcon className="size-5 text-muted-foreground" />
        </button>
        <h1 className="text-base font-medium text-foreground">DRAFT Pro</h1>
      </div>

      <div className="flex-1 px-5 pb-10">
        {/* Hero */}
        <div className="pt-8 text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-ring">
            <SparklesIcon className="size-8 text-white" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-foreground">
            더 깊이 쓰고 싶을 때
          </h2>
          <p className="mt-2 text-sm text-muted-foreground/60">
            Pro로 당신의 글쓰기 공간을 확장하세요
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 space-y-3">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="flex gap-4 rounded-2xl border border-border bg-muted/50 p-4"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-ring">
                {feat.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {feat.title}
                </p>
                <p className="text-xs text-muted-foreground/50">{feat.desc}</p>
                <div className="mt-2 flex gap-4 text-xs">
                  <span className="text-muted-foreground/30">
                    무료: {feat.free}
                  </span>
                  <span className="text-ring">Pro: {feat.pro}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-8">
          <h3 className="mb-3 text-center text-sm font-medium text-muted-foreground/60">
            요금제 선택
          </h3>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setSelectedPlan("monthly")}
              className={`flex-1 rounded-2xl border p-4 text-center transition-all ${
                selectedPlan === "monthly"
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-muted/50"
              }`}
            >
              <p className="text-xs text-muted-foreground/50">월간</p>
              <p className="mt-1 text-xl font-bold text-foreground">₩4,900</p>
              <p className="text-xs text-muted-foreground/40">/월</p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlan("yearly")}
              className={`relative flex-1 rounded-2xl border p-4 text-center transition-all ${
                selectedPlan === "yearly"
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-muted/50"
              }`}
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-white">
                40% 할인
              </span>
              <p className="text-xs text-muted-foreground/50">연간</p>
              <p className="mt-1 text-xl font-bold text-foreground">₩2,900</p>
              <p className="text-xs text-muted-foreground/40">/월</p>
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-3">
          <Button
            size="xl"
            className="w-full rounded-2xl bg-gradient-to-r from-primary to-ring text-white shadow-lg shadow-primary/20"
            onClick={handleSubscribe}
          >
            {selectedPlan === "yearly"
              ? "연간 구독 시작하기"
              : "월간 구독 시작하기"}
          </Button>
          <p className="text-center text-[11px] text-muted-foreground/30">
            7일 무료 체험 · 언제든 해지 가능
          </p>
        </div>
      </div>
    </div>
  )
}
