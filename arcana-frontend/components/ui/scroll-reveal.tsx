"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode
    delay?: number
    direction?: "up" | "down" | "left" | "right"
}

export function ScrollReveal({
    children,
    className,
    delay = 0,
    direction = "up",
    ...props
}: ScrollRevealProps) {
    const [isVisible, setIsVisible] = React.useState(false)
    const ref = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setIsVisible(true), delay)
                    observer.unobserve(entry.target)
                }
            },
            { threshold: 0.1, rootMargin: "50px" }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => observer.disconnect()
    }, [delay])

    const getInitialTransform = () => {
        switch (direction) {
            case "up": return "translateY(30px)"
            case "down": return "translateY(-30px)"
            case "left": return "translateX(30px)"
            case "right": return "translateX(-30px)"
            default: return "translateY(30px)"
        }
    }

    return (
        <div
            ref={ref}
            className={cn("transition-all duration-700 ease-out", className)}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translate(0)" : getInitialTransform(),
            }}
            {...props}
        >
            {children}
        </div>
    )
}
