"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  Building2,
  User,
  Scale,
  GraduationCap,
  Landmark,
  ChevronDown,
  ChevronUp,
  X,
  ArrowLeftRight,
} from "lucide-react"

interface CommentData {
  id: string
  stakeholder: {
    name: string
    type: "industry" | "citizen" | "legal" | "academic" | "government"
    submissionCount: number
  }
  sentiment: "positive" | "neutral" | "negative"
  sentimentConfidence: number
  rageLevel: "none" | "low" | "medium" | "moderate" | "high" | "critical"
  ragePhrases: string[]
  summary: string
  keyConcern: string
  suggestedAction: string
  originalText: string
  clauseReferences: {
    section: string
    text: string
  }[]
  metadata: {
    submittedAt: string
    wordCount: number
    readingTime: string
  }
}

// Mock data for comparison
const mockCommentsData: Record<string, CommentData> = {
  "1": {
    id: "1",
    stakeholder: { name: "Federation of Indian Industry", type: "industry", submissionCount: 7 },
    sentiment: "negative",
    sentimentConfidence: 94,
    rageLevel: "high",
    ragePhrases: ["fundamentally unworkable", "completely disregards", "legal remedies"],
    summary:
      "The 90-day implementation timeline is fundamentally unworkable for large enterprises with complex compliance structures. The Federation requests an extension to 180 days minimum.",
    keyConcern: "Implementation timeline insufficient for large enterprise compliance",
    suggestedAction: "Legal review recommended — contains litigation threat language",
    originalText: `The Federation of Indian Industry submits these comments with grave concern regarding the proposed implementation timeline under Section 14(2). The proposed 90-day compliance window is fundamentally unworkable for large enterprises...`,
    clauseReferences: [{ section: "Section 14(2)", text: "90-day compliance requirement" }],
    metadata: { submittedAt: "05 Dec 2025, 16:42", wordCount: 312, readingTime: "2 min" },
  },
  "2": {
    id: "2",
    stakeholder: { name: "Corporate Law Association", type: "legal", submissionCount: 3 },
    sentiment: "negative",
    sentimentConfidence: 97,
    rageLevel: "critical",
    ragePhrases: ["constitutional concerns", "retrospective application", "judicial review"],
    summary:
      "Section 14(2) raises serious constitutional concerns regarding retrospective application. The Association recommends immediate revision to avoid legal challenges.",
    keyConcern: "Constitutional validity of retrospective provisions",
    suggestedAction: "Constitutional law expert review required",
    originalText: `The Corporate Law Association wishes to draw urgent attention to the constitutional implications of Section 14(2). The retrospective application raises Article 14 and 19 concerns...`,
    clauseReferences: [
      { section: "Section 14(2)", text: "Retrospective application clause" },
      { section: "Section 8(1)", text: "Reporting requirements" },
    ],
    metadata: { submittedAt: "05 Dec 2025, 14:18", wordCount: 428, readingTime: "3 min" },
  },
  "3": {
    id: "3",
    stakeholder: { name: "Rajesh Kumar", type: "citizen", submissionCount: 1 },
    sentiment: "negative",
    sentimentConfidence: 82,
    rageLevel: "moderate",
    ragePhrases: ["shut down operations", "unfair to small businesses"],
    summary:
      "As a small business owner, the proposed timeline would force operational shutdown. Requests consideration for micro and small enterprises.",
    keyConcern: "Impact on small business viability",
    suggestedAction: "Consider exemption or extended timeline for MSMEs",
    originalText: `I am writing as a small business owner with 12 employees. This timeline would force us to shut down operations temporarily...`,
    clauseReferences: [{ section: "Section 14(2)", text: "90-day compliance requirement" }],
    metadata: { submittedAt: "04 Dec 2025, 22:15", wordCount: 156, readingTime: "1 min" },
  },
  "4": {
    id: "4",
    stakeholder: { name: "IIM Bangalore", type: "academic", submissionCount: 2 },
    sentiment: "neutral",
    sentimentConfidence: 88,
    rageLevel: "none",
    ragePhrases: [],
    summary:
      "Research suggests phased implementation would achieve policy objectives without economic disruption. Recommends pilot program approach.",
    keyConcern: "Implementation approach optimization",
    suggestedAction: "Consider incorporating research recommendations",
    originalText: `Based on our research on regulatory implementation, we recommend a phased approach that would achieve the policy objectives while minimizing economic disruption...`,
    clauseReferences: [{ section: "Section 14(2)", text: "Implementation timeline" }],
    metadata: { submittedAt: "04 Dec 2025, 11:30", wordCount: 524, readingTime: "4 min" },
  },
  "5": {
    id: "5",
    stakeholder: { name: "State Industries Dept, Maharashtra", type: "government", submissionCount: 1 },
    sentiment: "negative",
    sentimentConfidence: 79,
    rageLevel: "moderate",
    ragePhrases: ["does not account", "coordination requirements"],
    summary:
      "The proposed timeline does not account for state-level coordination requirements. Requests consultation with state governments.",
    keyConcern: "Federal-state coordination timeline",
    suggestedAction: "Inter-ministerial consultation recommended",
    originalText: `The Department of Industries, Government of Maharashtra, wishes to highlight that the proposed timeline does not account for state-level coordination requirements...`,
    clauseReferences: [{ section: "Section 14(2)", text: "Implementation provisions" }],
    metadata: { submittedAt: "03 Dec 2025, 09:45", wordCount: 287, readingTime: "2 min" },
  },
}

