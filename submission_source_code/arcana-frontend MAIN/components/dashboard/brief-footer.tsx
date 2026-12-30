export function BriefFooter() {
  return (
    <footer className="p-8 border-t border-border bg-muted/30">
      {/* Uncertainty disclosure */}
      <div className="mb-6 p-4 border border-border bg-background">
        <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Analysis Limitations</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Analysis confidence:{" "}
          <span className="text-foreground">High (94% of comments classified with &gt;80% confidence)</span>. Low
          confidence primarily in technical/legal submissions requiring domain expertise. Coordinated campaign
          submissions (n=847) may inflate apparent consensus. Banking sector response below expected baseline—submission
          portal issues reported Days 3-5 of consultation period.
        </p>
      </div>

      {/* Attribution */}
      <div className="grid grid-cols-3 gap-8 text-xs text-muted-foreground">
        <div>
          <p className="uppercase tracking-wider mb-1">Prepared By</p>
          <p className="text-foreground">Policy Analysis Division</p>
          <p>Ministry of Corporate Affairs</p>
        </div>
        <div>
          <p className="uppercase tracking-wider mb-1">Analysis Date</p>
          <p className="text-foreground">08 December 2025, 14:32 IST</p>
          <p>Model Version: v2.3</p>
        </div>
        <div>
          <p className="uppercase tracking-wider mb-1">Review Status</p>
          <p className="text-foreground">Reviewed by: Joint Secretary (Policy)</p>
          <p>Cleared for Cabinet circulation</p>
        </div>
      </div>

      {/* Document reference */}
      <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground text-center">
        <p>
          This document is generated from the MCA Stakeholder Comment Analysis System. For underlying data and
          methodology, refer to Analysis Report MCA/DCAB/2025/PSC-001-FULL.
        </p>
      </div>
    </footer>
  )
}
