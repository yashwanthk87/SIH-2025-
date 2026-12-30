"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  X,
  AlertTriangle,
  Scale,
  MessageSquare,
  TrendingDown,
  TrendingUp,
  ChevronRight,
  Filter,
  Building2,
  User,
  GraduationCap,
  Landmark,
} from "lucide-react"

interface HeatmapCell {
  value: number
  comments: number
}

interface ClauseRow {
  clause: string
  section: string
  stakeholders: {
    industry: HeatmapCell
    citizens: HeatmapCell
    legal: HeatmapCell
    academic: HeatmapCell
    government: HeatmapCell
  }
}

const stakeholderColumns = [
  { key: "industry", label: "Industry Bodies" },
  { key: "citizens", label: "Citizens" },
  { key: "legal", label: "Legal Prof." },
  { key: "academic", label: "Academic" },
  { key: "government", label: "Govt. Entities" },
] as const

const heatmapData: ClauseRow[] = [
  {
    clause: "Compliance Timeline",
    section: "§14(2)",
    stakeholders: {
      industry: { value: -85, comments: 312 },
      citizens: { value: -42, comments: 89 },
      legal: { value: -67, comments: 145 },
      academic: { value: -23, comments: 34 },
      government: { value: 12, comments: 18 },
    },
  },
  {
    clause: "Penalty Provisions",
    section: "§23",
    stakeholders: {
      industry: { value: -72, comments: 267 },
      citizens: { value: 15, comments: 124 },
      legal: { value: -34, comments: 89 },
      academic: { value: -45, comments: 56 },
      government: { value: -12, comments: 23 },
    },
  },
  {
    clause: "Director Liability",
    section: "§31(4)",
    stakeholders: {
      industry: { value: -58, comments: 189 },
      citizens: { value: 34, comments: 67 },
      legal: { value: -78, comments: 234 },
      academic: { value: -12, comments: 45 },
      government: { value: 8, comments: 12 },
    },
  },
  {
    clause: "Reporting Requirements",
    section: "§8",
    stakeholders: {
      industry: { value: -45, comments: 156 },
      citizens: { value: -18, comments: 78 },
      legal: { value: 23, comments: 45 },
      academic: { value: 34, comments: 67 },
      government: { value: 45, comments: 34 },
    },
  },
  {
    clause: "Consumer Protection",
    section: "§42-47",
    stakeholders: {
      industry: { value: -23, comments: 98 },
      citizens: { value: 78, comments: 456 },
      legal: { value: 56, comments: 67 },
      academic: { value: 67, comments: 89 },
      government: { value: 34, comments: 23 },
    },
  },
  {
    clause: "Digital Compliance",
    section: "§52",
    stakeholders: {
      industry: { value: -34, comments: 134 },
      citizens: { value: 23, comments: 89 },
      legal: { value: 12, comments: 34 },
      academic: { value: 45, comments: 78 },
      government: { value: 56, comments: 45 },
    },
  },
  {
    clause: "Appeals Process",
    section: "§67",
    stakeholders: {
      industry: { value: 12, comments: 67 },
      citizens: { value: 45, comments: 123 },
      legal: { value: 67, comments: 156 },
      academic: { value: 34, comments: 45 },
      government: { value: 23, comments: 12 },
    },
  },
]

const sampleComments: Record<
  string,
  {
    id: string
    stakeholder: string
    stakeholderSubtype: string
    sentiment: "positive" | "negative" | "neutral"
    rage: number
    summary: string
    excerpt: string
    date: string
  }[]
