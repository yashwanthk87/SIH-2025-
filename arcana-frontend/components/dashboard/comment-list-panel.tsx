"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { AlertTriangle, Building2, User, Scale, GraduationCap, Landmark, Check, ChevronDown, ChevronUp, Globe } from "lucide-react"
import { Submission } from "@/lib/mock-data"

const stakeholderIcons = {
  industry: Building2,
  citizen: User,
  legal: Scale,
  academic: GraduationCap,
  government: Landmark,
}

const riskRateColors = {
  low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  high: "bg-red-500/20 text-red-400 border-red-500/30",
  critical: "bg-rose-950/50 text-rose-300 border-rose-800/40",
}

const riskRateLabels = {
  low: "Low Risk",
  medium: "Medium Risk",
  high: "High Risk",
  critical: "Critical",
}

interface CommentListPanelProps {
  comments: Submission[]
  selectedCommentId: string | null
  onSelectComment: (id: string) => void
  compareMode: boolean
  selectedForCompare: string[]
  onToggleCompare: (id: string) => void
}

export function CommentListPanel({
  comments,
  selectedCommentId,
  onSelectComment,
  compareMode,
  selectedForCompare,
  onToggleCompare,
}: CommentListPanelProps) {
  const [expandedOriginals, setExpandedOriginals] = useState<Set<string>>(new Set())

  const toggleOriginal = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setExpandedOriginals(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="divide-y divide-border">
      {comments.map((comment) => {
        // Map placeholder types to icons
        const StakeholderIcon = stakeholderIcons[
          comment.stakeholderType.toLowerCase().includes('industry') ? 'industry' :
            comment.stakeholderType.toLowerCase().includes('legal') ? 'legal' :
              comment.stakeholderType.toLowerCase().includes('ministry') ? 'government' :
                comment.stakeholderType.toLowerCase().includes('expert') ? 'academic' :
                  'citizen'
        ] || User

        const isSelected = selectedCommentId === comment.id
        const isSelectedForCompare = selectedForCompare.includes(comment.id)
        const isOriginalExpanded = expandedOriginals.has(comment.id)

        return (
          <div
            key={comment.id}
            className={cn(
              "p-4 cursor-pointer transition-colors relative",
              isSelected ? "bg-primary/10" : "hover:bg-muted/50",
              // Sentiment border indicator
              comment.sentiment === "positive" && "border-l-2 border-l-secondary",
              comment.sentiment === "neutral" && "border-l-2 border-l-muted-foreground/30",
              comment.sentiment === "negative" && "border-l-2 border-l-destructive",
            )}
            onClick={() => onSelectComment(comment.id)}
          >
            {/* Compare checkbox */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleCompare(comment.id)
              }}
              className={cn(
                "absolute top-4 right-4 w-5 h-5 border flex items-center justify-center",
                isSelectedForCompare
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-border bg-background",
              )}
            >
              {isSelectedForCompare && <Check className="w-3 h-3" />}
            </button>

            {/* Header: Stakeholder + Language */}
            <div className="flex items-start gap-3 pr-8">
              <StakeholderIcon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground truncate">{comment.stakeholderType}</span>
                  {/* Language badge */}
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 border rounded-sm",
                    comment.language === 'hi'
                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                      : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                  )}>
                    {comment.language === 'hi' ? 'हिंदी' : 'EN'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground capitalize">{comment.source} • {comment.id}</p>
              </div>
            </div>

            {/* Risk Rate Badge */}
            <div className="mt-2 flex items-center gap-2">
              <span className={cn(
                "text-xs px-2 py-0.5 border rounded-sm font-medium",
                riskRateColors[comment.riskRate]
              )}>
                {riskRateLabels[comment.riskRate]}
              </span>
              <span className="text-xs text-muted-foreground">
                Impact: {comment.impactScore}%
              </span>
            </div>

            {/* Summary */}
            <div className="mt-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Summary</p>
              <p className="text-sm text-foreground leading-relaxed">{comment.summary}</p>
            </div>

            {/* Enhanced Comment */}
            <div className="mt-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Enhanced Comment</p>
              <p className="text-sm text-muted-foreground line-clamp-2">{comment.text}</p>
            </div>

            {/* Original Submission Toggle */}
            <button
              onClick={(e) => toggleOriginal(comment.id, e)}
              className="mt-3 flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
            >
              {isOriginalExpanded ? (
                <>
                  <ChevronUp className="w-3 h-3" />
                  Hide Original Submission
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3" />
                  View Original Submission
                </>
              )}
            </button>

            {/* Original Submission Content */}
            {isOriginalExpanded && (
              <div className="mt-2 p-3 bg-muted/50 border border-border rounded-sm">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Original Submission</p>
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed font-mono">
                  {comment.originalSubmission}
                </p>
              </div>
            )}

            {/* Footer: Timestamp + Review status */}
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{new Date(comment.timestamp).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
              {comment.status === 'complete' && (
                <span className="text-secondary flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Reviewed
                </span>
              )}
              {comment.status === 'flagged' && (
                <span className="text-amber-400 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Flagged
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

