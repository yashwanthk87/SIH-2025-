"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus, Clock, Download } from "lucide-react"
import { useRealtimeSimulation } from "@/hooks/use-realtime-simulation"
import { ALL_SUBMISSIONS } from "@/lib/mock-data"

interface MetricCardProps {
  label: string
  value: string | number
  sublabel?: string
  trend?: "up" | "down" | "stable"
  trendValue?: string
  isAnimating?: boolean
  onDownload?: () => void
}

function MetricCard({ label, value, sublabel, trend, trendValue, isAnimating, onDownload }: MetricCardProps) {
  return (
    <div className={cn("border border-border bg-card p-4 transition-all relative", isAnimating && "ring-1 ring-secondary/50")}>
      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{label}</p>
      <p
        className={cn(
          "text-2xl font-mono font-semibold text-foreground transition-all",
          isAnimating && "text-secondary",
        )}
      >
        {value}
      </p>
      {sublabel && <p className="text-xs text-muted-foreground mt-1">{sublabel}</p>}
      {trend && trendValue && (
        <div className="flex items-center gap-1 mt-2">
          {trend === "up" && <TrendingUp className="w-3 h-3 text-secondary" />}
          {trend === "down" && <TrendingDown className="w-3 h-3 text-destructive" />}
          {trend === "stable" && <Minus className="w-3 h-3 text-muted-foreground" />}
          <span
            className={cn(
              "text-xs",
              trend === "up" && "text-secondary",
              trend === "down" && "text-destructive",
              trend === "stable" && "text-muted-foreground",
            )}
          >
            {trendValue}
          </span>
        </div>
      )}
      {onDownload && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDownload();
          }}
          className="absolute top-2 right-2 p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors"
          title="Download JSON Data"
        >
          <Download className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}

type SentimentStatus = "consensus" | "mixed" | "contested" | "opposed"

const sentimentConfig: Record<SentimentStatus, { label: string; description: string; className: string }> = {
  consensus: {
    label: "Broad Consensus",
    description: "Predominantly supportive with minor concerns",
    className: "border-secondary/50 bg-secondary/10",
  },
  mixed: {
    label: "Mixed Reception",
    description: "Balanced support and opposition",
    className: "border-accent/50 bg-accent/10",
  },
  contested: {
    label: "Significantly Contested",
    description: "Notable opposition requiring attention",
    className: "border-destructive/50 bg-destructive/10",
  },
  opposed: {
    label: "Broadly Opposed",
    description: "Majority opposition—review recommended",
    className: "border-destructive bg-destructive/20",
  },
}

export function OrientationMetrics() {
  const { data, hasNewData } = useRealtimeSimulation()

  const getSentimentStatus = (): SentimentStatus => {
    const opposition = data.oppositionPct
    if (opposition >= 60) return "opposed"
    if (opposition >= 45) return "contested"
    if (opposition >= 35) return "mixed"
    return "consensus"
  }

  const sentimentStatus = getSentimentStatus()
  const config = sentimentConfig[sentimentStatus]

  const formatNumber = (num: number | undefined | null) => {
    return (num || 0).toLocaleString("en-IN")
  }

  return (
    <div className="space-y-4">
      {/* Sentiment Weather Report - dominant signal */}
      <div className={cn("border p-4 flex items-center justify-between", config.className)}>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Overall Reception</p>
          <p className="text-lg font-semibold text-foreground">{config.label}</p>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Submission window closed</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">15 Nov – 05 Dec 2025</p>
        </div>
      </div>

      {/* Quick metrics row - with live data */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          label="Total Submissions"
          value={formatNumber(data.totalSubmissions)}
          sublabel={`From ${formatNumber(data.uniqueStakeholders)} unique stakeholders`}
          isAnimating={hasNewData}
          onDownload={() => {
            const dataStr = JSON.stringify(ALL_SUBMISSIONS, null, 2);
            const blob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'total_submissions.json';
            a.click();
            URL.revokeObjectURL(url);
          }}
        />
        <MetricCard
          label="New Since Last Session"
          value={formatNumber(data.newSinceLastSession)}
          sublabel="Last visit: 07 Dec, 18:45"
          trend="up"
          trendValue={`+${data.newSinceLastSession} in 20 hours`}
          isAnimating={hasNewData}
        />
        <MetricCard
          label="Support"
          value={`${Math.round(data.supportPct)}%`}
          sublabel={`${formatNumber(Math.round(data.totalSubmissions * (data.supportPct / 100)))} submissions`}
        />
        <MetricCard
          label="Opposition"
          value={`${Math.round(data.oppositionPct)}%`}
          sublabel={`${formatNumber(Math.round(data.totalSubmissions * (data.oppositionPct / 100)))} submissions`}
        />
      </div>
    </div>
  )
}
