import type { ReactNode } from "react"
import { SystemHeader } from "./system-header"
import { NavigationSidebar } from "./navigation-sidebar"
import { AuthGuard } from "@/components/auth-guard"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background flex flex-col">
        <SystemHeader />
        <div className="flex flex-1">
          <NavigationSidebar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </AuthGuard>
  )
}
