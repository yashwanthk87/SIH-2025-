"use client"

import { Shield, RefreshCw } from "lucide-react"
import { useRealtimeSimulation } from "@/hooks/use-realtime-simulation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

export function SystemHeader() {
  const { data, hasNewData, formatTimestamp, formatLastSync } = useRealtimeSimulation()

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Government seal / institutional anchor */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-primary/50 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">
              Ministry of Corporate Affairs
            </span>
            <span className="text-sm font-medium text-foreground">Stakeholder Comment Analysis System</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Data provenance - with live sync indicator */}
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Draft Companies Amendment Bill, 2025</p>
          <div className="flex items-center justify-end gap-2">
            <div className={cn("flex items-center gap-1", hasNewData && "animate-pulse")}>
              <RefreshCw className={cn("w-3 h-3 text-muted-foreground", hasNewData && "animate-spin text-secondary")} />
              <p className={cn("text-xs", hasNewData ? "text-secondary" : "text-muted-foreground")}>
                Last sync: {formatLastSync(data.lastSync)}
              </p>
            </div>
          </div>
        </div>

        <ThemeToggle />

        {/* User context */}
        <div className="h-8 w-8 border border-border bg-muted flex items-center justify-center">
          <span className="text-xs font-medium text-muted-foreground">AK</span>
        </div>
      </div>
    </header>
  )
}
