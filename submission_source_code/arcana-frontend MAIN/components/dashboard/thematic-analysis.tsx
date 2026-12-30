"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight, Grid3X3 } from "lucide-react"
import Link from "next/link"
import { SentimentHeatmap } from "./sentiment-heatmap"

interface ThemeCluster {
  id: string
  name: string
  section: string
  commentCount: number
  sentiment: {
    positive: number
    neutral: number
    negative: number
  }
  riskLevel: "low" | "medium" | "high" | "critical"
  topConcern: string
}

const themeClusters: ThemeCluster[] = [
  {
    id: "1",
    name: "Compliance Timeline",
    section: "Section 14(2)",
    commentCount: 847,
    sentiment: { positive: 12, neutral: 15, negative: 73 },
    riskLevel: "critical",
    topConcern: "Implementation deadline considered unrealistic",
  },
  {
    id: "2",
    name: "Penalty Provisions",
    section: "Section 23",
    commentCount: 623,
    sentiment: { positive: 18, neutral: 22, negative: 60 },
    riskLevel: "high",
    topConcern: "Penalties deemed disproportionate for MSMEs",
  },
  {
    id: "3",
    name: "Director Liability",
    section: "Section 31(4)",
    commentCount: 512,
    sentiment: { positive: 25, neutral: 30, negative: 45 },
    riskLevel: "medium",
    topConcern: "Personal liability scope unclear",
  },
  {
    id: "4",
    name: "Reporting Requirements",
    section: "Section 8",
    commentCount: 445,
    sentiment: { positive: 45, neutral: 35, negative: 20 },
    riskLevel: "low",
    topConcern: "Frequency of reporting burdensome",
  },
  {
    id: "5",
    name: "Consumer Protection",
    section: "Section 42-47",
    commentCount: 398,
    sentiment: { positive: 72, neutral: 18, negative: 10 },
    riskLevel: "low",
    topConcern: "Strong support with minor clarifications",
  },
]

const riskStyles = {
  low: "border-l-secondary",
  medium: "border-l-accent",
  high: "border-l-destructive/70",
  critical: "border-l-destructive",
}

export function ThematicAnalysis() {
  const [showHeatmap, setShowHeatmap] = React.useState(false)

  const handleToggle = () => {
    setShowHeatmap(!showHeatmap)
  }

  return (
    <div className="border border-border bg-card">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wider">
            {showHeatmap ? "Sentiment Heatmap" : "Thematic Clusters"}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {showHeatmap ? "Heat intensity by clause section" : "Comments grouped by primary concern area"}
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggle}
          className={cn(
            "flex items-center gap-2 text-xs font-medium uppercase tracking-wider px-4 py-2 rounded border transition-all cursor-pointer",
            showHeatmap
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-accent/10 border-accent text-accent hover:bg-accent/20",
          )}
        >
          <Grid3X3 className="w-3.5 h-3.5" />
          {showHeatmap ? "Show Clusters" : "Show Heatmap"}
        </button>
      </div>

      {showHeatmap === true ? (
        <div className="p-4">
          <SentimentHeatmap />
        </div>
      ) : (
        <div className="divide-y divide-border">
          {themeClusters.map((cluster) => (
            <Link
              key={cluster.id}
              href={`/investigate?cluster=${cluster.id}`}
              className={cn(
                "block p-4 hover:bg-muted/30 transition-colors",
                "border-l-4",
                riskStyles[cluster.riskLevel],
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-medium text-foreground">{cluster.name}</h3>
                    <span className="text-xs text-muted-foreground font-mono">{cluster.section}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{cluster.topConcern}</p>
                </div>

                <div className="flex items-center gap-6 flex-shrink-0">
                  {/* Sentiment bar */}
                  <div className="w-32">
                    <div className="flex h-2 overflow-hidden">
                      <div className="bg-secondary" style={{ width: `${cluster.sentiment.positive}%` }} />
                      <div className="bg-muted-foreground/30" style={{ width: `${cluster.sentiment.neutral}%` }} />
                      <div className="bg-destructive" style={{ width: `${cluster.sentiment.negative}%` }} />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{cluster.sentiment.positive}%</span>
                      <span>{cluster.sentiment.negative}%</span>
                    </div>
                  </div>

                  {/* Comment count */}
                  <div className="text-right w-20">
                    <p className="text-sm font-mono text-foreground">{cluster.commentCount.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">comments</p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
