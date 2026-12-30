"use client"

import { cn } from "@/lib/utils"
import { CheckCircle2, Clock, AlertCircle, Download } from "lucide-react"
import { ALL_SUBMISSIONS } from "@/lib/mock-data"

interface ProgressSegment {
  label: string
  count: number
  percentage: number
  status: "complete" | "in-progress" | "pending"
  dataStatus?: "complete" | "flagged" | "pending"
}

const progressData: ProgressSegment[] = [
  { label: "Reviewed & Categorized", count: 3245, percentage: 67, status: "complete", dataStatus: "complete" },
  { label: "Pending Review", count: 1289, percentage: 27, status: "pending", dataStatus: "pending" },
  { label: "Flagged for Specialist", count: 313, percentage: 6, status: "in-progress", dataStatus: "flagged" },
]

const statusIcons = {
  complete: CheckCircle2,
  "in-progress": Clock,
  pending: AlertCircle,
}

const statusStyles = {
  complete: "text-secondary",
  "in-progress": "text-accent",
  pending: "text-muted-foreground",
}

export function ReviewProgress() {
  const totalReviewed = progressData.find((p) => p.status === "complete")?.percentage || 0

  return (
    <div className="border border-border bg-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wider">Review Progress</h2>
          <p className="text-xs text-muted-foreground mt-1">Submission analysis status</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-mono font-semibold text-foreground">{totalReviewed}%</p>
          <p className="text-xs text-muted-foreground">complete</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-3 flex overflow-hidden border border-border mb-4">
        {progressData.map((segment, i) => (
          <div
            key={segment.label}
            className={cn(
              segment.status === "complete" && "bg-secondary",
              segment.status === "in-progress" && "bg-accent",
              segment.status === "pending" && "bg-muted",
            )}
            style={{ width: `${segment.percentage}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-4">
        {progressData.map((segment) => {
          const Icon = statusIcons[segment.status]
          return (
            <div key={segment.label} className="flex items-start gap-2 group">
              <Icon className={cn("w-4 h-4 mt-0.5", statusStyles[segment.status])} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{segment.label}</p>
                  <button
                    onClick={() => {
                      if (!segment.dataStatus) return;
                      const filtered = ALL_SUBMISSIONS.filter(s => s.status === segment.dataStatus);
                      const dataStr = JSON.stringify(filtered, null, 2);
                      const blob = new Blob([dataStr], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${segment.dataStatus}_submissions.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-foreground"
                    title={`Download ${segment.label} JSON`}
                  >
                    <Download className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-sm font-mono text-foreground">{segment.count.toLocaleString()}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Deadline context */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Cabinet submission deadline: <span className="text-foreground font-medium">15 Dec 2025</span>
          <span className="text-destructive ml-2">7 days remaining</span>
        </p>
      </div>
    </div>
  )
}
