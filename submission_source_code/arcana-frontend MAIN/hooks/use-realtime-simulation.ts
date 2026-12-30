"use client"

import { useState, useEffect, useCallback } from "react"

interface RealtimeData {
  totalSubmissions: number
  uniqueStakeholders: number
  newSinceLastSession: number
  supportPct: number
  oppositionPct: number
  lastSync: Date
  lastChecked: Date
}

interface CriticalAlert {
  id: string
  type: "legal" | "stakeholder" | "campaign"
  title: string
  count: number
  acknowledged: boolean
  isNew?: boolean
}

const initialAlerts: CriticalAlert[] = [
  {
    id: "1",
    type: "legal",
    title: "Constitutional challenge cited",
    count: 3,
    acknowledged: false,
  },
  {
    id: "2",
    type: "stakeholder",
    title: "High-profile stakeholder objection",
    count: 2,
    acknowledged: false,
  },
  {
    id: "3",
    type: "campaign",
    title: "Coordinated submission detected",
    count: 1,
    acknowledged: true,
  },
]

const potentialNewAlerts: Omit<CriticalAlert, "id" | "acknowledged" | "isNew">[] = [
  { type: "legal", title: "New litigation threat identified", count: 1 },
  { type: "stakeholder", title: "Industry association submission flagged", count: 1 },
  { type: "campaign", title: "Template submission pattern detected", count: 1 },
  { type: "legal", title: "Retrospective application concern raised", count: 2 },
  { type: "stakeholder", title: "State government objection filed", count: 1 },
]

import { fetchStats } from "@/lib/api"

export function useRealtimeSimulation() {
  // ... (Data State)
  const [data, setData] = useState<RealtimeData>({
    totalSubmissions: 4847,
    uniqueStakeholders: 1203,
    newSinceLastSession: 312,
    supportPct: 38,
    oppositionPct: 47,
    lastSync: new Date("2025-12-09T00:00:00"), // Deterministic for SSR hydration
    lastChecked: new Date("2025-12-09T00:00:00"),
  })

  // Ref to track baseline approved count
  const initialApprovedCount = { current: 0 } // Use simple object or useRef if actual persistence across renders needed, but hook structure is fine

  const [alerts, setAlerts] = useState<CriticalAlert[]>(initialAlerts)
  const [hasNewData, setHasNewData] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    setData(prev => ({ ...prev, lastSync: new Date(), lastChecked: new Date() }))

    // Initial fetch to set baseline
    fetchStats().then(stats => {
      if (stats) {
        initialApprovedCount.current = 0 // Or set to stats.approved_comments if we want "New since LOAD"
      }
    })
  }, [])

  const formatLastSync = useCallback((date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return "Just now"
    if (diffMins === 1) return "1 min ago"
    if (diffMins < 60) return `${diffMins} min ago`

    const diffHours = Math.floor(diffMins / 60)
    if (diffHours === 1) return "1 hour ago"
    return `${diffHours} hours ago`
  }, [])

  const formatTimestamp = useCallback((date: Date) => {
    // Manually format to ensure consistency between Server (Node) and Client (Browser)
    // Format: "09 Dec 2025, 12:37 am IST"
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const day = date.getDate().toString().padStart(2, '0')
    const month = months[date.getMonth()]
    const year = date.getFullYear()

    let hours = date.getHours()
    const minutes = date.getMinutes().toString().padStart(2, '0')
    const ampm = hours >= 12 ? 'pm' : 'am'

    hours = hours % 12
    if (hours === 0) hours = 12 // the hour '0' should be '12'

    const strTime = `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`

    return `${day} ${month} ${year}, ${strTime} IST`
  }, [])

  useEffect(() => {
    // Poll backend every 5 seconds
    const pollInterval = setInterval(async () => {
      const stats = await fetchStats()
      if (stats) {
        setData(prev => {
          const total = stats.total_comments
          const approved = (stats.approved_comments || 0) - initialApprovedCount.current // Calculate delta if needed, but for now just show total approved as "New"

          // Calculate percentages
          const dist = stats.stance_distribution || { support: 0, opposition: 0, neutral: 0 }
          const totalStance = dist.support + dist.opposition + dist.neutral
          const supportPct = totalStance > 0 ? (dist.support / totalStance) * 100 : 0
          const oppositionPct = totalStance > 0 ? (dist.opposition / totalStance) * 100 : 0

          // Determine if we have new data
          if (total !== prev.totalSubmissions) {
            setHasNewData(true)
            setTimeout(() => setHasNewData(false), 2000)
          }

          return {
            ...prev,
            totalSubmissions: total,
            newSinceLastSession: stats.approved_comments || 0, // "New" = Approved Count
            supportPct: Math.round(supportPct),
            oppositionPct: Math.round(oppositionPct),
            lastSync: new Date(),
          }
        })
      }
    }, 5000)

    // Simulate occasional new alerts (every 2-4 minutes)
    const alertInterval = setInterval(
      () => {
        if (Math.random() > 0.6) {
          const randomAlert = potentialNewAlerts[Math.floor(Math.random() * potentialNewAlerts.length)]
          const newAlert: CriticalAlert = {
            ...randomAlert,
            id: `new-${Date.now()}`,
            acknowledged: false,
            isNew: true,
          }
          setAlerts((prev) => [newAlert, ...prev.slice(0, 4)])
        }
      },
      120000 + Math.random() * 120000,
    )

    // Update lastChecked every minute
    const checkedInterval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        lastChecked: new Date(),
      }))
    }, 60000)

    return () => {
      clearInterval(pollInterval)
      clearInterval(alertInterval)
      clearInterval(checkedInterval)
    }
  }, [])

  const acknowledgeAlert = useCallback((alertId: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true, isNew: false } : a)))
  }, [])

  return {
    data,
    alerts,
    hasNewData,
    formatLastSync,
    formatTimestamp,
    acknowledgeAlert,
  }
}
