"use client"

import * as React from "react"
import { X, ChevronDown, ChevronRight, FileText, Users, AlertTriangle, Scale } from "lucide-react"
import { cn } from "@/lib/utils"

interface PolicySection {
    section: string
    title: string
    fullText: string
    keyProvisions: { title: string; detail: string; impact: string }[]
    relatedComments?: number
    sentimentBreakdown?: { positive: number; negative: number; neutral: number }
}

// Policy section data for common sections
const POLICY_SECTIONS: Record<string, PolicySection> = {
    "Section 14(2)": {
        section: "Section 14(2)",
        title: "Compliance Timeline",
        fullText: `Section 14(2) - Compliance Timeline and Implementation Schedule

(1) Every regulated entity shall achieve full compliance with the provisions of this Act within ninety days from the date of notification in the Official Gazette.

(2) The compliance period specified in sub-section (1) shall commence from the first day of the month following such notification.

(3) Every regulated entity shall submit a compliance progress report to the designated authority at intervals of thirty days from the commencement of the compliance period.

(4) The compliance progress report shall contain—
   (a) details of steps taken towards compliance;
   (b) a statement of compliance achieved vis-à-vis compliance required;
   (c) anticipated challenges and proposed mitigation measures;
   (d) projected timeline for full compliance.

(5) Failure to submit the compliance progress report within the stipulated time shall attract a penalty as specified in Section 23.

(6) No extension of the compliance period shall be granted except by the Central Government on an application made in writing, setting forth reasons for the request, and such extension shall not exceed a period of ninety additional days.

Explanation: For the purposes of this section, "regulated entity" means any company, body corporate, partnership firm, or association of persons engaged in activities covered under this Act.`,
        keyProvisions: [
            {
                title: "90-day initial compliance window",
                detail: "All regulated entities must achieve full compliance within 90 days from the date of official gazette notification. This includes infrastructure, process, and documentation readiness.",
                impact: "High impact for large enterprises with complex compliance structures. MSMEs may struggle with resource constraints."
            },
            {
                title: "Mandatory 30-day progress reporting",
                detail: "Entities must submit progress reports every 30 days via the MCA portal, detailing compliance milestones achieved and pending items.",
                impact: "Creates administrative burden but ensures accountability and early detection of non-compliance."
            },
            {
                title: "Automatic penalties for milestone failures",
                detail: "Failure to meet interim milestones triggers automatic penalty notices without manual intervention. Penalties accrue daily until compliance is achieved.",
                impact: "Strong deterrent effect but may disproportionately affect smaller entities facing genuine difficulties."
            },
            {
                title: "Extension only with Ministry approval",
                detail: "Extensions can only be granted by the Ministry of Corporate Affairs through a formal application process with documented justification. Maximum 90 additional days.",
                impact: "Limits flexibility for entities facing unforeseen challenges. Process may be slow and bureaucratic."
            },
        ],
        relatedComments: 312,
        sentimentBreakdown: { positive: 15, negative: 67, neutral: 18 },
    },
    "Section 23": {
        section: "Section 23",
        title: "Penalty Provisions",
        fullText: `Section 23 - Penalties for Non-Compliance

(1) Any regulated entity which fails to comply with the provisions of this Act or the rules made thereunder shall be liable to a penalty which shall not be less than one-half per cent and not more than two per cent of its total annual turnover as per last audited financial statements.

(2) In case of continuing contravention, a further penalty which may extend to one lakh rupees for every day during which such failure continues shall be imposed.

(3) Where the contravention has been committed by a company—
   (a) every person who at the time of the contravention was in charge of, and was responsible for, the conduct of the business of the company shall be deemed to be guilty and shall be liable to be proceeded against and punished accordingly;
   (b) notwithstanding anything contained in clause (a), where the contravention has been committed with the consent or connivance of, or is attributable to any neglect on the part of any director, manager, secretary or other officer, such person shall also be deemed to be guilty.

(4) The penalties imposed under this section shall be in addition to any other liability which the defaulting entity may incur under any other law for the time being in force.

(5) Any penalty imposed under this section shall be recoverable as arrears of land revenue.`,
        keyProvisions: [
            {
                title: "Turnover-based penalty (0.5% to 2%)",
                detail: "Graduated penalty structure based on severity of violation and company turnover. Minimum 0.5% for minor violations, up to 2% for serious breaches.",
                impact: "Proportionate to size but may be existential threat for low-margin businesses."
            },
            {
                title: "Daily penalty for continuing violations",
                detail: "For continuing contraventions, additional penalty of up to ₹1 lakh per day until compliance is achieved.",
                impact: "Creates urgency but can accumulate to catastrophic levels for protracted issues."
            },
            {
                title: "Personal liability of officers",
                detail: "Directors and officers in charge of the business are personally liable for company's non-compliance.",
                impact: "Strong personal accountability but may deter qualified professionals from board positions."
            },
            {
                title: "Recovery as land revenue arrears",
                detail: "Unpaid penalties can be recovered as arrears of land revenue, enabling attachment of assets.",
                impact: "Powerful enforcement mechanism ensuring penalty collection."
            },
        ],
        relatedComments: 267,
        sentimentBreakdown: { positive: 22, negative: 58, neutral: 20 },
    },
    "Section 31(4)": {
        section: "Section 31(4)",
        title: "Director Liability",
        fullText: `Section 31(4) - Liability of Directors

(4) Without prejudice to the provisions of sub-section (1), where the company has failed to comply with any provision of this Act—

   (a) every director of the company shall be jointly and severally liable for such non-compliance unless he proves that the non-compliance was committed without his knowledge or that he had exercised all due diligence to prevent the commission of such non-compliance;

   (b) the liability of directors under clause (a) shall extend to payment of any penalty imposed on the company under Section 23;

   (c) a director who has reported the non-compliance to the Board of Directors and to the designated regulatory authority in writing shall be exempt from liability under this sub-section;

   (d) every company shall maintain Directors and Officers insurance coverage of not less than ten crore rupees to cover liabilities arising under this section.

Explanation: For the purposes of this sub-section, "due diligence" includes—
   (i) having obtained legal or professional advice in good faith;
   (ii) having put in place adequate systems and processes for compliance monitoring;
   (iii) having made reasonable inquiries into the matter.`,
        keyProvisions: [
            {
                title: "Joint and several liability",
                detail: "All directors are jointly and severally liable for company's compliance failures unless they can demonstrate due diligence and good faith efforts.",
                impact: "Creates strong incentive for oversight but may lead to excessive caution and slower decision-making."
            },
            {
                title: "Safe harbor for due diligence",
                detail: "Directors who obtained professional advice, implemented compliance systems, and made reasonable inquiries are protected.",
                impact: "Provides necessary protection while maintaining accountability."
            },
            {
                title: "Whistleblower protection",
                detail: "Directors who report non-compliance to the Board and regulatory authority in writing are exempt from liability.",
                impact: "Encourages internal reporting and early detection of issues."
            },
            {
                title: "Mandatory D&O insurance (₹10 crore)",
                detail: "All companies must maintain Directors & Officers liability insurance with minimum coverage of ₹10 crore.",
                impact: "Increases costs but provides necessary protection. May be challenging for smaller companies."
            },
        ],
        relatedComments: 189,
        sentimentBreakdown: { positive: 28, negative: 52, neutral: 20 },
    },
    "Section 67": {
        section: "Section 67",
        title: "Appeals Process",
        fullText: `Section 67 - Appeals

(1) Any person aggrieved by any order or decision made under this Act may prefer an appeal to the National Company Law Tribunal within thirty days from the date of communication of such order or decision.

(2) The National Company Law Tribunal may, if it is satisfied that the appellant was prevented by sufficient cause from filing the appeal within the said period, allow it to be filed within a further period not exceeding fifteen days.

(3) Every appeal under sub-section (1) shall be in such form, verified in such manner, and shall be accompanied by such fee as may be prescribed.

(4) On receipt of an appeal, the Tribunal may, after giving the parties to the appeal a reasonable opportunity of being heard, pass such orders thereon as it thinks fit, confirming, modifying or setting aside the order appealed against.

(5) Any person aggrieved by any order of the National Company Law Tribunal may file an appeal to the National Company Law Appellate Tribunal within sixty days from the date of communication of the order of the Tribunal.

(6) The Appellate Tribunal may grant conditional stay of the operation of the order appealed against, subject to such conditions including deposit of fifty per cent of the penalty amount as it may deem fit.`,
        keyProvisions: [
            {
                title: "Two-tier appellate structure",
                detail: "First appeal to National Company Law Tribunal (NCLT), second appeal to National Company Law Appellate Tribunal (NCLAT).",
                impact: "Ensures adequate judicial review but may lead to delays in final resolution."
            },
            {
                title: "30-day filing window",
                detail: "Appeals must be filed within 30 days of the order, with provision for 15-day extension for sufficient cause.",
                impact: "Provides reasonable timeline but may be tight for complex matters requiring detailed preparation."
            },
            {
                title: "Conditional stay provisions",
                detail: "Appellate authority may grant conditional stay on penalties during appeal, typically requiring 50% deposit.",
                impact: "Balances enforcement needs with due process rights."
            },
            {
                title: "Full hearing rights",
                detail: "Both parties get reasonable opportunity to be heard before the Tribunal passes any order.",
                impact: "Ensures procedural fairness and natural justice principles."
            },
        ],
        relatedComments: 156,
        sentimentBreakdown: { positive: 45, negative: 28, neutral: 27 },
    },
}

