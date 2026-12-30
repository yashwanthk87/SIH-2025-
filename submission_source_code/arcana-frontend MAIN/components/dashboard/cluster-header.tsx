"use client"

import { ArrowLeft, ExternalLink, ChevronDown, Zap } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { PolicySectionModal } from "./policy-section-modal"
import { NuclearOptionModal } from "./nuclear-option-modal"

interface ClusterData {
  id: string
  name: string
  section: string
  description: string
  commentCount: number
  negativePct: number
}

interface ClusterHeaderProps {
  cluster: ClusterData
  onClusterChange: (clusterId: string) => void
  availableClusters: ClusterData[]
}

export function ClusterHeader({ cluster, onClusterChange, availableClusters }: ClusterHeaderProps) {
  const [showClusterDropdown, setShowClusterDropdown] = useState(false)
  const [showSectionModal, setShowSectionModal] = useState(false)
  const [showNuclearModal, setShowNuclearModal] = useState(false)

  // Map cluster section to standard section refs
  const getSectionRef = (section: string): string => {
    if (section.includes("14(2)") || section.includes("14")) return "Section 14(2)"
    if (section.includes("23")) return "Section 23"
    if (section.includes("31")) return "Section 31(4)"
    if (section.includes("67")) return "Section 67"
    return "Section 14(2)" // default
  }

  return (
    <>
      <div className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Investigating Cluster</span>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowClusterDropdown(!showClusterDropdown)}
                className="flex items-center gap-2 text-xl font-semibold text-foreground hover:text-foreground/80 transition-colors"
              >
                {cluster.name}
                <ChevronDown className={cn("w-4 h-4 transition-transform", showClusterDropdown && "rotate-180")} />
              </button>

              {showClusterDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowClusterDropdown(false)} />
                  <div className="absolute top-full left-0 mt-2 w-80 bg-card border border-border shadow-lg z-20">
                    {availableClusters.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onClusterChange(c.id)
                          setShowClusterDropdown(false)
                        }}
                        className={cn(
                          "w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border last:border-b-0",
                          c.id === cluster.id && "bg-primary/10",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-foreground">{c.name}</p>
                            <p className="text-xs text-muted-foreground">{c.section}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-mono text-foreground">{c.commentCount}</p>
                            <p
                              className={cn(
                                "text-xs font-mono",
                                c.negativePct > 50 ? "text-destructive" : "text-secondary",
                              )}
                            >
                              {c.negativePct}% neg
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <p className="text-sm text-muted-foreground mt-1">
              {cluster.section} — {cluster.description}
            </p>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-2xl font-mono font-semibold text-foreground">{cluster.commentCount}</p>
                <p className="text-xs text-muted-foreground">comments in cluster</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className={cn("text-lg font-mono", cluster.negativePct > 50 ? "text-destructive" : "text-secondary")}>
                  {cluster.negativePct}%
                </p>
                <p className="text-xs text-muted-foreground">negative sentiment</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-3">
              <button
                onClick={() => setShowNuclearModal(true)}
                className="text-xs text-red-500 hover:text-red-400 font-bold flex items-center gap-1 border border-red-500/30 px-2 py-1 rounded bg-red-500/5 hover:bg-red-500/10 transition-colors"
              >
                <Zap className="w-3 h-3" />
                THE NUCLEAR OPTION
              </button>
              <button
                onClick={() => setShowSectionModal(true)}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                View {cluster.section} text
              </button>
            </div>
          </div>
        </div>
      </div>

      <PolicySectionModal
        isOpen={showSectionModal}
        onClose={() => setShowSectionModal(false)}
        sectionRef={getSectionRef(cluster.section)}
      />

      <NuclearOptionModal
        isOpen={showNuclearModal}
        onClose={() => setShowNuclearModal(false)}
        commentText="We cannot survive unless you reduce the threshold from 20 to 12 hours. Current limits are forcing us into poverty."
        clauseId="C4A"
      />
    </>
  )
}
