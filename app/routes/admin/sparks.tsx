import { useState } from "react"
import { PlusIcon, EditIcon, TrashIcon, AlertTriangleIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { ADMIN_SPARKS } from "~/lib/mock-data"
import type { AdminSpark } from "~/lib/mock-data"

const SPARK_TYPE_COLORS: Record<string, string> = {
  sensory: "bg-blue-500/10 text-blue-400",
  opinion: "bg-rose-500/10 text-rose-400",
  recall: "bg-amber-500/10 text-amber-400",
  action: "bg-emerald-500/10 text-emerald-400",
  random: "bg-purple-500/10 text-purple-400",
}

const STATUS_COLORS: Record<string, string> = {
  published: "bg-emerald-500/10 text-emerald-400",
  scheduled: "bg-blue-500/10 text-blue-400",
  draft: "bg-muted text-muted-foreground/50",
}

const STATUS_LABELS: Record<string, string> = {
  published: "발행됨",
  scheduled: "예약됨",
  draft: "초안",
}

export default function AdminSparks() {
  const [sparks, setSparks] = useState<AdminSpark[]>(ADMIN_SPARKS)
  const [showEditor, setShowEditor] = useState(false)
  const [editingSpark, setEditingSpark] = useState<AdminSpark | null>(null)

  // Check for days without scheduled sparks (simplified)
  const hasGap = sparks.filter((s) => s.status === "scheduled").length < 3

  // SPARK-010: 7일 이내 빈 날짜 경고
  const scheduledDates = sparks
    .filter((s) => s.status === "scheduled" || s.status === "published")
    .map((s) => s.date)
    .sort()
  const gapDays: string[] = []
  if (scheduledDates.length >= 2) {
    for (let i = 0; i < scheduledDates.length - 1; i++) {
      const d1 = new Date(scheduledDates[i])
      const d2 = new Date(scheduledDates[i + 1])
      const diff = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)
      if (diff > 1) {
        for (let d = 1; d < diff; d++) {
          const missing = new Date(d1)
          missing.setDate(missing.getDate() + d)
          gapDays.push(missing.toISOString().split("T")[0])
        }
      }
    }
  }

  // SPARK-011: 같은 유형 3일 연속 사용 경고
  const sortedSparks = [...sparks]
    .filter((s) => s.status === "scheduled" || s.status === "published")
    .sort((a, b) => a.date.localeCompare(b.date))
  const consecutiveWarnings: string[] = []
  for (let i = 0; i < sortedSparks.length - 2; i++) {
    if (
      sortedSparks[i].type === sortedSparks[i + 1].type &&
      sortedSparks[i + 1].type === sortedSparks[i + 2].type
    ) {
      const type = sortedSparks[i].type
      if (!consecutiveWarnings.includes(type)) {
        consecutiveWarnings.push(type)
      }
    }
  }

  function handleDelete(id: string) {
    setSparks(sparks.filter((s) => s.id !== id))
  }

  function handleEdit(spark: AdminSpark) {
    setEditingSpark(spark)
    setShowEditor(true)
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Spark 관리
          </h1>
          <p className="mt-1 text-sm text-muted-foreground/50">
            일일 Spark 질문을 생성하고 관리하세요
          </p>
        </div>
        <Button
          className="rounded-xl"
          onClick={() => {
            setEditingSpark(null)
            setShowEditor(true)
          }}
        >
          <PlusIcon className="mr-1.5 size-4" />새 Spark
        </Button>
      </div>

      {/* Warning banner - 예약 부족 */}
      {hasGap && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <AlertTriangleIcon className="size-5 text-amber-400" />
          <div>
            <p className="text-sm font-medium text-amber-300">
              예약된 Spark가 부족합니다
            </p>
            <p className="text-xs text-amber-400/60">
              최소 3일 이상의 Spark를 미리 예약해두세요
            </p>
          </div>
        </div>
      )}

      {/* SPARK-010: 7일 이내 빈 날짜 경고 */}
      {gapDays.length > 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <AlertTriangleIcon className="size-5 text-red-400" />
          <div>
            <p className="text-sm font-medium text-red-300">
              Spark가 없는 날짜가 있습니다
            </p>
            <p className="text-xs text-red-400/60">
              비어있는 날짜: {gapDays.slice(0, 5).join(", ")}
              {gapDays.length > 5 && ` 외 ${gapDays.length - 5}일`}
            </p>
          </div>
        </div>
      )}

      {/* SPARK-011: 같은 유형 3일 연속 경고 */}
      {consecutiveWarnings.length > 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
          <AlertTriangleIcon className="size-5 text-orange-400" />
          <div>
            <p className="text-sm font-medium text-orange-300">
              같은 유형 3일 연속 사용
            </p>
            <p className="text-xs text-orange-400/60">
              {consecutiveWarnings.map((t) => `"${t}"`).join(", ")} 유형이 3일
              이상 연속 배치되어 있어요. 다양성을 위해 변경을 권장합니다.
            </p>
          </div>
        </div>
      )}

      {/* Calendar-style list */}
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                날짜
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                질문
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                유형
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                상태
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                응답
              </th>
              <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground/50">
                관리
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sparks.map((spark) => (
              <tr key={spark.id} className="group hover:bg-muted/50">
                <td className="px-5 py-4">
                  <span className="font-mono text-sm text-foreground/70">
                    {spark.date}
                  </span>
                </td>
                <td className="max-w-sm px-5 py-4">
                  <p className="text-sm text-foreground">{spark.text}</p>
                  {spark.hint && (
                    <p className="mt-0.5 text-xs text-muted-foreground/30">
                      힌트: {spark.hint}
                    </p>
                  )}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs ${
                      SPARK_TYPE_COLORS[spark.type] ??
                      "bg-muted text-muted-foreground"
                    }`}
                  >
                    {spark.type}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs ${
                      STATUS_COLORS[spark.status]
                    }`}
                  >
                    {STATUS_LABELS[spark.status]}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className="font-mono text-sm text-muted-foreground/50">
                    {spark.responseCount ?? "—"}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => handleEdit(spark)}
                      className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-muted hover:text-foreground"
                    >
                      <EditIcon className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(spark.id)}
                      className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <TrashIcon className="size-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Spark editor modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowEditor(false)}
          />
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-foreground">
              {editingSpark ? "Spark 수정" : "새 Spark 만들기"}
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-xs text-muted-foreground/50">질문</label>
                <textarea
                  defaultValue={editingSpark?.text ?? ""}
                  className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/30 focus:border-ring/50"
                  rows={3}
                  placeholder="오늘의 Spark 질문을 입력하세요"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground/50">힌트</label>
                <input
                  defaultValue={editingSpark?.hint ?? ""}
                  className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/30 focus:border-ring/50"
                  placeholder="힌트 (선택)"
                />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground/50">
                    유형
                  </label>
                  <select className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none">
                    <option>sensory</option>
                    <option>opinion</option>
                    <option>recall</option>
                    <option>action</option>
                    <option>random</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground/50">
                    날짜
                  </label>
                  <input
                    type="date"
                    defaultValue={editingSpark?.date ?? ""}
                    className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="outline"
                className="rounded-xl"
                onClick={() => setShowEditor(false)}
              >
                취소
              </Button>
              <Button
                className="rounded-xl bg-primary text-white"
                onClick={() => setShowEditor(false)}
              >
                {editingSpark ? "수정" : "저장"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
