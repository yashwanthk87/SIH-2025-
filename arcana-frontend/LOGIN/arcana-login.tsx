"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Check, Shield, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { FluidGlass } from "./fluid-glass"
import { SpotlightCard } from "./spotlight-card"
import { ScrollReveal } from "./scroll-reveal"
import { ThemeToggle } from "@/components/dashboard/theme-toggle"

export function ArcanaLogin() {
  const router = useRouter()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [captchaChecked, setCaptchaChecked] = React.useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false)
  const [showHeader, setShowHeader] = React.useState(false)
  const [error, setError] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const loginSectionRef = React.useRef<HTMLDivElement>(null)

  // Handle password visibility toggle with fade animation
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(false)
    setTimeout(() => {
      setShowPassword(!showPassword)
      setIsPasswordVisible(true)
    }, 150)
  }

  React.useEffect(() => {
    setIsPasswordVisible(true)
  }, [])

  // Handle scroll for sticky header
  React.useEffect(() => {
    const handleScroll = () => {
      setShowHeader(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToLogin = () => {
    loginSectionRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Hardcoded credentials check
    if (email === "admin" && password === "1234") {
      // Store auth state in localStorage
      localStorage.setItem("arcana_auth", "true")
      localStorage.setItem("arcana_user", "admin")
      router.push("/")
    } else {
      setError("Invalid credentials. Use admin / 1234")
      setIsLoading(false)
    }
  }

  return (
    <div className="relative w-full overflow-x-hidden bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Sticky Arcana Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out",
          showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none",
        )}
      >
        <div className="backdrop-blur-md bg-background/80 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm font-[var(--font-oxanium)]">A</span>
            </div>
            <span className="text-xl font-semibold tracking-wide text-foreground font-[var(--font-oxanium)]">
              Arcana
            </span>
          </div>
        </div>
      </header>

      {/* Background gradient orbs */}
      <div className="fixed inset-0 bg-background">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <SpotlightCard spotlightSize={600} className="flex flex-col items-center">
          <FluidGlass className="px-8 py-12 md:px-16 md:py-16 max-w-3xl text-center">
            {/* Logo */}
            <div className="w-20 h-20 bg-primary flex items-center justify-center mb-8 mx-auto shadow-lg shadow-primary/25">
              <span className="text-primary-foreground font-bold text-3xl font-[var(--font-oxanium)]">A</span>
            </div>

            {/* Brand name */}
            <h2 className="text-2xl md:text-3xl font-semibold tracking-wide text-foreground font-[var(--font-oxanium)] mb-6">
              Arcana
            </h2>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground font-[var(--font-oxanium)] mb-6 text-balance">
              Rewamping the policy experience
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
              Intelligent analysis, real-time insights, and AI-powered solutions for modern policy management.
            </p>

            {/* Scroll indicator */}
            <button
              onClick={scrollToLogin}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            >
              <span className="text-sm tracking-wide">Scroll to login</span>
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </button>
          </FluidGlass>
        </SpotlightCard>
      </section>

      <section
        ref={loginSectionRef}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20"
      >
        {/* Side taglines - Desktop only */}
        <div className="hidden lg:flex absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 flex-col gap-6">
          {["Intelligent Analysis", "Real-time Insights", "Secure & Private", "AI-Powered"].map((tagline, index) => (
            <ScrollReveal key={tagline} delay={index * 150} direction="right">
              <span className="text-2xl xl:text-3xl font-light tracking-wide text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300 font-[var(--font-oxanium)]">
                {tagline}
              </span>
            </ScrollReveal>
          ))}
        </div>

        {/* Login Card */}
        <ScrollReveal delay={200}>
          <SpotlightCard spotlightSize={500}>
            <FluidGlass className="w-full max-w-md p-8 md:p-10">
              {/* Logo and Brand */}
              <div className="flex flex-col items-center mb-8">
                <div className="w-16 h-16 bg-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/25">
                  <span className="text-primary-foreground font-bold text-2xl font-[var(--font-oxanium)]">A</span>
                </div>
                <h1 className="text-2xl font-semibold tracking-wide text-foreground font-[var(--font-oxanium)]">
                  Arcana
                </h1>
                <p className="text-sm text-muted-foreground mt-1 tracking-wide">Sign in to continue</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 bg-destructive/10 border border-destructive/30 text-destructive text-sm text-center">
                    {error}
                  </div>
                )}

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-muted-foreground tracking-wide">
                    Username
                  </label>
                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin"
                    className={cn(
                      "w-full px-4 py-3",
                      "bg-card border border-border",
                      "text-foreground placeholder:text-muted-foreground/50",
                      "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50",
                      "transition-all duration-300",
                      "hover:border-border/80 hover:bg-card/80",
                    )}
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-muted-foreground tracking-wide">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={cn(
                        "w-full px-4 py-3 pr-12",
                        "bg-card border border-border",
                        "text-foreground placeholder:text-muted-foreground/50",
                        "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50",
                        "transition-all duration-300",
                        "hover:border-border/80 hover:bg-card/80",
                        isPasswordVisible ? "opacity-100" : "opacity-0",
                      )}
                      required
                    />
                    <button
                      type="button"
                      onClick={togglePasswordVisibility}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className={cn(
                        "absolute right-3 top-1/2 -translate-y-1/2",
                        "p-1.5",
                        "text-muted-foreground hover:text-foreground",
                        "hover:bg-muted",
                        "transition-all duration-200",
                        "focus:outline-none focus:ring-2 focus:ring-primary/50",
                      )}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* CAPTCHA */}
                <div
                  className={cn(
                    "flex items-center gap-3 p-4",
                    "bg-muted/30 border border-border",
                    "hover:bg-muted/50 transition-colors duration-300",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setCaptchaChecked(!captchaChecked)}
                    aria-label="Verify you are human"
                    className={cn(
                      "w-6 h-6 border-2 flex items-center justify-center",
                      "transition-all duration-300",
                      captchaChecked ? "bg-primary border-primary" : "border-border hover:border-muted-foreground",
                    )}
                  >
                    {captchaChecked && <Check className="w-4 h-4 text-primary-foreground" />}
                  </button>
                  <span className="text-sm text-muted-foreground">I&apos;m not a robot</span>
                  <Shield className="w-5 h-5 text-muted-foreground/40 ml-auto" />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={!captchaChecked || isLoading}
                  className={cn(
                    "w-full py-3.5 font-medium tracking-wide font-[var(--font-oxanium)]",
                    "bg-primary text-primary-foreground",
                    "shadow-lg shadow-primary/25",
                    "transition-all duration-300",
                    "hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background",
                    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg",
                  )}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    "Login"
                  )}
                </button>

                {/* Sign up link */}
                <p className="text-center text-sm text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <a
                    href="#"
                    className="text-primary hover:text-primary/80 transition-colors duration-200 underline-offset-4 hover:underline"
                  >
                    Sign up
                  </a>
                </p>
              </form>
            </FluidGlass>
          </SpotlightCard>
        </ScrollReveal>

        {/* Made by NLP Ninjas */}
        <ScrollReveal delay={400}>
          <p className="mt-12 text-sm text-muted-foreground/50 tracking-wide">made by NLP Ninjas</p>
        </ScrollReveal>
      </section>

      <section className="relative z-10 py-12 flex flex-col items-center justify-center gap-6 border-t border-border bg-background/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Toggle theme:</span>
          <ThemeToggle />
        </div>
        <p className="text-xs text-muted-foreground/40">© 2025 Arcana. All rights reserved.</p>
      </section>
    </div>
  )
}
