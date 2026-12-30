"use client"

import { Button } from "@/components/ui/button"
import { Download, CheckCircle } from "lucide-react"

export function CabinetBriefScreen() {
  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <div className="min-h-full bg-background">
      {/* Print-optimized container */}
      <div className="max-w-4xl mx-auto p-8 print:p-0 relative">
        <div className="flex justify-end mb-6 print:hidden">
          <Button onClick={handleDownloadPDF} variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </div>

        <article id="brief-container" className="prose prose-sm dark:prose-invert max-w-none font-sans print:font-sans print:prose-headings:text-black print:prose-p:text-black print:text-black print:bg-white print:p-8 print:max-w-full print:shadow-none">
          {/* Header - Matches Backend Template */}
          <div className="hidden print:block mb-8 text-center border-b-2 border-gray-800 pb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-black mb-2">SECRET / CABINET CONFIDENTIAL</p>
            <h1 className="text-2xl font-bold text-[#00008B] mb-2 uppercase">Comprehensive Policy Analysis Report</h1>
            <div className="flex justify-between text-sm text-black mt-4 px-10">
              <p><strong>Date:</strong> {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p><strong>Subject:</strong> Multi-Clause Amendment Recommendations</p>
            </div>
          </div>

          {/* 1. Executive Summary */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-black dark:text-blue-300 border-b border-gray-300 dark:border-gray-700 pb-1 mb-4">1. Executive Summary</h2>
            <p className="mb-4 text-justify text-foreground">
              This comprehensive cabinet note analyzes <b>10,000+ approved public submissions</b> across distinct policy clauses.
              The analysis employs causal inference modeling (EconML) to identify optimal intervention packages.
            </p>
            <div className="bg-blue-50/50 dark:bg-blue-900/20 print:bg-gray-100 p-4 rounded-md border border-blue-100 dark:border-blue-800 print:border-gray-200">
              <h3 className="font-bold text-[#00008B] dark:text-blue-400 mb-2 text-sm uppercase">Key Findings</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-foreground">
                <li>Overall public sentiment: <b className="text-red-600 dark:text-red-400">NEGATIVE</b> (Avg Score: -0.45)</li>
                <li>High-friction clauses (&gt;50% opposition): <b>3</b> (Clause 8, 17, 92)</li>
                <li>Average amendment success probability (with interventions): <b className="text-green-600 dark:text-green-400">68.5%</b></li>
              </ul>
            </div>
          </section>

          {/* 2. Current Situation Assessment */}
          <section className="mb-8 keep-together">
            <h2 className="text-xl font-bold text-black dark:text-blue-300 border-b border-gray-300 dark:border-gray-700 pb-1 mb-4">2. Current Situation Assessment</h2>
            <p className="mb-4 text-foreground">The following table summarizes the current status across affected policy clauses:</p>

            <div className="overflow-hidden border border-gray-300 dark:border-gray-700 rounded-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#808080] text-[#F5F5F5] print:bg-[#808080] print:text-[#F5F5F5]">
                  <tr>
                    <th className="p-2 border-r border-gray-400">Clause ID</th>
                    <th className="p-2 border-r border-gray-400">Sentiment</th>
                    <th className="p-2 border-r border-gray-400">Opposition</th>
                    <th className="p-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  <tr className="bg-white dark:bg-card print:bg-white text-black dark:text-foreground">
                    <td className="p-2 font-mono border-r dark:border-gray-700 border-gray-300">Clause 8</td>
                    <td className="p-2 border-r dark:border-gray-700 border-gray-300 text-red-600 dark:text-red-400 font-bold">NEGATIVE (-0.8)</td>
                    <td className="p-2 border-r dark:border-gray-700 border-gray-300">82.5%</td>
                    <td className="p-2 font-bold text-red-700 dark:text-red-400">CRITICAL</td>
                  </tr>
                  <tr className="bg-[#D3D3D3] dark:bg-muted/50 print:bg-[#D3D3D3] text-black dark:text-foreground">
                    <td className="p-2 font-mono border-r dark:border-gray-700 border-gray-300">Clause 17</td>
                    <td className="p-2 border-r dark:border-gray-700 border-gray-300 text-orange-600 dark:text-orange-400 font-bold">MIXED (-0.2)</td>
                    <td className="p-2 border-r dark:border-gray-700 border-gray-300">45.0%</td>
                    <td className="p-2 font-bold text-orange-600 dark:text-orange-400">RISK</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Recommended Intervention Package */}
          <section className="mb-8 keep-together">
            <h2 className="text-xl font-bold text-black dark:text-blue-300 border-b border-gray-300 dark:border-gray-700 pb-1 mb-4">3. Recommended Intervention Package (Optimal)</h2>
            <p className="mb-4 text-foreground">Based on EconML analysis, the following interventions are recommended:</p>

            <div className="space-y-4">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-[#00008B] dark:text-blue-400 mb-2">Clause 8: Platform Social Security</h3>
                <ul className="list-none pl-0 space-y-1 text-foreground">
                  <li>• <b>Phased Implementation:</b> 3-year rollout timeline.</li>
                  <li>• <b>Welfare Cess:</b> 1-2% transaction levy (passed to consumer).</li>
                  <li>• <b>Sunset Clause:</b> Mandatory review after 5 years.</li>
                </ul>
                <p className="mt-2 text-sm italic text-gray-600 dark:text-gray-400">Projected lift: <span className="text-green-600 dark:text-green-400 font-bold">+24%</span> legislative success probability.</p>
              </div>
              <div className="mb-4">
                <h3 className="text-lg font-bold text-[#00008B] dark:text-blue-400 mb-2">Clause 17: Data Localization</h3>
                <ul className="list-none pl-0 space-y-1 text-foreground">
                  <li>• <b>Trusted Geographies:</b> Allow transfer to listed friendly nations.</li>
                  <li>• <b>MSME Exemption:</b> Startups &lt; ₹50 Cr exempt from hard localization.</li>
                </ul>
                <p className="mt-2 text-sm italic text-gray-600 dark:text-gray-400">Projected lift: <span className="text-green-600 dark:text-green-400 font-bold">+18%</span> legislative success probability.</p>
              </div>
            </div>
          </section>

          {/* 4. Counterfactual Validation */}
          <section className="mb-8 keep-together">
            <h2 className="text-xl font-bold text-black dark:text-blue-300 border-b border-gray-300 dark:border-gray-700 pb-1 mb-4">4. Counterfactual Validation (EconML)</h2>
            <div className="grid grid-cols-2 gap-8 print:block print:space-y-4">
              <div className="bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/30 print:bg-transparent print:border-0 print:p-0">
                <h3 className="font-bold text-red-800 dark:text-red-400 mb-2 uppercase text-xs print:text-[#00008B] print:text-base print:normal-case">Without Interventions</h3>
                <ul className="list-disc pl-4 text-sm space-y-1 text-foreground">
                  <li>Est. Success: <b>35-45%</b></li>
                  <li>Projected Resistance: <b>HIGH</b></li>
                  <li>Aligns with failure: <i>Rajasthan Gig Workers Act (2023)</i></li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-900/10 p-4 border border-green-100 dark:border-green-900/30 print:bg-transparent print:border-0 print:p-0">
                <h3 className="font-bold text-green-800 dark:text-green-400 mb-2 uppercase text-xs print:text-[#00008B] print:text-base print:normal-case">With Intervention Package</h3>
                <ul className="list-disc pl-4 text-sm space-y-1 text-foreground">
                  <li>Est. Success: <b>68.5%</b></li>
                  <li>Projected Resistance: <b>LOW</b></li>
                  <li>Aligns with success: <i>Tamil Nadu Manual Workers Act (2020)</i></li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Conclusion */}
          <section className="mb-8 keep-together">
            <h2 className="text-xl font-bold text-black dark:text-blue-300 border-b border-gray-300 dark:border-gray-700 pb-1 mb-4">5. Conclusion</h2>
            <p className="mb-4 text-justify text-foreground">
              Adoption of the recommended intervention package is <b>strongly advised</b>.
              The projected success rate increase of <b>+28.5 percentage points</b> represents substantial risk mitigation.
            </p>
            <div className="border-l-4 border-[#00008B] dark:border-blue-400 pl-4 py-1 bg-gray-50 dark:bg-muted/20 print:bg-white">
              <p className="font-bold text-sm text-[#00008B] dark:text-blue-400 uppercase mb-1">Recommendation</p>
              <p className="font-bold text-lg text-foreground">PROCEED WITH AMENDMENTS</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Timeline: Execute within 30 days.</p>
            </div>
          </section>

          {/* Footer */}
          <div className="hidden print:block mt-12 pt-4 border-t border-gray-300 text-center">
            <p className="text-[10px] text-gray-500 italic">This document was generated using ARCANA AI Policy Assistant with EconML causal inference engine.</p>
          </div>
        </article>
      </div>
    </div>
  )
}
