"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { AlertTriangle, Building2, ChevronDown, ChevronUp, Check, ExternalLink, Flag, Clock } from "lucide-react"

interface CommentDetailPanelProps {
  commentId: string
}

// Mock detailed comment data
const mockCommentDetail = {
  id: "1",
  stakeholder: {
    name: "Federation of Indian Industry",
    type: "industry" as const,
    submissionCount: 7,
  },
  sentiment: "negative" as const,
  sentimentConfidence: 94,
  rageLevel: "high" as "critical" | "high" | "medium" | "low",
  ragePhrases: ["fundamentally unworkable", "completely disregards", "will be forced to consider legal remedies"],
  summary:
    "The 90-day implementation timeline is fundamentally unworkable for large enterprises with complex compliance structures. The Federation requests an extension to 180 days minimum, with phased implementation for different company sizes.",
  keyConcern: "Implementation timeline insufficient for large enterprise compliance restructuring",
  suggestedAction: "Legal review recommended — contains litigation threat language",
  originalText: `To,
The Secretary,
Ministry of Corporate Affairs,
Government of India

Subject: Comments on Draft Companies Amendment Bill, 2025 — Section 14(2) Implementation Timeline

Dear Sir/Madam,

The Federation of Indian Industry (FII), representing over 8,500 member companies across India, submits these comments with grave concern regarding the proposed implementation timeline under Section 14(2) of the Draft Companies Amendment Bill, 2025.

The proposed 90-day compliance window is fundamentally unworkable for large enterprises with complex corporate structures. Our member companies have expressed serious apprehension that this timeline completely disregards the practical realities of:

1. Multi-jurisdictional operations requiring coordinated compliance across states
2. Legacy system migrations that typically require 6-12 months
3. Board approval cycles that alone may exceed the proposed timeline
4. Third-party audit requirements mandated under existing regulations

We have conducted an internal survey of our member companies, and 87% reported that compliance within 90 days would be impossible without significant business disruption. Several multinational corporations have indicated they will be forced to consider legal remedies if the timeline is not extended.

The Federation respectfully requests:
a) Extension of the implementation timeline to minimum 180 days
b) Phased implementation based on company size classification
c) Clarification on transitional provisions for ongoing compliance processes

We remain committed to constructive engagement with the Ministry and are available for further consultations.

Yours faithfully,
[Signature]
Director General
Federation of Indian Industry`,
  clauseReferences: [
    {
      section: "Section 14(2)",
      text: "Every company shall ensure compliance with the provisions of this section within ninety days of the commencement of this Act.",
      otherComments: 847,
      dominantSentiment: "negative" as const,
      amendmentStatus: "Under consideration",
    },
  ],
  metadata: {
    submittedAt: "05 Dec 2025, 16:42 IST",
    processedAt: "06 Dec 2025, 02:15 IST",
    modelVersion: "v2.3",
    wordCount: 312,
    readingTime: "2 min",
  },
  similarComments: 23,
  previousSubmissions: [
    { date: "12 Nov 2025", topic: "General Comments on Bill Structure" },
    { date: "18 Nov 2025", topic: "Section 8 Reporting Requirements" },
  ],
}

