"use client"

import { Shield, Printer, Download } from "lucide-react"

export function BriefHeader() {
  return (
    <header className="p-8 border-b border-border">
      {/* Document title block - formal government document style */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {/* Institutional seal */}
          <div className="w-12 h-12 border-2 border-primary/50 flex items-center justify-center flex-shrink-0">
            <Shield className="w-7 h-7 text-primary" />
          </div>

          <div>
            {/* Classification / Reference */}
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
              Cabinet Brief — For Official Use
            </p>

            {/* Document title */}
            <h1 className="text-xl font-semibold text-foreground">Public Consultation Analysis Summary</h1>

            {/* Subject line */}
            <p className="text-sm text-muted-foreground mt-1">
              Re: Draft Companies Amendment Bill, 2025 — Stakeholder Feedback Report
            </p>
          </div>
        </div>

        {/* Document controls - peripheral */}
        <div className="flex items-center gap-2 print:hidden">
          <button
            className="p-2 border border-border hover:bg-muted/50 transition-colors"
            title="Print Brief"
            onClick={() => window.print()}
          >
            <Printer className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 border border-border hover:bg-muted/50 transition-colors" title="Export PDF">
            <Download className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Document metadata bar */}
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-6">
          <span>
            Date: <span className="text-foreground">08 December 2025</span>
          </span>
          <span>
            Reference: <span className="text-foreground font-mono">MCA/DCAB/2025/PSC-001</span>
          </span>
        </div>
        <span>
          Submission Period: <span className="text-foreground">15 Nov – 05 Dec 2025</span>
        </span>
      </div>
    </header>
  )
}