> = {
  "industry-0": [
    {
      id: "C-1247",
      stakeholder: "Federation of Indian Chambers of Commerce",
      stakeholderSubtype: "Trade Association",
      sentiment: "negative",
      rage: 4,
      summary: "Timeline creates implementation impossibility for mid-size firms",
      excerpt:
        "The proposed 90-day compliance window under Section 14(2) demonstrates a fundamental misunderstanding of operational realities. Our member survey indicates 73% of mid-size enterprises would require minimum 18 months...",
      date: "28 Nov 2025",
    },
    {
      id: "C-1289",
      stakeholder: "Confederation of Indian Industry",
      stakeholderSubtype: "Industry Body",
      sentiment: "negative",
      rage: 5,
      summary: "Constitutional challenge threatened over timeline",
      excerpt:
        "We are compelled to note that this timeline may face legal challenge under Article 19(1)(g) as an unreasonable restriction on the right to practice trade. Our legal counsel has advised...",
      date: "01 Dec 2025",
    },
    {
      id: "C-1302",
      stakeholder: "NASSCOM",
      stakeholderSubtype: "Tech Industry",
      sentiment: "negative",
      rage: 3,
      summary: "Tech sector requires phased implementation",
      excerpt:
        "While we support the policy objectives, the technology infrastructure changes required cannot be completed within the proposed timeline. We recommend a three-phase approach...",
      date: "02 Dec 2025",
    },
    {
      id: "C-1356",
      stakeholder: "FICCI",
      stakeholderSubtype: "Trade Association",
      sentiment: "negative",
      rage: 4,
      summary: "Cost burden disproportionate to compliance period",
      excerpt:
        "Our analysis indicates compliance costs of Rs. 2.3 crore for medium enterprises, which cannot be absorbed within such a compressed timeline without significant workforce impacts...",
      date: "03 Dec 2025",
    },
    {
      id: "C-1401",
      stakeholder: "Small Industries Development Bank",
      stakeholderSubtype: "MSME Sector",
      sentiment: "negative",
      rage: 3,
      summary: "MSME sector needs extended timeline consideration",
      excerpt:
        "The micro and small enterprise sector faces unique challenges that necessitate a differentiated timeline approach...",
      date: "04 Dec 2025",
    },
  ],
  "legal-0": [
    {
      id: "C-1198",
      stakeholder: "Bar Council of India",
      stakeholderSubtype: "Legal Body",
      sentiment: "negative",
      rage: 4,
      summary: "Due process concerns with expedited timeline",
      excerpt:
        "The compressed timeline raises serious due process concerns. Adequate time for legal review and challenge must be preserved under constitutional principles...",
      date: "27 Nov 2025",
    },
    {
      id: "C-1267",
      stakeholder: "Supreme Court Bar Association",
      stakeholderSubtype: "Legal Body",
      sentiment: "negative",
      rage: 3,
      summary: "Judicial review period insufficient",
      excerpt:
        "We note with concern that the proposed timeline does not adequately account for judicial review periods, potentially creating unconstitutional fait accompli situations...",
      date: "30 Nov 2025",
    },
    {
      id: "C-1299",
      stakeholder: "Corporate Law Practitioners Association",
      stakeholderSubtype: "Professional Association",
      sentiment: "negative",
      rage: 2,
      summary: "Practical compliance guidance needed",
      excerpt:
        "Our members require clearer guidance on compliance procedures before the timeline can be realistically assessed...",
      date: "01 Dec 2025",
    },
  ],
  "citizens-4": [
    {
      id: "C-0892",
      stakeholder: "Consumer Rights Forum",
      stakeholderSubtype: "Consumer Group",
      sentiment: "positive",
      rage: 0,
      summary: "Strong support for enhanced protections",
      excerpt:
        "We wholeheartedly welcome the consumer protection provisions in Sections 42-47. These represent a significant advancement in protecting citizen interests against corporate malpractice...",
      date: "22 Nov 2025",
    },
    {
      id: "C-0967",
      stakeholder: "Individual Citizen - Mumbai",
      stakeholderSubtype: "Individual",
      sentiment: "positive",
      rage: 0,
      summary: "Personal experience validates need for provisions",
      excerpt:
        "As someone who has personally suffered from misleading corporate practices, I strongly support these provisions. They would have prevented my family's significant financial loss...",
      date: "25 Nov 2025",
    },
    {
      id: "C-1145",
      stakeholder: "Consumer Action Group",
      stakeholderSubtype: "Consumer Group",
      sentiment: "positive",
      rage: 1,
      summary: "Provisions should be strengthened further",
      excerpt:
        "While we support the direction, we believe the penalty provisions should be further strengthened to serve as adequate deterrent. Current penalties remain inadequate compared to...",
      date: "26 Nov 2025",
    },
    {
      id: "C-1178",
      stakeholder: "Individual Citizen - Delhi",
      stakeholderSubtype: "Individual",
      sentiment: "positive",
      rage: 0,
      summary: "Landmark provisions for citizen empowerment",
      excerpt: "These provisions finally give ordinary citizens meaningful recourse against large corporations...",
      date: "27 Nov 2025",
    },
    {
      id: "C-1203",
      stakeholder: "Senior Citizens Welfare Association",
      stakeholderSubtype: "Advocacy Group",
      sentiment: "positive",
      rage: 0,
      summary: "Critical protections for vulnerable populations",
      excerpt:
        "The enhanced protections are particularly vital for senior citizens who are often targeted by unscrupulous practices...",
      date: "28 Nov 2025",
    },
  ],
  "citizens-0": [
    {
      id: "C-1089",
      stakeholder: "Individual Citizen - Bangalore",
      stakeholderSubtype: "Individual",
      sentiment: "negative",
      rage: 2,
      summary: "Small business owner concerned about timeline",
      excerpt: "As a small business owner, I worry this timeline will force many of us to close our operations...",
      date: "24 Nov 2025",
    },
    {
      id: "C-1112",
      stakeholder: "Self-Employed Professionals Forum",
      stakeholderSubtype: "Professional Group",
      sentiment: "negative",
      rage: 3,
      summary: "Self-employed professionals need more time",
      excerpt: "The self-employed sector has limited resources to implement compliance changes this quickly...",
      date: "25 Nov 2025",
    },
  ],
  "academic-0": [
    {
      id: "C-1045",
      stakeholder: "IIM Ahmedabad",
      stakeholderSubtype: "Business School",
      sentiment: "neutral",
      rage: 0,
      summary: "Research-based timeline recommendations",
      excerpt: "Our research on regulatory implementation suggests a phased approach would be more effective...",
      date: "23 Nov 2025",
    },
    {
      id: "C-1078",
      stakeholder: "National Law University",
      stakeholderSubtype: "Law School",
      sentiment: "negative",
      rage: 1,
      summary: "Legal scholarship questions constitutionality",
      excerpt: "From a constitutional law perspective, several provisions raise concerns...",
      date: "24 Nov 2025",
    },
  ],
  "government-0": [
    {
      id: "C-0956",
      stakeholder: "State Industries Dept, Maharashtra",
      stakeholderSubtype: "State Government",
      sentiment: "positive",
      rage: 0,
      summary: "State supports central government initiative",
      excerpt:
        "The Maharashtra Industries Department welcomes this initiative and is prepared to support implementation...",
      date: "21 Nov 2025",
    },
    {
      id: "C-1023",
      stakeholder: "DPIIT",
      stakeholderSubtype: "Central Government",
      sentiment: "positive",
      rage: 0,
      summary: "Aligns with ease of doing business objectives",
      excerpt: "These provisions align well with our broader ease of doing business objectives...",
      date: "22 Nov 2025",
    },
  ],
}

