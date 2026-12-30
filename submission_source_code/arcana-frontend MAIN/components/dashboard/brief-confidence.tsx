import { CheckCircle2 } from "lucide-react"

export function BriefConfidence() {
  const confidencePoints = [
    {
      label: "Submission Volume",
      detail: "4,847 submissions exceeds benchmark for similar legislation (avg. 2,100)",
    },
    {
      label: "Stakeholder Diversity",
      detail: "Representation across all stakeholder categories; no single-interest dominance",
    },
    {
      label: "Geographic Coverage",
      detail: "Submissions received from 28 states and 6 UTs",
    },
    {
      label: "Consumer Protection Provisions",
      detail: "Sections 42-47 received 72% positive sentiment; proceed without modification",
    },
    {
      label: "Analysis Completeness",
      detail: "100% of submissions processed and categorized; no pending items",
    },
  ]

  return (
    <section className="p-8">
      <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-secondary" />
        Supports Confidence
      </h3>
      <ul className="space-y-3">
        {confidencePoints.map((point, i) => (
          <li key={i} className="text-sm">
            <p className="text-foreground font-medium">{point.label}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{point.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
