const metrics = [
  { label: "Today revenue", value: "$18,240", detail: "+12.4% vs yesterday" },
  { label: "Open orders", value: "43", detail: "8 need review" },
  { label: "Fulfillment SLA", value: "98.2%", detail: "On target this week" },
]

const tasks = [
  "Approve 3 priority wholesale orders",
  "Review delayed shipments for East region",
  "Confirm May inventory transfer with warehouse",
]

export function DashboardPage() {
  return (
    <section className="page">
      <div className="content-panel">
        <p className="eyebrow">Dashboard</p>
        <h1>Operations overview</h1>
        <p className="lead">
          A typical authenticated route. Reloading <code>/dashboard</code> in production
          should still work because Cloudflare falls back to the SPA entry first.
        </p>
      </div>

      <div className="stats-grid">
        {metrics.map((metric) => (
          <article className="stat-card" key={metric.label}>
            <p className="stat-label">{metric.label}</p>
            <p className="stat-value">{metric.value}</p>
            <p>{metric.detail}</p>
          </article>
        ))}
      </div>

      <div className="info-grid single-wide-right">
        <article className="info-card">
          <h2>Priority queue</h2>
          <div className="checklist compact-list">
            {tasks.map((task) => (
              <div className="check-item" key={task}>
                {task}
              </div>
            ))}
          </div>
        </article>
        <article className="info-card">
          <h2>Route sanity check</h2>
          <p>
            This page is intentionally separate from the marketing homepage so you can
            test both public and signed-in style URLs with the same router setup.
          </p>
        </article>
      </div>
    </section>
  )
}