const clauseDetails: Record<
  string,
  {
    title: string
    section: string
    description: string
    keyProvisions: { title: string; detail: string; impact: string }[]
    amendments: { id: string; status: string; description: string }[]
  }
> = {
  "0": {
    title: "Compliance Timeline",
    section: "Section 14(2)",
    description:
      "Establishes the mandatory timeline for corporate entities to achieve full compliance with the new regulatory framework. Specifies deadlines, milestone requirements, and consequences for non-compliance.",
    keyProvisions: [
      {
        title: "90-day initial compliance window from date of notification",
        detail: "All regulated entities must achieve full compliance within 90 days from the date of official gazette notification. This includes infrastructure, process, and documentation readiness.",
        impact: "High impact for large enterprises with complex compliance structures. MSMEs may struggle with resource constraints."
      },
      {
        title: "Mandatory progress reporting at 30-day intervals",
        detail: "Entities must submit progress reports every 30 days via the MCA portal, detailing compliance milestones achieved and pending items.",
        impact: "Creates administrative burden but ensures accountability and early detection of non-compliance."
      },
      {
        title: "Automatic penalties for milestone failures",
        detail: "Failure to meet interim milestones triggers automatic penalty notices without manual intervention. Penalties accrue daily until compliance is achieved.",
        impact: "Strong deterrent effect but may disproportionately affect smaller entities facing genuine difficulties."
      },
      {
        title: "No extension provision without Ministry approval",
        detail: "Extensions can only be granted by the Ministry of Corporate Affairs through a formal application process with documented justification.",
        impact: "Limits flexibility for entities facing unforeseen challenges. Process may be slow and bureaucratic."
      },
    ],
    amendments: [
      { id: "AMD-14A", status: "Under Review", description: "Proposed extension to 180 days for MSMEs" },
      { id: "AMD-14B", status: "Rejected", description: "Industry request for 365-day timeline" },
    ],
  },
  "1": {
    title: "Penalty Provisions",
    section: "Section 23",
    description:
      "Defines the penalty structure for non-compliance, including monetary fines, director disqualification, and criminal liability thresholds.",
    keyProvisions: [
      {
        title: "Penalties scaled to annual turnover (0.5% to 2%)",
        detail: "Graduated penalty structure based on severity of violation and company turnover. Minimum 0.5% for minor violations, up to 2% for serious breaches.",
        impact: "Proportionate to size but may be existential threat for low-margin businesses."
      },
      {
        title: "Director disqualification for repeated violations",
        detail: "Directors of companies with 3+ violations in 5 years face mandatory disqualification from holding directorial positions for up to 5 years.",
        impact: "Strong personal accountability but may deter qualified professionals from board positions."
      },
      {
        title: "Criminal liability for willful non-compliance",
        detail: "Intentional or reckless non-compliance can attract criminal prosecution with imprisonment up to 3 years.",
        impact: "Maximum deterrent but raises concerns about overcriminalization of regulatory matters."
      },
      {
        title: "Compounding provisions for first-time offenders",
        detail: "First-time offenders can compound certain offenses by paying 50% of maximum penalty and demonstrating corrective action.",
        impact: "Provides relief for inadvertent violations while maintaining accountability."
      },
    ],
    amendments: [{ id: "AMD-23A", status: "Under Review", description: "Reduced penalties for MSME sector" }],
  },
  "2": {
    title: "Director Liability",
    section: "Section 31(4)",
    description:
      "Establishes personal liability framework for company directors in cases of corporate non-compliance or malfeasance.",
    keyProvisions: [
      {
        title: "Joint and several liability for compliance failures",
        detail: "All directors are jointly and severally liable for company's compliance failures unless they can demonstrate due diligence and good faith efforts.",
        impact: "Creates strong incentive for oversight but may lead to excessive caution and slower decision-making."
      },
      {
        title: "Safe harbor provisions for good faith reliance",
        detail: "Directors who relied in good faith on professional advice or management representations are protected from personal liability.",
        impact: "Provides necessary protection for non-executive directors while maintaining accountability for executive leadership."
      },
      {
        title: "Mandatory D&O insurance requirements",
        detail: "All regulated entities must maintain Directors & Officers liability insurance with minimum coverage of ₹10 crore.",
        impact: "Increases costs but provides necessary protection. May be challenging for smaller companies to obtain affordable coverage."
      },
      {
        title: "Whistleblower protection for reporting directors",
        detail: "Directors who report compliance violations in good faith are protected from retaliation and may receive liability reduction.",
        impact: "Encourages internal reporting and early detection of issues."
      },
    ],
    amendments: [],
  },
  "3": {
    title: "Reporting Requirements",
    section: "Section 8",
    description: "Mandates periodic disclosure and reporting obligations for regulated entities.",
    keyProvisions: [
      {
        title: "Quarterly compliance certificates",
        detail: "Quarterly certificates signed by CEO and CFO confirming compliance status and any material deviations.",
        impact: "Creates regular touchpoints for compliance review but adds to management workload."
      },
      {
        title: "Annual third-party audit requirement",
        detail: "Annual compliance audit by independent registered auditor with direct reporting to MCA.",
        impact: "Ensures objectivity but increases costs and may create capacity constraints in audit profession."
      },
      {
        title: "Real-time material event reporting",
        detail: "Material compliance failures must be reported within 24 hours of discovery via the MCA portal.",
        impact: "Enables rapid regulatory response but may lead to over-reporting to avoid penalties."
      },
      {
        title: "Digital filing through MCA portal",
        detail: "All filings must be submitted digitally through the MCA21 portal with digital signatures.",
        impact: "Streamlines process but requires digital infrastructure and capability building."
      },
    ],
    amendments: [],
  },
  "4": {
    title: "Consumer Protection",
    section: "Sections 42-47",
    description:
      "Comprehensive consumer protection framework including disclosure requirements, grievance redressal, and compensation mechanisms.",
    keyProvisions: [
      {
        title: "Mandatory product/service disclosure standards",
        detail: "Standardized disclosure format for material terms, risks, and consumer rights in all product/service offerings.",
        impact: "Empowers consumers but may increase compliance costs and complexity."
      },
      {
        title: "21-day grievance resolution timeline",
        detail: "All consumer grievances must be resolved within 21 days with escalation to ombudsman if unresolved.",
        impact: "Strong consumer protection but may strain customer service resources."
      },
      {
        title: "Consumer compensation fund establishment",
        detail: "Companies must contribute 0.1% of consumer revenue to a compensation fund for aggrieved consumers.",
        impact: "Provides ready compensation pool but increases operational costs."
      },
      {
        title: "Class action suit provisions",
        detail: "Consumers can file class action suits with court-awarded damages up to 5x actual loss for proved violations.",
        impact: "Strong deterrent but may encourage frivolous litigation."
      },
    ],
    amendments: [],
  },
  "5": {
    title: "Digital Compliance",
    section: "Section 52",
    description: "Technology infrastructure and digital compliance requirements for regulated entities.",
    keyProvisions: [
      {
        title: "Mandatory digital record-keeping",
        detail: "All compliance records must be maintained in digital format with tamper-proof audit trails for 8 years.",
        impact: "Improves accessibility and auditability but requires significant technology investment."
      },
      {
        title: "API integration with MCA systems",
        detail: "Real-time API integration with MCA systems for automated compliance reporting and monitoring.",
        impact: "Enables proactive monitoring but requires technical capability and ongoing maintenance."
      },
      {
        title: "Data localization requirements",
        detail: "All compliance-related data must be stored on servers located within Indian territory.",
        impact: "Addresses data sovereignty concerns but may increase infrastructure costs for global entities."
      },
      {
        title: "Cybersecurity compliance standards",
        detail: "Entities must maintain cybersecurity standards as per CERT-In guidelines with annual penetration testing.",
        impact: "Essential for data protection but adds to compliance complexity."
      },
    ],
    amendments: [],
  },
  "6": {
    title: "Appeals Process",
    section: "Section 67",
    description: "Establishes the appellate framework for challenging regulatory decisions and penalties.",
    keyProvisions: [
      {
        title: "Two-tier appellate structure",
        detail: "First appeal to National Company Law Tribunal (NCLT), second appeal to National Company Law Appellate Tribunal (NCLAT).",
        impact: "Ensures adequate judicial review but may lead to delays in final resolution."
      },
      {
        title: "30-day filing window for appeals",
        detail: "Appeals must be filed within 30 days of the order, with provision for 15-day extension for sufficient cause.",
        impact: "Provides reasonable timeline but may be tight for complex matters requiring detailed preparation."
      },
      {
        title: "Stay provisions during pendency",
        detail: "Appellate authority may grant conditional stay on penalties during appeal, typically requiring 50% deposit.",
        impact: "Balances enforcement needs with due process rights."
      },
      {
        title: "Cost provisions for frivolous appeals",
        detail: "Frivolous or vexatious appeals may attract costs up to ₹10 lakh payable to the respondent.",
        impact: "Discourages abuse of process while preserving genuine right to appeal."
      },
    ],
    amendments: [],
  },
}


