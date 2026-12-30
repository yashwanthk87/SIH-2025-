import { CriticalAlertsZone } from "./critical-alerts-zone"
import { OrientationMetrics } from "./orientation-metrics"
import { ThematicAnalysis } from "./thematic-analysis"
import { WordCloudAnalysis } from "./word-cloud-analysis"
import { ReviewProgress } from "./review-progress"

export function OverviewScreen() {
  return (
    <div className="p-6 space-y-6">
      {/* ZONE 1 & 2: Primary Attention + Secondary Scan (horizontal top strip) */}
      <div className="flex gap-6">
        {/* Zone 1: Primary Attention - Critical Alerts (upper-left) */}
        <div className="w-80 flex-shrink-0">
          <CriticalAlertsZone />
        </div>

        {/* Zone 2: Secondary Scan - Orientation Metrics (upper-center to right) */}
        <div className="flex-1">
          <OrientationMetrics />
        </div>
      </div>

      {/* ZONE 3: Analytical Rest Zone (center, largest area) */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <ThematicAnalysis />
        </div>
        <div className="col-span-1">
          <WordCloudAnalysis />
        </div>
      </div>

      {/* ZONE 4: Peripheral Detail Zone (bottom) */}
      <div className="flex gap-6">
        <div className="flex-1">
          <ReviewProgress />
        </div>
      </div>
    </div>
  )
}
