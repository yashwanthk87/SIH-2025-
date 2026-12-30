"use client"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Search, FileText, MessageSquare, Bot } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  {
    id: "overview",
    label: "Overview",
    href: "/",
    icon: LayoutDashboard,
    description: "Situational awareness",
  },
  {
    id: "investigate",
    label: "Investigation",
    href: "/investigate",
    icon: Search,
    description: "Deep analysis",
  },
  {
    id: "brief",
    label: "Cabinet Brief",
    href: "/brief",
    icon: FileText,
    description: "Executive summary",
  },
  {
    id: "debate",
    label: "Live Debate",
    href: "/debate",
    icon: MessageSquare,
    description: "AI policy simulation",
  },
  {
    id: "agent",
    label: "Policy Agent",
    href: "/agent",
    icon: Bot,
    description: "Enhance comments",
  },
]

export function NavigationSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 border-r border-border bg-sidebar flex flex-col">
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
                "border border-transparent",
                isActive
                  ? "bg-primary/10 border-primary/30 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <Icon className="w-4 h-4" />
              <div className="flex flex-col">
                <span className="font-medium">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.description}</span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* System status - peripheral */}
      <div className="p-3 border-t border-border">
        <div className="px-3 py-2 text-xs text-muted-foreground">
          <p>Analysis v2.3</p>
          <p>Last sync: 2 min ago</p>
        </div>
      </div>
    </aside>
  )
}