export function CommentDetailPanel({ commentId }: CommentDetailPanelProps) {
  const [showOriginal, setShowOriginal] = useState(false)
  const [showMetadata, setShowMetadata] = useState(false)
  const [status, setStatus] = useState<"pending" | "reviewed" | "flagged">("pending")
  const comment = mockCommentDetail

  return (
    <div className="h-full flex flex-col">
      {/* Layer 1: Summary view (always visible) */}
      <div className="p-6 border-b border-border">
        {/* Risk signal - immediately apparent */}
        {(comment.rageLevel === "high" || comment.rageLevel === "critical" || comment.rageLevel === "medium") && (
          <div
            className={cn(
              "mb-4 p-3 border flex items-start gap-3",
              comment.rageLevel === "critical"
                ? "border-destructive bg-destructive/10"
                : comment.rageLevel === "high"
                  ? "border-destructive/50 bg-destructive/5"
                  : "border-amber-500/50 bg-amber-500/10", // medium
            )}
          >
            <AlertTriangle
              className={cn(
                "w-4 h-4 mt-0.5 flex-shrink-0",
                comment.rageLevel === "critical"
                  ? "text-destructive"
                  : comment.rageLevel === "high"
                    ? "text-destructive/80"
                    : "text-amber-500", // medium
              )}
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {comment.rageLevel === "critical"
                  ? "Critical Risk Detected"
                  : comment.rageLevel === "high"
                    ? "Elevated Risk Detected"
                    : "Medium Risk Detected"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Triggering phrases: <span className="text-foreground">"{comment.ragePhrases.join('", "')}"</span>
              </p>
            </div>
          </div>
        )}

        {/* Attribution */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 border border-border bg-muted flex items-center justify-center">
              <Building2 className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-foreground">{comment.stakeholder.name}</h2>
              <p className="text-sm text-muted-foreground capitalize">
                {comment.stakeholder.type} •{" "}
                {comment.stakeholder.submissionCount > 1
                  ? `${comment.stakeholder.submissionCount} submissions on this draft`
                  : "First submission"}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{comment.metadata.submittedAt}</p>
            <p className="text-xs text-muted-foreground">{comment.metadata.readingTime} read</p>
          </div>
        </div>

        {/* AI Summary */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs text-muted-foreground uppercase tracking-wider">Summary</h3>
            <span className="text-xs text-muted-foreground">
              Confidence: <span className="text-foreground font-mono">{comment.sentimentConfidence}%</span>
            </span>
          </div>
          <p className="text-sm text-foreground leading-relaxed">{comment.summary}</p>
        </div>

        {/* Key concern */}
        <div className="mb-4 p-3 bg-muted/50 border border-border">
          <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Key Concern</h3>
          <p className="text-sm font-medium text-foreground">{comment.keyConcern}</p>
        </div>

        {/* Suggested action */}
        <div className="p-3 border border-accent/50 bg-accent/5">
          <h3 className="text-xs text-accent uppercase tracking-wider mb-1">Recommended Action</h3>
          <p className="text-sm text-foreground">{comment.suggestedAction}</p>
        </div>
      </div>

      {/* Layer 2: Original text (expandable) */}
      <div className="border-b border-border">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className="w-full px-6 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
        >
          <span>View Original Submission</span>
          {showOriginal ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showOriginal && (
          <div className="px-6 pb-6">
            <div className="p-4 bg-background border border-border font-mono text-sm text-foreground whitespace-pre-wrap leading-relaxed max-h-96 overflow-auto">
              {comment.originalText}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {comment.metadata.wordCount} words • Submitted via Public Comments Portal
            </p>
          </div>
        )}
      </div>

      {/* Clause references */}
      <div className="p-6 border-b border-border">
        <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Referenced Provisions</h3>
        {comment.clauseReferences.map((clause) => (
          <div key={clause.section} className="p-3 border border-border bg-muted/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground font-mono">{clause.section}</span>
              <span
                className={cn(
                  "text-xs px-2 py-0.5",
                  clause.amendmentStatus === "Under consideration"
                    ? "bg-accent/20 text-accent"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {clause.amendmentStatus}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-2 italic">"{clause.text}"</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                <span className="text-foreground font-mono">{clause.otherComments}</span> other comments reference this
                section
              </span>
              <span className={cn(clause.dominantSentiment === "negative" ? "text-destructive" : "text-secondary")}>
                {clause.dominantSentiment === "negative" ? "73% negative" : "Mostly positive"}
              </span>
            </div>
            <button className="mt-2 text-xs text-primary hover:underline flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              View all comments on {clause.section}
            </button>
          </div>
        ))}
      </div>

      {/* Layer 3: Metadata (expandable) */}
      <div className="border-b border-border">
        <button
          onClick={() => setShowMetadata(!showMetadata)}
          className="w-full px-6 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
        >
          <span>Analysis Metadata</span>
          {showMetadata ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showMetadata && (
          <div className="px-6 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-muted-foreground">Processed</p>
                <p className="text-foreground">{comment.metadata.processedAt}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Model Version</p>
                <p className="text-foreground">{comment.metadata.modelVersion}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Similar Comments</p>
                <p className="text-foreground">{comment.similarComments} identified</p>
              </div>
              <div>
                <p className="text-muted-foreground">Sentiment Confidence</p>
                <p className="text-foreground">{comment.sentimentConfidence}%</p>
              </div>
            </div>
            {comment.previousSubmissions.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground mb-2">Previous Submissions from this Stakeholder</p>
                <div className="space-y-1">
                  {comment.previousSubmissions.map((sub, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-foreground">{sub.topic}</span>
                      <span className="text-muted-foreground">{sub.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action footer */}
      <div className="mt-auto p-4 border-t border-border bg-card flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatus("reviewed")}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 text-sm border transition-colors",
              status === "reviewed"
                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                : "border-border bg-background hover:bg-muted/50"
            )}
          >
            <Check className="w-4 h-4" />
            {status === "reviewed" ? "Reviewed" : "Mark Reviewed"}
          </button>
          <button
            onClick={() => setStatus("flagged")}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 text-sm border transition-colors",
              status === "flagged"
                ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
                : "border-border bg-background hover:bg-muted/50"
            )}
          >
            <Flag className="w-4 h-4" />
            {status === "flagged" ? "Flagged" : "Flag for Specialist"}
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>
            {status === "pending"
              ? "Not yet reviewed"
              : status === "reviewed"
                ? "Marked as reviewed"
                : "Flagged for specialist"}
          </span>
        </div>
      </div>
    </div>
  )
}
