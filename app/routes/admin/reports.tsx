import { useState } from "react"
import { CheckIcon, XIcon, EyeIcon, SendIcon } from "lucide-react"
import { Button } from "~/components/ui/button"
import { ADMIN_REPORTS, getRelativeTime } from "~/lib/mock-data"
import type { AdminReport } from "~/lib/mock-data"

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-400",
  resolved: "bg-emerald-500/10 text-emerald-400",
  dismissed: "bg-muted text-muted-foreground/50",
}

const STATUS_LABELS: Record<string, string> = {
  pending: "대기중",
  resolved: "처리됨",
  dismissed: "기각",
}

const REASON_LABELS: Record<string, string> = {
  spam: "스팸/광고",
  hate: "혐오 표현",
  inappropriate: "부적절한 콘텐츠",
  copyright: "저작권 침해",
  other: "기타",
}

export default function AdminReports() {
  const [reports, setReports] = useState<AdminReport[]>(ADMIN_REPORTS)
  const [filter, setFilter] = useState<
    "all" | "pending" | "resolved" | "dismissed"
  >("all")
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null)
  const [deleteReason, setDeleteReason] = useState("")
  const [showNotifSent, setShowNotifSent] = useState(false)

  const filteredReports =
    filter === "all" ? reports : reports.filter((r) => r.status === filter)

  function handleResolve(id: string) {
    setReports(
      reports.map((r) =>
        r.id === id ? { ...r, status: "resolved" as const } : r
      )
    )
    setSelectedReport(null)
  }

  function handleDismiss(id: string) {
    setReports(
      reports.map((r) =>
        r.id === id ? { ...r, status: "dismissed" as const } : r
      )
    )
    setSelectedReport(null)
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="font-heading text-2xl font-bold text-foreground">
          신고 관리
        </h1>
        <p className="mt-1 text-sm text-muted-foreground/50">
          사용자 신고를 검토하고 처리하세요
        </p>
      </div>

      {/* Filter tabs */}
      <div className="mb-6 flex gap-2">
        {(
          [
            ["all", "전체"],
            ["pending", "대기중"],
            ["resolved", "처리됨"],
            ["dismissed", "기각"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-lg px-3.5 py-1.5 text-sm transition-colors ${
              filter === key
                ? "bg-primary text-white"
                : "text-muted-foreground/50 hover:bg-muted"
            }`}
          >
            {label}
            {key === "pending" && (
              <span className="ml-1.5 font-mono">
                ({reports.filter((r) => r.status === "pending").length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Reports list */}
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                신고 사유
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                대상 글
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                신고자
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                날짜
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground/50">
                상태
              </th>
              <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground/50">
                관리
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredReports.map((report) => (
              <tr key={report.id} className="group hover:bg-muted/50">
                <td className="px-5 py-4">
                  <span className="text-sm text-foreground">
                    {REASON_LABELS[report.reason] ?? report.reason}
                  </span>
                </td>
                <td className="max-w-[16rem] truncate px-5 py-4 text-sm text-muted-foreground/60">
                  {report.targetContent}
                </td>
                <td className="px-5 py-4 text-sm text-muted-foreground/50">
                  {report.reportedBy}
                </td>
                <td className="px-5 py-4">
                  <span className="text-xs text-muted-foreground/40">
                    {getRelativeTime(report.createdAt)}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs ${
                      STATUS_STYLES[report.status]
                    }`}
                  >
                    {STATUS_LABELS[report.status]}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setSelectedReport(report)}
                      className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-muted hover:text-foreground"
                    >
                      <EyeIcon className="size-3.5" />
                    </button>
                    {report.status === "pending" && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleResolve(report.id)}
                          className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <CheckIcon className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDismiss(report.id)}
                          className="rounded-lg p-1.5 text-muted-foreground/40 hover:bg-red-500/10 hover:text-red-400"
                        >
                          <XIcon className="size-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedReport(null)}
          />
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                신고 상세
              </h3>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="p-1 text-muted-foreground/40"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground/40">신고 사유</p>
                <p className="mt-1 text-sm text-foreground">
                  {REASON_LABELS[selectedReport.reason] ??
                    selectedReport.reason}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground/40">대상 글</p>
                <div className="mt-1 rounded-xl border border-border bg-muted/50 p-3">
                  <p className="text-sm text-foreground/80">
                    {selectedReport.targetContent}
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div>
                  <p className="text-xs text-muted-foreground/40">신고자</p>
                  <p className="mt-1 text-sm text-foreground">
                    {selectedReport.reportedBy}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/40">
                    대상 작성자
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {selectedReport.targetAuthor}
                  </p>
                </div>
              </div>
            </div>

            {selectedReport.status === "pending" && (
              <div className="mt-6 space-y-4">
                {/* ADMIN-005: 삭제 시 사유 알림 */}
                <div>
                  <label className="text-xs text-muted-foreground/40">
                    삭제/숨김 사유 (작성자에게 알림 전송)
                  </label>
                  <textarea
                    value={deleteReason}
                    onChange={(e) => setDeleteReason(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/30 focus:border-ring/50"
                    rows={2}
                    placeholder="글이 커뮤니티 가이드라인을 위반하여 숨김 처리되었습니다."
                  />
                </div>

                {showNotifSent && (
                  <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400">
                    <SendIcon className="size-3.5" />
                    작성자({selectedReport.targetAuthor})에게 사유 알림이
                    전송되었습니다
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    className="rounded-xl"
                    onClick={() => {
                      handleDismiss(selectedReport.id)
                      setDeleteReason("")
                      setShowNotifSent(false)
                    }}
                  >
                    기각
                  </Button>
                  <Button
                    variant="destructive"
                    className="rounded-xl"
                    onClick={() => {
                      // Mock: send notification to author with reason
                      setShowNotifSent(true)
                      setTimeout(() => {
                        handleResolve(selectedReport.id)
                        setDeleteReason("")
                        setShowNotifSent(false)
                      }, 1500)
                    }}
                  >
                    글 숨김 처리 + 알림
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
