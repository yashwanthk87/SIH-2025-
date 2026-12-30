"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightSize?: number
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className,
  spotlightSize = 400,
  spotlightColor,
  ...props
}: SpotlightCardProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = React.useState(false)
  const [isMobile, setIsMobile] = React.useState(false)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isMobile) return
    const rect = containerRef.current.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const effectiveSpotlightColor = React.useMemo(() => {
    if (spotlightColor) return spotlightColor
    if (!mounted) return "transparent"

    // Use CSS custom property values that work with both themes
    return resolvedTheme === "dark"
      ? "rgba(152, 101, 86, 0.2)" // warm primary tint for dark mode
      : "rgba(69, 46, 43, 0.12)" // warm primary tint for light mode
  }, [spotlightColor, mounted, resolvedTheme])

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <div
        className={cn(
          "pointer-events-none absolute -inset-px transition-opacity duration-500",
          isMobile ? "opacity-100" : isHovered ? "opacity-100" : "opacity-0",
        )}
        style={{
          background: isMobile
            ? `radial-gradient(${spotlightSize}px circle at 50% 50%, ${effectiveSpotlightColor}, transparent 70%)`
            : `radial-gradient(${spotlightSize}px circle at ${position.x}px ${position.y}px, ${effectiveSpotlightColor}, transparent 70%)`,
        }}
      />
      <div
        className={cn(
          "pointer-events-none absolute -inset-4 transition-opacity duration-700 blur-2xl",
          isMobile ? "opacity-50" : isHovered ? "opacity-60" : "opacity-0",
        )}
        style={{
          background: isMobile
            ? `radial-gradient(${spotlightSize * 1.2}px circle at 50% 50%, ${effectiveSpotlightColor}, transparent 60%)`
            : `radial-gradient(${spotlightSize * 1.2}px circle at ${position.x}px ${position.y}px, ${effectiveSpotlightColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
