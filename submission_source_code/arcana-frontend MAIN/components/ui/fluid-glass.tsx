"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface FluidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode
}

export function FluidGlass({ children, className, ...props }: FluidGlassProps) {
    return (
        <div
            className={cn(
                "relative backdrop-blur-xl bg-card/30 border border-border/50",
                "shadow-2xl shadow-background/50",
                "before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/5 before:to-transparent before:pointer-events-none",
                "after:absolute after:inset-0 after:bg-gradient-to-tl after:from-secondary/5 after:to-transparent after:pointer-events-none",
                className
            )}
            {...props}
        >
            <div className="relative z-10">{children}</div>
        </div>
    )
}
