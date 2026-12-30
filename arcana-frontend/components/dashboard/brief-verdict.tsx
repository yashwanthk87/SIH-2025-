import { cn } from "@/lib/utils"
import { AlertTriangle } from "lucide-react"

type VerdictLevel = "supported" | "mixed" | "contested" | "opposed"

const verdictConfig: Record<
  VerdictLevel,
  { label: string; description: string; borderClass: string; recommendation: string }
> = {
  supported: {
    label: "Broadly Supported",
    description: "Proceed with minor amendments",
    borderClass: "border-l-secondary",
    recommendation: "Recommended for advancement with noted modifications",
  },
  mixed: {
    label: "Mixed Reception",
    description: "Balanced support and opposition requiring consideration",
    borderClass: "border-l-accent",
    recommendation: "Further consultation or targeted amendments may be advisable",
  },
  contested: {
    label: "Significantly Contested",
    description: "Notable opposition on specific provisions",
    borderClass: "border-l-destructive/70",
    recommendation: "Proceed with caution—address key concerns before advancement",
  },
  opposed: {
    label: "Broadly Opposed",
    description: "Majority stakeholder opposition",
    borderClass: "border-l-destructive",
    recommendation: "Recommend substantial review before advancement",
  },
}

export function BriefVerdict() {
  const verdictLevel: VerdictLevel = "contested"
  const config = verdictConfig[verdictLevel]
  const hasCriticalAlerts = true
  const criticalAlertCount = 3

  return (
    <section>
      {/* Critical alerts - if present, shown before verdict */}
      {hasCriticalAlerts && (
        <div className="mb-6 p-4 border border-destructive/50 bg-destructive/5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              {criticalAlertCount} items flagged for immediate attention
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Including: Constitutional challenge (2), Litigation threat from industry body (1)
            </p>
          </div>
        </div>
      )}

      {/* The Verdict */}
      <div className={cn("border-l-4 pl-6 py-2", config.borderClass)}>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Overall Assessment</p>
        <h2 className="text-2xl font-semibold text-foreground">{config.label}</h2>
        <p className="text-sm text-muted-foreground mt-1">{config.description}</p>
        <p className="text-sm text-foreground mt-3 font-medium">{config.recommendation}</p>
      </div>

      {/* The number that matters */}
      <div className="mt-6 flex items-baseline gap-8">
        <div>
          <p className="text-4xl font-mono font-semibold text-foreground">4,847</p>
          <p className="text-sm text-muted-foreground">total submissions received</p>
        </div>
        <div className="h-10 w-px bg-border" />
        <div>
          <p className="text-2xl font-mono text-foreground">1,203</p>
          <p className="text-sm text-muted-foreground">unique stakeholders</p>
        </div>
        <div className="h-10 w-px bg-border" />
        <div>
          <p className="text-2xl font-mono text-foreground">
            38% <span className="text-secondary text-lg">support</span> / 47%{" "}
            <span className="text-destructive text-lg">oppose</span>
          </p>
          <p className="text-sm text-muted-foreground">sentiment distribution (15% neutral)</p>
        </div>
      </div>
    </section>
  )
}