interface PolicySectionModalProps {
    isOpen: boolean
    onClose: () => void
    sectionRef?: string
}

export function PolicySectionModal({ isOpen, onClose, sectionRef = "Section 14(2)" }: PolicySectionModalProps) {
    const [expandedProvisions, setExpandedProvisions] = React.useState<Set<number>>(new Set())

    const section = POLICY_SECTIONS[sectionRef] || POLICY_SECTIONS["Section 14(2)"]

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

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-[95vw] h-[95vh] bg-zinc-950 border border-amber-900/60 rounded-lg shadow-2xl shadow-amber-900/20 overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 border-b border-amber-900/40 bg-amber-950/30 px-8 py-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-amber-900/30 rounded-lg flex items-center justify-center">
                                <FileText className="w-7 h-7 text-amber-400" />
                            </div>
                            <div>
                                <span className="text-sm font-mono text-amber-600 bg-amber-950/50 px-3 py-1 rounded inline-block mb-2">
                                    {section.section}
                                </span>
                                <h1 className="text-3xl font-bold text-amber-100 tracking-tight">
                                    {section.title}
                                </h1>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="p-3 rounded-lg bg-amber-950/50 hover:bg-amber-900/50 text-amber-500 hover:text-amber-300 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Stats bar */}
                    {section.sentimentBreakdown && (
                        <div className="flex items-center gap-8 mt-6 pt-6 border-t border-amber-900/30">
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-amber-500" />
                                <div>
                                    <p className="text-xs text-amber-700">Related Comments</p>
                                    <p className="text-xl font-bold text-amber-100">{section.relatedComments}</p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-amber-900/40" />

                            <div className="flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-red-400" />
                                <div>
                                    <p className="text-xs text-amber-700">Negative Sentiment</p>
                                    <p className="text-xl font-bold text-red-400">{section.sentimentBreakdown.negative}%</p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-amber-900/40" />

                            <div className="flex-1">
                                <p className="text-xs text-amber-700 mb-1">Sentiment Distribution</p>
                                <div className="flex h-3 w-full max-w-md overflow-hidden rounded">
                                    <div
                                        className="bg-emerald-500 transition-all"
                                        style={{ width: `${section.sentimentBreakdown.positive}%` }}
                                    />
                                    <div
                                        className="bg-amber-500 transition-all"
                                        style={{ width: `${section.sentimentBreakdown.neutral}%` }}
                                    />
                                    <div
                                        className="bg-red-500 transition-all"
                                        style={{ width: `${section.sentimentBreakdown.negative}%` }}
                                    />
                                </div>
                                <div className="flex gap-4 mt-1 text-xs">
                                    <span className="text-emerald-400">{section.sentimentBreakdown.positive}% +ve</span>
                                    <span className="text-amber-400">{section.sentimentBreakdown.neutral}% neutral</span>
                                    <span className="text-red-400">{section.sentimentBreakdown.negative}% -ve</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-0 h-full">
                        {/* Left: Full Text */}
                        <div className="border-r border-amber-900/40 p-8 overflow-y-auto bg-zinc-950">
                            <h2 className="text-sm font-mono text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Scale className="w-4 h-4" />
                                Full Legal Text
                            </h2>
                            <div className="bg-amber-950/20 border border-amber-900/30 rounded-lg p-6">
                                <pre className="text-sm text-amber-100/90 whitespace-pre-wrap font-sans leading-relaxed">
                                    {section.fullText}
                                </pre>
                            </div>
                        </div>

                        {/* Right: Key Provisions */}
                        <div className="p-8 overflow-y-auto bg-zinc-900/50">
                            <h2 className="text-sm font-mono text-amber-500 uppercase tracking-wider mb-4">
                                Key Provisions ({section.keyProvisions.length})
                            </h2>
                            <ul className="space-y-3">
                                {section.keyProvisions.map((provision, idx) => (
                                    <li key={idx} className="border border-amber-900/40 rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => toggleProvision(idx)}
                                            className="w-full flex items-start gap-3 p-4 text-left hover:bg-amber-950/30 transition-colors"
                                        >
                                            <ChevronRight
                                                className={cn(
                                                    "w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 transition-transform",
                                                    expandedProvisions.has(idx) && "rotate-90"
                                                )}
                                            />
                                            <span className="text-base text-amber-200 font-medium">{provision.title}</span>
                                        </button>
                                        {expandedProvisions.has(idx) && (
                                            <div className="px-4 pb-4 pl-12 space-y-4 border-t border-amber-900/30 bg-amber-950/20">
                                                <div className="pt-4">
                                                    <span className="text-xs font-mono text-amber-600 uppercase tracking-wider">Details</span>
                                                    <p className="text-sm text-amber-100/80 mt-2 leading-relaxed">{provision.detail}</p>
                                                </div>
                                                <div className="bg-amber-900/20 p-4 rounded border border-amber-800/40">
                                                    <span className="text-xs font-mono text-amber-500 uppercase tracking-wider">Impact Assessment</span>
                                                    <p className="text-sm text-amber-200 mt-2 leading-relaxed">{provision.impact}</p>
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
