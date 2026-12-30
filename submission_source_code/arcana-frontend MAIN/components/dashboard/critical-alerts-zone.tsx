"use client"

import { AlertTriangle, Scale, Users, MessageSquareWarning, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRealtimeSimulation } from "@/hooks/use-realtime-simulation"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ALL_SUBMISSIONS, CLUSTERS } from "@/lib/mock-data"

const alertIcons = {
  legal: Scale,
  stakeholder: Users,
  campaign: MessageSquareWarning,
}

const alertLabels = {
  legal: "Legal Risk",
  stakeholder: "Key Stakeholder",
  campaign: "Campaign",
}

export function CriticalAlertsZone() {
  const { alerts, acknowledgeAlert, formatTimestamp, data } = useRealtimeSimulation()

  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length
  const hasUnacknowledged = unacknowledgedCount > 0
  const hasNewAlerts = alerts.some((a) => a.isNew)

  return (
    <div
      className={cn(
        "border bg-card p-4 transition-all",
        hasUnacknowledged ? "border-destructive/50" : "border-border",
        hasNewAlerts && "ring-1 ring-destructive/30 animate-pulse",
      )}
    >
      {/* Header with count */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className={cn("w-4 h-4", hasUnacknowledged ? "text-destructive" : "text-muted-foreground")} />
          <h2 className="text-sm font-medium uppercase tracking-wider">Critical Alerts</h2>
        </div>
        {hasUnacknowledged && (
          <span className="text-xs font-mono bg-destructive/20 text-destructive px-2 py-0.5 flex items-center gap-1">
            {hasNewAlerts && <Sparkles className="w-3 h-3" />}
            {unacknowledgedCount} NEW
          </span>
        )}
      </div>

      {/* Alert list */}
      {alerts.length > 0 ? (
        <div className="space-y-2">
          {alerts.map((alert) => {
            const Icon = alertIcons[alert.type]
            // Mock filtered items for this alert
            const filteredItems = ALL_SUBMISSIONS.slice(0, 15);

            return (
              <Dialog key={alert.id}>
                <DialogTrigger asChild>
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className={cn(
                      "w-full text-left p-3 border transition-all",
                      "hover:bg-muted/50",
                      alert.acknowledged ? "border-border bg-transparent" : "border-destructive/30 bg-destructive/5",
                      alert.isNew && "ring-1 ring-destructive/50 animate-pulse",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <Icon
                        className={cn(
                          "w-4 h-4 mt-0.5 flex-shrink-0",
                          alert.acknowledged ? "text-muted-foreground" : "text-destructive",
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground uppercase">{alertLabels[alert.type]}</span>
                            {alert.isNew && (
                              <span className="text-xs bg-destructive/20 text-destructive px-1.5 py-0.5">NEW</span>
                            )}
                          </div>
                          <span className="text-xs font-mono text-foreground">
                            {alert.count} item{alert.count !== 1 ? "s" : ""}
                          </span>
                        </div>
                        <p className="text-sm text-foreground mt-1 truncate">{alert.title}</p>
                      </div>
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
                  <DialogHeader className="px-6 py-4 border-b flex-shrink-0">
                    <DialogTitle className="flex items-center gap-2 text-xl">
                      <Icon className="w-6 h-6 text-destructive" />
                      {alert.title}
                    </DialogTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      The following submissions have been flagged for this specific risk pattern.
                      Review is recommended before proceeding to Cabinet Note generation.
                    </p>
                  </DialogHeader>
                  <div className="flex-1 min-h-0 overflow-hidden flex flex-col p-6">
                    <div className="border rounded-md flex-1 flex flex-col overflow-hidden">
                      <div className="bg-muted px-4 py-3 border-b text-xs font-semibold uppercase text-muted-foreground grid grid-cols-[80px_1fr_1.5fr_1fr_80px] gap-4 sticky top-0">
                        <div>ID</div>
                        <div>Policy / Topic</div>
                        <div>Source Content</div>
                        <div>Risk Rationale</div>
                        <div className="text-right">Score</div>
                      </div>
                      <ScrollArea className="flex-1">
                        {filteredItems.map(item => (
                          <div key={item.id} className="px-4 py-3 border-b last:border-0 grid grid-cols-[80px_1fr_1.5fr_1fr_80px] gap-4 text-sm hover:bg-muted/30 items-start group transition-colors">
                            <div className="font-mono text-xs text-muted-foreground pt-1">{item.id}</div>

                            <div className="pt-1">
                              <div className="font-medium text-xs leading-snug">
                                {CLUSTERS[item.clusterId as keyof typeof CLUSTERS] || "General Policy"}
                              </div>
                              <div className="text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
                                Clause Ref: {item.clusterId.substring(0, 3).toUpperCase()}-{Math.floor(Math.random() * 90) + 10}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-xs">{item.stakeholderType}</span>
                                <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 bg-secondary rounded-full">{item.source}</span>
                              </div>
                              <div className="text-muted-foreground text-xs leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                                "{item.text}"
                              </div>
                            </div>

                            <div className="pt-1">
                              {item.sentiment === 'critical' && (
                                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-xs border border-red-100 dark:border-red-900/50">
                                  <AlertTriangle className="w-3 h-3" />
                                  <span>Extreme Negative Sentiment</span>
                                </div>
                              )}
                              {item.impactScore > 80 && item.sentiment !== 'critical' && (
                                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-xs border border-orange-100 dark:border-orange-900/50">
                                  <Sparkles className="w-3 h-3" />
                                  <span>High Impact Potential</span>
                                </div>
                              )}
                              {item.status === 'flagged' && (
                                <div className="mt-1 text-[10px] text-muted-foreground">
                                  • Flagged by Safety Filter
                                </div>
                              )}
                            </div>

                            <div className="text-right font-mono text-xs pt-1">
                              <span className={cn(
                                "px-2 py-1 rounded font-bold",
                                item.impactScore > 80 ? "bg-destructive/10 text-destructive" : "bg-secondary/10 text-secondary"
                              )}>
                                {item.impactScore}
                              </span>
                            </div>
                          </div>
                        ))}
                      </ScrollArea>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )
          })}
        </div>
      ) : (
        <div className="py-6 text-center">
          <p className="text-sm text-muted-foreground">No critical items requiring attention</p>
        </div>
      )}

      {/* Timestamp */}
      <p className="text-xs text-muted-foreground mt-4 pt-3 border-t border-border">
        Last checked: {formatTimestamp(data.lastChecked)}
      </p>
    </div>
  )
}
