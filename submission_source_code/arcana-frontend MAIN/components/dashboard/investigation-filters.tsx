"use client"

import { cn } from "@/lib/utils"
import { Filter, Search, X } from "lucide-react"
import { useState, useEffect } from "react"

type SentimentFilter = "all" | "positive" | "neutral" | "negative"
type StakeholderFilter = "all" | "industry" | "citizen" | "legal" | "academic" | "government"

interface InvestigationFiltersProps {
  initialStakeholder?: string
  initialSentiment?: string
  onStakeholderChange?: (stakeholder: string) => void
  onSentimentChange?: (sentiment: string) => void
  clusterId?: string
}

const getSentimentStyles = (option: SentimentFilter, isSelected: boolean) => {
  if (!isSelected) {
    return "bg-background text-muted-foreground border-border hover:bg-muted/50"
  }

  switch (option) {
    case "positive":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/50"
    case "neutral":
      return "bg-violet-500/20 text-violet-400 border-violet-500/50 dark:bg-violet-500/20 dark:text-violet-400 dark:border-violet-500/50"
    case "negative":
      return "bg-red-500/20 text-red-400 border-red-500/50 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/50"

    default:
      return "bg-primary/20 text-foreground border-primary/50"
  }
}

const getSentimentBadgeStyles = (sentiment: SentimentFilter) => {
  switch (sentiment) {
    case "positive":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    case "neutral":
      return "bg-violet-500/20 text-violet-400 border-violet-500/30"
    case "negative":
      return "bg-red-500/20 text-red-400 border-red-500/30"

    default:
      return "bg-primary/20 text-foreground border-primary/30"
  }
}

export function InvestigationFilters({
  initialStakeholder = "all",
  initialSentiment = "all",
  onStakeholderChange,
  onSentimentChange,
  clusterId,
}: InvestigationFiltersProps) {
  const [sentiment, setSentiment] = useState<SentimentFilter>(initialSentiment as SentimentFilter)
  const [stakeholder, setStakeholder] = useState<StakeholderFilter>(initialStakeholder as StakeholderFilter)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setStakeholder(initialStakeholder as StakeholderFilter)
  }, [initialStakeholder])

  useEffect(() => {
    setSentiment(initialSentiment as SentimentFilter)
  }, [initialSentiment])

  const handleStakeholderChange = (value: StakeholderFilter) => {
    setStakeholder(value)
    onStakeholderChange?.(value)
  }

  const handleSentimentChange = (value: SentimentFilter) => {
    setSentiment(value)
    onSentimentChange?.(value)
  }

  const hasActiveFilters = sentiment !== "all" || stakeholder !== "all" || searchTerm !== ""

  const clearAllFilters = () => {
    setSentiment("all")
    setStakeholder("all")
    setSearchTerm("")
    onStakeholderChange?.("all")
    onSentimentChange?.("all")
  }

  return (
    <div className="border-b border-border bg-muted/30 px-6 py-3">
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search comments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-8 pl-9 pr-3 text-sm bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        {/* Sentiment filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Sentiment:</span>
          <div className="flex">
            {(["all", "positive", "neutral", "negative"] as const).map((option) => (
              <button
                key={option}
                onClick={() => handleSentimentChange(option)}
                className={cn(
                  "px-3 py-1 text-xs border-y border-r first:border-l first:border-l-border",
                  "transition-colors",
                  getSentimentStyles(option, sentiment === option),
                )}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stakeholder filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Stakeholder:</span>
          <select
            value={stakeholder}
            onChange={(e) => handleStakeholderChange(e.target.value as StakeholderFilter)}
            className={cn(
              "h-8 px-3 text-xs bg-background border border-input text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
              stakeholder !== "all" && "border-primary/50 bg-primary/10",
            )}
          >
            <option value="all">All Categories</option>
            <option value="industry">Industry Bodies</option>
            <option value="citizen">Individual Citizens</option>
            <option value="legal">Legal Professionals</option>
            <option value="academic">Academia</option>
            <option value="government">Government Entities</option>
          </select>
        </div>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="w-3 h-3" />
            Clear filters
          </button>
        )}

        {/* Filter indicator */}
        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          <Filter className="w-3 h-3" />
          <span>
            Showing <span className="text-foreground font-mono">500</span> submissions
          </span>
        </div>
      </div>

      {/* Active filter badges */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {sentiment !== "all" && (
            <span className={cn("text-xs px-2 py-0.5 border", getSentimentBadgeStyles(sentiment))}>
              Sentiment: {sentiment}
              <button onClick={() => handleSentimentChange("all")} className="ml-1.5 hover:text-destructive">
                ×
              </button>
            </span>
          )}
          {stakeholder !== "all" && (
            <span className="text-xs px-2 py-0.5 bg-primary/20 text-foreground border border-primary/30">
              Stakeholder: {stakeholder}
              <button onClick={() => handleStakeholderChange("all")} className="ml-1.5 hover:text-destructive">
                ×
              </button>
            </span>
          )}
          {searchTerm && (
            <span className="text-xs px-2 py-0.5 bg-primary/20 text-foreground border border-primary/30">
              Search: "{searchTerm}"
              <button onClick={() => setSearchTerm("")} className="ml-1.5 hover:text-destructive">
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
}