function getCellColor(value: number): string {
  if (value <= -70) return "bg-red-600 hover:bg-red-500"
  if (value <= -50) return "bg-red-700/80 hover:bg-red-600/80"
  if (value <= -30) return "bg-orange-600/90 hover:bg-orange-500/90"
  if (value <= -10) return "bg-orange-700/70 hover:bg-orange-600/70"
  if (value < 10) return "bg-amber-800/50 hover:bg-amber-700/50"
  if (value < 30) return "bg-emerald-800/50 hover:bg-emerald-700/50"
  if (value < 50) return "bg-emerald-700/70 hover:bg-emerald-600/70"
  if (value < 70) return "bg-emerald-600/80 hover:bg-emerald-500/80"
  return "bg-emerald-500 hover:bg-emerald-400"
}

function getCellTextColor(value: number): string {
  if (value <= -50 || value >= 50) return "text-white"
  return "text-amber-100"
}

function getCommentsForCell(stakeholderKey: string, rowIdx: number): (typeof sampleComments)[string] {
  const key = `${stakeholderKey}-${rowIdx}`
  return (
    sampleComments[key] || [
      {
        id: `C-${1000 + rowIdx * 100}`,
        stakeholder: "Sample Stakeholder",
        stakeholderSubtype: "General",
        sentiment: "neutral" as const,
        rage: 2,
        summary: "General feedback on the provision",
        excerpt:
          "This provision requires careful consideration of implementation challenges and stakeholder impacts...",
        date: "30 Nov 2025",
      },
    ]
  )
}

