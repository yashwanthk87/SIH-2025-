import { Suspense } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { InvestigationScreen } from "@/components/dashboard/investigation-screen"

export default function InvestigatePage() {
  return (
    <DashboardLayout>
      <Suspense
        fallback={<div className="h-full flex items-center justify-center text-muted-foreground">Loading...</div>}
      >
        <InvestigationScreen />
      </Suspense>
    </DashboardLayout>
  )
}
