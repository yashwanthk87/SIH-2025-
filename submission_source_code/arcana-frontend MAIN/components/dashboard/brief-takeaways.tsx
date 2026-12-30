export function BriefTakeaways() {
  const takeaways = [
    {
      id: 1,
      text: "Industry bodies unanimously oppose the 90-day compliance timeline in Section 14(2), citing implementation impossibility for large enterprises.",
      stakeholders: "FII, CII, ASSOCHAM + 12 industry associations",
      severity: "high" as const,
    },
    {
      id: 2,
      text: "Individual citizens and consumer groups strongly support the consumer protection provisions in Sections 42-47, with 72% positive sentiment.",
      stakeholders: "Consumer Forums, Individual submissions (n=1,842)",
      severity: "positive" as const,
    },
    {
      id: 3,
      text: "Legal professionals have raised constitutional concerns regarding retrospective application, recommending Attorney General review before advancement.",
      stakeholders: "Bar Council, Corporate Law Association, 3 Senior Advocates",
      severity: "critical" as const,
    },
  ]

  return (
    <section>
      <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Key Findings</h3>
      <ol className="space-y-4">
        {takeaways.map((item, index) => (
          <li key={item.id} className="flex gap-4">
            {/* Numbered marker */}
            <span
              className={`w-6 h-6 flex items-center justify-center text-sm font-mono flex-shrink-0
                ${item.severity === "critical" ? "bg-destructive/20 text-destructive" : ""}
                ${item.severity === "high" ? "bg-destructive/10 text-destructive/80" : ""}
                ${item.severity === "positive" ? "bg-secondary/20 text-secondary" : ""}
              `}
            >
              {index + 1}
            </span>
            <div className="flex-1">
              <p className="text-sm text-foreground leading-relaxed">{item.text}</p>
              <p className="text-xs text-muted-foreground mt-1">Source: {item.stakeholders}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