function getSubtypesFromComments(comments: (typeof sampleComments)[string]): string[] {
  const subtypes = new Set(comments.map((c) => c.stakeholderSubtype))
  return Array.from(subtypes)
}

export function SentimentHeatmap() {
  const router = useRouter()
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: string } | null>(null)
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: string } | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalData, setModalData] = useState<{ row: number; col: string } | null>(null)
  const [modalSentimentFilter, setModalSentimentFilter] = useState<"all" | "positive" | "negative" | "neutral">("all")
  const [modalSubtypeFilter, setModalSubtypeFilter] = useState<string>("all")
  const [expandedProvisions, setExpandedProvisions] = useState<Set<number>>(new Set())

  const toggleProvision = (idx: number) => {
    setExpandedProvisions(prev => {
      const next = new Set(prev)
      if (next.has(idx)) {
        next.delete(idx)
      } else {
        next.add(idx)
      }
      return next
    })
  }


  const handleCellClick = (rowIdx: number, colKey: string) => {
    setSelectedCell({ row: rowIdx, col: colKey })
    setModalData({ row: rowIdx, col: colKey })
    setModalSentimentFilter("all")
    setModalSubtypeFilter("all")
    setExpandedProvisions(new Set())
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setModalData(null)
  }

  const handleOpenInvestigation = () => {
    if (!modalData) return
    const clusterMap: Record<number, string> = {
      0: "timeline",
      1: "penalties",
      2: "directors",
      3: "reporting",
      4: "consumer",
      5: "digital",
      6: "appeals",
    }
    const clusterId = clusterMap[modalData.row] || "timeline"
    const stakeholder = modalData.col
    router.push(`/investigate?cluster=${clusterId}&stakeholder=${stakeholder}`)
    closeModal()
  }

  const getFilteredModalComments = () => {
    if (!modalData) return []
    const comments = getCommentsForCell(modalData.col, modalData.row)
    return comments.filter((c) => {
      const sentimentMatch = modalSentimentFilter === "all" || c.sentiment === modalSentimentFilter
      const subtypeMatch = modalSubtypeFilter === "all" || c.stakeholderSubtype === modalSubtypeFilter
      return sentimentMatch && subtypeMatch
    })
  }

  const getSentimentDistribution = () => {
    if (!modalData) return { positive: 0, negative: 0, neutral: 0 }
    const comments = getCommentsForCell(modalData.col, modalData.row)
    const total = comments.length || 1
    const positive = comments.filter((c) => c.sentiment === "positive").length
    const negative = comments.filter((c) => c.sentiment === "negative").length
    const neutral = comments.filter((c) => c.sentiment === "neutral").length
    return {
      positive: Math.round((positive / total) * 100),
      negative: Math.round((negative / total) * 100),
      neutral: Math.round((neutral / total) * 100),
    }
  }

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-xs text-red-400 font-mono">OPPOSE</span>
          <div className="flex h-3">
            <div className="w-6 bg-red-600 rounded-l" />
            <div className="w-6 bg-red-700/80" />
            <div className="w-6 bg-orange-600/90" />
            <div className="w-6 bg-orange-700/70" />
            <div className="w-6 bg-amber-800/50" />
            <div className="w-6 bg-emerald-800/50" />
            <div className="w-6 bg-emerald-700/70" />
            <div className="w-6 bg-emerald-600/80" />
            <div className="w-6 bg-emerald-500 rounded-r" />
          </div>
          <span className="text-xs text-emerald-400 font-mono">SUPPORT</span>
        </div>
        <p className="text-xs text-amber-700">Click cell for details</p>
      </div>

      {/* Grid Heatmap */}
      <div className="border border-amber-900/40 rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-amber-950/40">
              <th className="p-2 text-left text-xs font-mono text-amber-500 uppercase tracking-wider border-b border-r border-amber-900/40 w-36">
                Clause
              </th>
              {stakeholderColumns.map((col) => (
                <th
                  key={col.key}
                  className="p-2 text-center text-xs font-mono text-amber-500 uppercase tracking-wider border-b border-r border-amber-900/40 last:border-r-0"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {heatmapData.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-amber-950/20 transition-colors">
                <td className="p-2 border-b border-r border-amber-900/30 bg-amber-950/20">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-amber-100">{row.clause}</span>
                    <span className="text-xs font-mono text-amber-600">{row.section}</span>
                  </div>
                </td>

                {stakeholderColumns.map((col) => {
                  const cell = row.stakeholders[col.key]
                  const isSelected = selectedCell?.row === rowIdx && selectedCell?.col === col.key

                  return (
                    <td
                      key={col.key}
                      className={`
                        p-0 border-b border-r border-amber-900/30 last:border-r-0
                        ${isSelected ? "ring-2 ring-amber-400 ring-inset" : ""}
                      `}
                      onMouseEnter={() => setHoveredCell({ row: rowIdx, col: col.key })}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => handleCellClick(rowIdx, col.key)}
                    >
                      <div
                        className={`
                          h-14 flex flex-col items-center justify-center cursor-pointer
                          transition-all duration-200
                          ${getCellColor(cell.value)}
                          ${cell.value <= -70 ? "animate-pulse" : ""}
                        `}
                      >
                        <span className={`text-sm font-bold font-mono ${getCellTextColor(cell.value)}`}>
                          {cell.value > 0 ? "+" : ""}
                          {cell.value}
                        </span>
                        <span className={`text-xs ${getCellTextColor(cell.value)} opacity-70`}>{cell.comments}</span>
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Row/Column summaries */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        <div className="bg-red-950/20 border border-red-900/30 rounded p-3">
          <p className="text-xs text-red-400 font-mono font-bold">HOTTEST INTERSECTION</p>
          <p className="text-sm text-amber-100 mt-1">Compliance Timeline × Industry</p>
          <p className="text-xs text-red-500 mt-1">-85 sentiment • 312 comments</p>
        </div>
        <div className="bg-emerald-950/20 border border-emerald-900/30 rounded p-3">
          <p className="text-xs text-emerald-400 font-mono font-bold">STRONGEST SUPPORT</p>
          <p className="text-sm text-amber-100 mt-1">Consumer Protection × Citizens</p>
          <p className="text-xs text-emerald-500 mt-1">+78 sentiment • 456 comments</p>
        </div>
      </div>

      {/* Enhanced Modal */}
      {modalOpen && modalData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-[90vw] max-w-7xl h-[90vh] bg-zinc-950 border border-amber-900/60 rounded-lg shadow-2xl shadow-amber-900/20 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex-shrink-0 border-b border-amber-900/40 bg-amber-950/30 px-6 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-amber-600 bg-amber-950/50 px-2 py-0.5 rounded">
                      {clauseDetails[modalData.row.toString()]?.section || `Section ${modalData.row + 1}`}
                    </span>
                    <span className="text-xs text-amber-700">×</span>
                    <span className="text-xs font-mono text-amber-600 bg-amber-950/50 px-2 py-0.5 rounded">
                      {stakeholderColumns.find((c) => c.key === modalData.col)?.label}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-amber-100 mt-2 font-sans tracking-tight">
                    {heatmapData[modalData.row].clause}
                  </h2>
                  <p className="text-sm text-amber-600 mt-1 max-w-2xl">
                    {clauseDetails[modalData.row.toString()]?.description || "Detailed provision analysis"}
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg bg-amber-950/50 hover:bg-amber-900/50 text-amber-500 hover:text-amber-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sentiment Summary Bar */}
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-amber-900/30">
                <div className="flex items-center gap-2">
                  {heatmapData[modalData.row].stakeholders[
                    modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                  ].value < 0 ? (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  )}
                  <div>
                    <p className="text-xs text-amber-700">Sentiment Score</p>
                    <p
                      className={`text-2xl font-bold font-mono ${heatmapData[modalData.row].stakeholders[
                        modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                      ].value < 0
                        ? "text-red-400"
                        : "text-emerald-400"
                        }`}
                    >
                      {heatmapData[modalData.row].stakeholders[
                        modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                      ].value > 0
                        ? "+"
                        : ""}
                      {
                        heatmapData[modalData.row].stakeholders[
                          modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                        ].value
                      }
                    </p>
                  </div>
                </div>

                <div className="h-10 w-px bg-amber-900/40" />

                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs text-amber-700">Total Comments</p>
                    <p className="text-2xl font-bold font-mono text-amber-100">
                      {
                        heatmapData[modalData.row].stakeholders[
                          modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                        ].comments
                      }
                    </p>
                  </div>
                </div>

                <div className="h-10 w-px bg-amber-900/40" />

                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  <div>
                    <p className="text-xs text-amber-700">Risk Level</p>
                    <p className="text-lg font-bold text-orange-400">
                      {heatmapData[modalData.row].stakeholders[
                        modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                      ].value <= -70
                        ? "CRITICAL"
                        : heatmapData[modalData.row].stakeholders[
                          modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                        ].value <= -40
                          ? "HIGH"
                          : heatmapData[modalData.row].stakeholders[
                            modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                          ].value <= -10
                            ? "MODERATE"
                            : "LOW"}
                    </p>
                  </div>
                </div>

                {clauseDetails[modalData.row.toString()]?.amendments?.length > 0 && (
                  <>
                    <div className="h-10 w-px bg-amber-900/40" />
                    <div className="flex items-center gap-2">
                      <Scale className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-xs text-amber-700">Pending Amendments</p>
                        <p className="text-lg font-bold text-amber-400">
                          {clauseDetails[modalData.row.toString()]?.amendments?.length || 0}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                <div className="h-10 w-px bg-amber-900/40" />
                <div className="flex-1">
                  <p className="text-xs text-amber-700 mb-1">Sentiment Distribution</p>
                  <div className="flex h-3 w-full max-w-xs overflow-hidden rounded">
                    <div
                      className="bg-emerald-500 transition-all"
                      style={{ width: `${getSentimentDistribution().positive}%` }}
                    />
                    <div
                      className="bg-amber-500 transition-all"
                      style={{ width: `${getSentimentDistribution().neutral}%` }}
                    />
                    <div
                      className="bg-red-500 transition-all"
                      style={{ width: `${getSentimentDistribution().negative}%` }}
                    />
                  </div>
                  <div className="flex gap-3 mt-1 text-xs">
                    <span className="text-emerald-400">{getSentimentDistribution().positive}% +ve</span>
                    <span className="text-amber-400">{getSentimentDistribution().neutral}% neutral</span>
                    <span className="text-red-400">{getSentimentDistribution().negative}% -ve</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <div className="grid grid-cols-3 gap-0 h-full">
                {/* Left Column - Clause Details */}
                <div className="col-span-1 border-r border-amber-900/40 p-5 overflow-y-auto bg-zinc-950/50">
                  <h3 className="text-xs font-mono text-amber-500 uppercase tracking-wider mb-4">Key Provisions</h3>
                  <ul className="space-y-2">
                    {clauseDetails[modalData.row.toString()]?.keyProvisions?.map((provision, idx) => (
                      <li key={idx} className="border border-amber-900/40 rounded-lg overflow-hidden">
                        <button
                          onClick={() => toggleProvision(idx)}
                          className="w-full flex items-start gap-2 p-3 text-left hover:bg-amber-950/30 transition-colors"
                        >
                          <ChevronRight className={`w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5 transition-transform ${expandedProvisions.has(idx) ? 'rotate-90' : ''}`} />
                          <span className="text-sm text-amber-200 font-medium">{provision.title}</span>
                        </button>
                        {expandedProvisions.has(idx) && (
                          <div className="px-3 pb-3 pl-9 space-y-3 border-t border-amber-900/30 bg-amber-950/20">
                            <div className="pt-3">
                              <span className="text-xs font-mono text-amber-600 uppercase tracking-wider">Details</span>
                              <p className="text-sm text-amber-100/80 mt-1">{provision.detail}</p>
                            </div>
                            <div className="bg-amber-900/20 p-2 rounded border border-amber-800/40">
                              <span className="text-xs font-mono text-amber-500 uppercase tracking-wider">Impact Assessment</span>
                              <p className="text-sm text-amber-200 mt-1">{provision.impact}</p>
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  {clauseDetails[modalData.row.toString()]?.amendments?.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-amber-900/30">
                      <h3 className="text-xs font-mono text-amber-500 uppercase tracking-wider mb-4">
                        Related Amendments
                      </h3>
                      <div className="space-y-3">
                        {clauseDetails[modalData.row.toString()]?.amendments?.map((amendment, idx) => (
                          <div key={idx} className="bg-amber-950/30 rounded-lg p-3 border border-amber-900/30">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono text-amber-400">{amendment.id}</span>
                              <span
                                className={`text-xs px-2 py-0.5 rounded ${amendment.status === "Under Review"
                                  ? "bg-amber-900/50 text-amber-400"
                                  : "bg-red-900/50 text-red-400"
                                  }`}
                              >
                                {amendment.status}
                              </span>
                            </div>
                            <p className="text-sm text-amber-200 mt-2">{amendment.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-amber-900/30">
                    <h3 className="text-xs font-mono text-amber-500 uppercase tracking-wider mb-4">
                      Stakeholder Breakdown
                    </h3>
                    <div className="space-y-2">
                      {(() => {
                        const comments = getCommentsForCell(modalData.col, modalData.row)
                        const subtypes = getSubtypesFromComments(comments)
                        return subtypes.map((subtype, idx) => {
                          const count = comments.filter((c) => c.stakeholderSubtype === subtype).length
                          const icon =
                            modalData.col === "industry" ? (
                              <Building2 className="w-3 h-3" />
                            ) : modalData.col === "citizens" ? (
                              <User className="w-3 h-3" />
                            ) : modalData.col === "academic" ? (
                              <GraduationCap className="w-3 h-3" />
                            ) : modalData.col === "government" ? (
                              <Landmark className="w-3 h-3" />
                            ) : (
                              <Scale className="w-3 h-3" />
                            )
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-2 bg-amber-950/30 rounded border border-amber-900/30"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-amber-600">{icon}</span>
                                <span className="text-xs text-amber-200">{subtype}</span>
                              </div>
                              <span className="text-xs font-mono text-amber-400">{count}</span>
                            </div>
                          )
                        })
                      })()}
                    </div>
                  </div>
                </div>

                {/* Right Columns - Comments */}
                <div className="col-span-2 p-5 overflow-y-auto">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-mono text-amber-500 uppercase tracking-wider">
                      Representative Comments
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Filter className="w-3 h-3 text-amber-600" />
                        <select
                          value={modalSentimentFilter}
                          onChange={(e) =>
                            setModalSentimentFilter(e.target.value as "all" | "positive" | "negative" | "neutral")
                          }
                          className="text-xs bg-amber-950/50 border border-amber-900/40 rounded px-2 py-1 text-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        >
                          <option value="all">All Sentiment</option>
                          <option value="positive">Positive</option>
                          <option value="neutral">Neutral</option>
                          <option value="negative">Negative</option>
                        </select>
                        <select
                          value={modalSubtypeFilter}
                          onChange={(e) => setModalSubtypeFilter(e.target.value)}
                          className="text-xs bg-amber-950/50 border border-amber-900/40 rounded px-2 py-1 text-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        >
                          <option value="all">All Types</option>
                          {getSubtypesFromComments(getCommentsForCell(modalData.col, modalData.row)).map((subtype) => (
                            <option key={subtype} value={subtype}>
                              {subtype}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {getFilteredModalComments().length === 0 ? (
                      <div className="text-center py-8 text-amber-600 text-sm">
                        No comments match the current filters
                      </div>
                    ) : (
                      getFilteredModalComments().map((comment) => (
                        <div
                          key={comment.id}
                          className={`
                            rounded-lg p-4 border transition-colors cursor-pointer
                            ${comment.sentiment === "negative"
                              ? "bg-red-950/20 border-red-900/40 hover:bg-red-950/30"
                              : comment.sentiment === "positive"
                                ? "bg-emerald-950/20 border-emerald-900/40 hover:bg-emerald-950/30"
                                : "bg-amber-950/20 border-amber-900/40 hover:bg-amber-950/30"
                            }
                          `}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-mono text-amber-600">{comment.id}</span>
                                <span className="text-xs text-amber-700">•</span>
                                <span className="text-xs text-amber-500">{comment.date}</span>
                                <span className="text-xs px-1.5 py-0.5 rounded bg-amber-900/30 text-amber-400">
                                  {comment.stakeholderSubtype}
                                </span>
                                {comment.rage >= 4 && (
                                  <span className="text-xs px-1.5 py-0.5 rounded bg-red-900/50 text-red-400 font-mono">
                                    HIGH INTENSITY
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-amber-100">{comment.stakeholder}</p>
                              <p
                                className={`text-sm mt-1 font-medium ${comment.sentiment === "negative"
                                  ? "text-red-300"
                                  : comment.sentiment === "positive"
                                    ? "text-emerald-300"
                                    : "text-amber-300"
                                  }`}
                              >
                                {comment.summary}
                              </p>
                              <p className="text-sm text-amber-400/80 mt-2 leading-relaxed">"{comment.excerpt}"</p>
                            </div>

                            <div
                              className={`
                              flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center
                              ${comment.sentiment === "negative"
                                  ? "bg-red-900/40"
                                  : comment.sentiment === "positive"
                                    ? "bg-emerald-900/40"
                                    : "bg-amber-900/40"
                                }
                            `}
                            >
                              {comment.sentiment === "negative" ? (
                                <TrendingDown className="w-5 h-5 text-red-400" />
                              ) : comment.sentiment === "positive" ? (
                                <TrendingUp className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <span className="text-amber-400">—</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Bottom action bar */}
                  <div className="mt-6 pt-4 border-t border-amber-900/30 flex items-center justify-between">
                    <p className="text-xs text-amber-700">
                      Showing {getFilteredModalComments().length} of{" "}
                      {
                        heatmapData[modalData.row].stakeholders[
                          modalData.col as keyof (typeof heatmapData)[0]["stakeholders"]
                        ].comments
                      }{" "}
                      comments
                    </p>
                    <div className="flex items-center gap-3">
                      <button className="px-4 py-2 text-xs font-mono text-amber-400 bg-amber-950/50 hover:bg-amber-900/50 rounded-lg border border-amber-900/40 transition-colors">
                        Export Selection
                      </button>
                      <button
                        onClick={handleOpenInvestigation}
                        className="px-4 py-2 text-xs font-mono text-zinc-900 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors"
                      >
                        Open Full Investigation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
