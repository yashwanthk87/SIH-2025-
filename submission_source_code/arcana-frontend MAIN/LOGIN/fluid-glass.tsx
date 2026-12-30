"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

interface FluidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  blur?: "sm" | "md" | "lg" | "xl"
  opacity?: number
}

export function FluidGlass({ children, className, blur = "lg", ...props }: FluidGlassProps) {
  const blurMap = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl",
  }

  return (
    <div
      className={cn(
        "relative border border-border",
        "bg-card/80 dark:bg-card/60",
        blurMap[blur],
        "shadow-[0_8px_32px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
        "before:absolute before:inset-0",
        "before:bg-gradient-to-br before:from-foreground/5 before:via-transparent before:to-transparent",
        "before:pointer-events-none",
        "after:absolute after:inset-0",
        "after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]",
        "after:pointer-events-none",
        className,
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  )
}
