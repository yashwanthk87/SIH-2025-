import { AlertCircle } from "lucide-react"

export function BriefCaution() {
  const cautionPoints = [
    {
      label: "Section 14(2) Timeline",
      detail: "73% negative sentiment; universal industry opposition. Amendment 14-A under consideration.",
      risk: "high" as const,
    },
    {
      label: "Constitutional Challenge Risk",
      detail: "3 formal constitutional objections filed by legal bodies; AG review recommended.",
      risk: "critical" as const,
    },
    {
      label: "MSME Penalty Concerns",
      detail: "60% of small business submissions cite penalty provisions as disproportionate.",
      risk: "medium" as const,
    },
    {
      label: "Coordinated Campaign Detected",
      detail: "847 near-identical submissions identified; weight accordingly in assessment.",
      risk: "low" as const,
    },
  ]

  const riskStyles = {
    critical: "text-destructive",
    high: "text-destructive/80",
    medium: "text-accent",
    low: "text-muted-foreground",
  }

  return (
    <section className="p-8">
      <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-destructive" />
        Requires Attention
      </h3>
      <ul className="space-y-3">
        {cautionPoints.map((point, i) => (
          <li key={i} className="text-sm">
            <div className="flex items-center justify-between">
              <p className="text-foreground font-medium">{point.label}</p>
              <span className={`text-xs uppercase ${riskStyles[point.risk]}`}>{point.risk}</span>
            </div>
            <p className="text-muted-foreground text-xs mt-0.5">{point.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
