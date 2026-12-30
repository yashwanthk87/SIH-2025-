"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="h-8 w-8 border border-border bg-muted flex items-center justify-center">
        <div className="w-4 h-4" />
      </button>
    )
  }

  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "h-8 w-8 border border-border flex items-center justify-center",
        "transition-all duration-300 ease-out",
        "hover:border-primary/50 hover:bg-primary/10",
        "relative overflow-hidden group",
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Sun icon for light mode */}
      <Sun
        className={cn(
          "w-4 h-4 absolute transition-all duration-300 ease-out",
          isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100 text-primary",
        )}
      />
      {/* Moon icon for dark mode */}
      <Moon
        className={cn(
          "w-4 h-4 absolute transition-all duration-300 ease-out",
          isDark ? "opacity-100 rotate-0 scale-100 text-primary" : "opacity-0 -rotate-90 scale-0",
        )}
      />
      {/* Subtle glow on hover */}
      <div
        className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          isDark
            ? "bg-gradient-to-br from-blue-500/10 to-purple-500/10"
            : "bg-gradient-to-br from-yellow-500/10 to-orange-500/10",
        )}
      />
    </button>
  )
}