const stakeholderIcons = {
  industry: Building2,
  citizen: User,
  legal: Scale,
  academic: GraduationCap,
  government: Landmark,
}

interface CommentComparisonPanelProps {
  commentIds: string[]
  onClose: () => void
  onSwap: () => void
  onRemove: (id: string) => void
}

export function CommentComparisonPanel({ commentIds, onClose, onSwap, onRemove }: CommentComparisonPanelProps) {
  const [expandedOriginal, setExpandedOriginal] = useState<string | null>(null)

  const comments = commentIds.map((id) => mockCommentsData[id]).filter(Boolean)

  if (comments.length < 2) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <p className="text-sm">Select at least 2 comments to compare</p>
      </div>
    )
  }

  // Find common and differing elements
  const commonClauses = comments[0].clauseReferences.filter((c1) =>
    comments[1].clauseReferences.some((c2) => c2.section === c1.section),
  )
  const sameSentiment = comments[0].sentiment === comments[1].sentiment
  const sameStakeholderType = comments[0].stakeholder.type === comments[1].stakeholder.type

  return (
    <div className="h-full flex flex-col">
      {/* Comparison header */}
      <div className="p-4 border-b border-border bg-card flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-medium text-foreground">Comparing {comments.length} Comments</h2>
          <button
            onClick={onSwap}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeftRight className="w-3 h-3" />
            Swap
          </button>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Comparison summary */}
      <div className="p-4 border-b border-border bg-muted/30">
        <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Comparison Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div>
            <p className="text-muted-foreground mb-1">Sentiment</p>
            <p className={cn("font-medium", sameSentiment ? "text-secondary" : "text-accent")}>
              {sameSentiment ? "Same" : "Different"}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Stakeholder Type</p>
            <p className={cn("font-medium", sameStakeholderType ? "text-secondary" : "text-accent")}>
              {sameStakeholderType ? "Same" : "Different"}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Common Clauses</p>
            <p className="font-medium text-foreground">{commonClauses.length} shared</p>
          </div>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-2 divide-x divide-border min-h-full">
          {comments.slice(0, 2).map((comment, index) => {
            const StakeholderIcon = stakeholderIcons[comment.stakeholder.type]
            const isExpanded = expandedOriginal === comment.id

            return (
              <div key={comment.id} className="flex flex-col">
                {/* Comment header */}
                <div className="p-4 border-b border-border bg-card">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 border border-border bg-muted flex items-center justify-center flex-shrink-0">
                        <StakeholderIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium text-foreground truncate">{comment.stakeholder.name}</h3>
                        <p className="text-xs text-muted-foreground capitalize">{comment.stakeholder.type}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemove(comment.id)}
                      className="text-muted-foreground hover:text-foreground transition-colors p-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Sentiment indicator */}
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 border",
                        comment.sentiment === "positive" && "border-secondary text-secondary bg-secondary/10",
                        comment.sentiment === "neutral" && "border-muted-foreground text-muted-foreground bg-muted/50",
                        comment.sentiment === "negative" && "border-destructive text-destructive bg-destructive/10",
                      )}
                    >
                      {comment.sentiment}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">{comment.sentimentConfidence}%</span>
                  </div>
                </div>

                {/* Risk indicator */}
                {(comment.rageLevel === "high" || comment.rageLevel === "critical" || comment.rageLevel === "medium" || comment.rageLevel === "moderate") && (
                  <div
                    className={cn(
                      "mx-4 mt-4 p-2 border flex items-center gap-2",
                      comment.rageLevel === "critical"
                        ? "border-destructive bg-destructive/10"
                        : comment.rageLevel === "high"
                          ? "border-destructive/50 bg-destructive/5"
                          : "border-amber-500/50 bg-amber-500/10", // medium/moderate
                    )}
                  >
                    <AlertTriangle
                      className={cn(
                        "w-3 h-3 flex-shrink-0",
                        comment.rageLevel === "critical"
                          ? "text-destructive"
                          : comment.rageLevel === "high"
                            ? "text-destructive/80"
                            : "text-amber-500", // medium/moderate
                      )}
                    />
                    <span className="text-xs text-foreground">
                      {comment.rageLevel === "critical"
                        ? "Critical Risk"
                        : comment.rageLevel === "high"
                          ? "Elevated Risk"
                          : "Medium Risk"}
                    </span>
                  </div>
                )}

                {/* Summary */}
                <div className="p-4 border-b border-border">
                  <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Summary</h4>
                  <p className="text-sm text-foreground leading-relaxed">{comment.summary}</p>
                </div>

                {/* Key concern */}
                <div className="p-4 border-b border-border bg-muted/30">
                  <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Key Concern</h4>
                  <p className="text-sm font-medium text-foreground">{comment.keyConcern}</p>
                </div>

                {/* Recommended action */}
                <div className="p-4 border-b border-border">
                  <h4 className="text-xs text-accent uppercase tracking-wider mb-2">Recommended Action</h4>
                  <p className="text-sm text-foreground">{comment.suggestedAction}</p>
                </div>

                {/* Clause references */}
                <div className="p-4 border-b border-border">
                  <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Referenced Clauses</h4>
                  <div className="space-y-1">
                    {comment.clauseReferences.map((clause) => (
                      <div
                        key={clause.section}
                        className={cn(
                          "text-xs font-mono px-2 py-1 border",
                          commonClauses.some((c) => c.section === clause.section)
                            ? "border-secondary/50 bg-secondary/10 text-secondary"
                            : "border-border bg-muted/50 text-foreground",
                        )}
                      >
                        {clause.section}
                        {commonClauses.some((c) => c.section === clause.section) && (
                          <span className="ml-2 text-secondary/70">• shared</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Original text expandable */}
                <div className="border-b border-border">
                  <button
                    onClick={() => setExpandedOriginal(isExpanded ? null : comment.id)}
                    className="w-full px-4 py-2 flex items-center justify-between text-xs text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
                  >
                    <span>Original Text ({comment.metadata.wordCount} words)</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4">
                      <div className="p-3 bg-background border border-border font-mono text-xs text-foreground whitespace-pre-wrap leading-relaxed max-h-48 overflow-auto">
                        {comment.originalText}
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata */}
                <div className="p-4 text-xs text-muted-foreground">
                  <p>Submitted: {comment.metadata.submittedAt}</p>
                  <p>{comment.metadata.readingTime} read</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
