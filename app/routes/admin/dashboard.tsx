import { ADMIN_SPARKS, ADMIN_REPORTS, MOCK_POSTS } from "~/lib/mock-data"

const STATS = [
  {
    label: "오늘 응답",
    value: "247",
    change: "+12%",
    changeDir: "up" as const,
    color: "text-ring",
  },
  {
    label: "일간 활성",
    value: "1,842",
    change: "+5%",
    changeDir: "up" as const,
    color: "text-emerald-400",
  },
  {
    label: "신규 가입",
    value: "89",
    change: "-3%",
    changeDir: "down" as const,
    color: "text-amber-400",
  },
  {
    label: "미처리 신고",
    value: ADMIN_REPORTS.filter(
      (r) => r.status === "pending"
    ).length.toString(),
    change: "",
    changeDir: "up" as const,
    color: "text-red-400",
  },
]

export default function AdminDashboard() {
  const todaySpark = ADMIN_SPARKS.find((s) => s.status === "published")
  const pendingReports = ADMIN_REPORTS.filter((r) => r.status === "pending")
  const recentPosts = MOCK_POSTS.slice(0, 5)

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="font-heading text-2xl font-bold text-foreground">
          대시보드
        </h1>
        <p className="mt-1 text-sm text-muted-foreground/50">
          DRAFT 서비스 현황을 한눈에 확인하세요
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-muted/50 p-5"
          >
            <p className="text-xs text-muted-foreground/50">{stat.label}</p>
            <div className="mt-2 flex items-end gap-2">
              <p className={`font-mono text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
              {stat.change && (
                <span
                  className={`mb-1 text-xs ${
                    stat.changeDir === "up"
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {stat.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Today's Spark */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:mt-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-sm font-medium text-muted-foreground/60">
            오늘의 Spark
          </h2>
          {todaySpark ? (
            <div className="rounded-2xl border border-primary/10 bg-primary/3 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-ring">
                  {todaySpark.type}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-400">
                  발행됨
                </span>
              </div>
              <p className="mt-3 font-display text-lg text-foreground">
                {todaySpark.text}
              </p>
              <p className="mt-2 text-xs text-muted-foreground/40">
                힌트: {todaySpark.hint}
              </p>
            </div>
          ) : (
            <div className="flex h-32 items-center justify-center rounded-2xl border border-red-500/10 bg-red-500/3">
              <p className="text-sm text-red-400">
                오늘의 Spark가 설정되지 않았습니다
              </p>
            </div>
          )}
        </div>

        {/* Pending reports */}
        <div>
          <h2 className="mb-4 text-sm font-medium text-muted-foreground/60">
            미처리 신고 ({pendingReports.length})
          </h2>
          <div className="space-y-2">
            {pendingReports.slice(0, 3).map((report) => (
              <div
                key={report.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3"
              >
                <div className="flex size-8 items-center justify-center rounded-lg bg-red-500/10">
                  <span className="text-xs">🚩</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">{report.reason}</p>
                  <p className="text-xs text-muted-foreground/30">
                    {report.reportedBy} 신고
                  </p>
                </div>
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-400">
                  대기중
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-8">
        <h2 className="mb-4 text-sm font-medium text-muted-foreground/60">
          최근 글
        </h2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground/50">
                  작성자
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground/50">
                  내용
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground/50">
                  반응
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground/50">
                  Echo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentPosts.map((post) => (
                <tr key={post.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">
                      {post.anonymous ? "익명" : post.author}
                    </span>
                  </td>
                  <td className="max-w-xs truncate px-4 py-3 text-sm text-muted-foreground/70">
                    {post.content.slice(0, 80)}...
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-muted-foreground/50">
                      {post.reactions.empathy +
                        post.reactions.perspective +
                        post.reactions.heart}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-muted-foreground/50">
                      {post.echoCount}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
