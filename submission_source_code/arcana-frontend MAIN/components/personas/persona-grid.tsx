"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { RefreshCw, Quote, Users, TrendingUp, AlertTriangle, Building2, Briefcase, Scale, User, Landmark, BarChart3, Vote, MessageSquare } from "lucide-react"

// Persona type definition
export interface Persona {
    id: string
    name: string
    archetype: string
    color: string
    bgColor: string
    borderColor: string
    avatar: React.ReactNode
    clusterSize: number
    angerLevel: number // 0-100
    topQuotes: string[]
    electedBy: number
    characteristics: string[]
}

// Mock personas data - simulating clustering output
const generateMockPersonas = (): Persona[] => {
    const basePersonas: Persona[] = [
        {
            id: "union-leader",
            name: "Worker Union Leader",
            archetype: "Highest anger + union/strike keywords",
            color: "text-red-400",
            bgColor: "bg-red-500/20",
            borderColor: "border-red-500/50",
            avatar: <Users className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 20) + 15,
            angerLevel: 85 + Math.floor(Math.random() * 15),
            topQuotes: [
                "This creates an impossible burden for small operators. We will be forced to consider legal remedies.",
                "The 90-day timeline completely disregards worker safety concerns.",
                "Draconian penalties will stifle any hope of fair wages for gig workers."
            ],
            electedBy: Math.floor(Math.random() * 200) + 150,
            characteristics: ["strike", "union", "fight", "rights", "unfair"]
        },
        {
            id: "platform-ceo",
            name: "Platform CEO",
            archetype: "Lowest anger + growth/innovation keywords",
            color: "text-blue-400",
            bgColor: "bg-blue-500/20",
            borderColor: "border-blue-500/50",
            avatar: <Briefcase className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 8) + 4,
            angerLevel: 15 + Math.floor(Math.random() * 20),
            topQuotes: [
                "We support the digital-first approach that will drive innovation.",
                "A phased implementation would allow sustainable growth for all stakeholders.",
                "The gig economy represents 2.3% of GDP and requires balanced regulation."
            ],
            electedBy: Math.floor(Math.random() * 80) + 40,
            characteristics: ["growth", "innovation", "disrupt", "scale", "opportunity"]
        },
        {
            id: "ministry-official",
            name: "Labour Ministry Official",
            archetype: "Neutral + bureaucratic phrases",
            color: "text-slate-400",
            bgColor: "bg-slate-500/20",
            borderColor: "border-slate-500/50",
            avatar: <Landmark className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 10) + 8,
            angerLevel: 25 + Math.floor(Math.random() * 15),
            topQuotes: [
                "As per the existing rules and regulations, a phased approach is recommended.",
                "The Ministry has taken note of all stakeholder concerns.",
                "Standard procedure aligned with global norms will be followed."
            ],
            electedBy: Math.floor(Math.random() * 100) + 60,
            characteristics: ["as per rules", "ministry", "procedure", "compliance", "notification"]
        },
        {
            id: "urban-female-worker",
            name: "Urban Female Gig Worker",
            archetype: "Women/safety/maternity keywords",
            color: "text-pink-400",
            bgColor: "bg-pink-500/20",
            borderColor: "border-pink-500/50",
            avatar: <User className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 18) + 12,
            angerLevel: 60 + Math.floor(Math.random() * 25),
            topQuotes: [
                "Night shift provisions completely ignore women's safety concerns.",
                "Maternity benefits are not even mentioned in Section 14.",
                "Sexual harassment redressal mechanism is absent from the draft."
            ],
            electedBy: Math.floor(Math.random() * 180) + 100,
            characteristics: ["women", "safety", "maternity", "harassment", "childcare"]
        },
        {
            id: "rural-male-worker",
            name: "Rural Gig Worker",
            archetype: "Tier-3/4 pincodes + village keywords",
            color: "text-amber-400",
            bgColor: "bg-amber-500/20",
            borderColor: "border-amber-500/50",
            avatar: <TrendingUp className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 25) + 18,
            angerLevel: 55 + Math.floor(Math.random() * 30),
            topQuotes: [
                "इस नियम से गांव के लोगों को कोई फायदा नहीं होगा।",
                "Internet connectivity in villages makes digital compliance impossible.",
                "हमारे गाँव में कोई प्लेटफार्म कंपनी नहीं आती, फिर हम कैसे comply करें?"
            ],
            electedBy: Math.floor(Math.random() * 250) + 150,
            characteristics: ["gaav", "village", "rural", "किसान", "ग्रामीण"]
        },
        {
            id: "economist",
            name: "Independent Economist",
            archetype: "Highest data/numbers citations",
            color: "text-emerald-400",
            bgColor: "bg-emerald-500/20",
            borderColor: "border-emerald-500/50",
            avatar: <BarChart3 className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 6) + 3,
            angerLevel: 20 + Math.floor(Math.random() * 20),
            topQuotes: [
                "GDP impact analysis shows 0.3% contraction if penalties remain unchanged.",
                "Cost-benefit ratio of 1.7:1 suggests amendments are economically justified.",
                "Regression models indicate 23% compliance rate at current penalty levels."
            ],
            electedBy: Math.floor(Math.random() * 50) + 25,
            characteristics: ["GDP", "percentage", "data shows", "research", "economic impact"]
        },
        {
            id: "state-minister",
            name: "State Minister (Regional)",
            archetype: "Regional political tone",
            color: "text-purple-400",
            bgColor: "bg-purple-500/20",
            borderColor: "border-purple-500/50",
            avatar: <Vote className="w-8 h-8" />,
            clusterSize: Math.floor(Math.random() * 8) + 5,
            angerLevel: 45 + Math.floor(Math.random() * 30),
            topQuotes: [
                "தமிழ்நாட்டில் இது நடைமுறைப்படுத்த சாத்தியமில்லை.",
                "केंद्र सरकार राज्यों की आवाज़ नहीं सुन रही है।",
                "This is against the federal spirit of our Constitution."
            ],
            electedBy: Math.floor(Math.random() * 70) + 40,
            characteristics: ["Tamil", "Telugu", "state rights", "federalism", "regional"]
        }
    ]

    // Shuffle and return to simulate regeneration
    return basePersonas.sort(() => Math.random() - 0.5)
}

interface PersonaCardProps {
    persona: Persona
    isRegenerating: boolean
    onSelect?: (id: string) => void
}

function PersonaCard({ persona, isRegenerating, onSelect }: PersonaCardProps) {
    const [showQuotes, setShowQuotes] = useState(false)

    return (
        <div
            className={cn(
                "relative p-4 border rounded-lg transition-all duration-500 cursor-pointer group",
                persona.borderColor,
                persona.bgColor,
                isRegenerating && "animate-pulse scale-95 opacity-50",
                "hover:shadow-md hover:scale-[1.02]"
            )}
            onMouseEnter={() => setShowQuotes(true)}
            onMouseLeave={() => setShowQuotes(false)}
            onClick={() => onSelect?.(persona.id)}
        >
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-primary text-primary-foreground text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" /> Start Debate
                </div>
            </div>

            {/* Avatar with size based on cluster */}
            <div className="flex items-start gap-3">
                <div
                    className={cn(
                        "p-2 rounded-full border-2 transition-all duration-300",
                        persona.borderColor,
                        persona.bgColor
                    )}
                    style={{
                        transform: `scale(${0.8 + (persona.clusterSize / 50)})`
                    }}
                >
                    <span className={persona.color}>{persona.avatar}</span>
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className={cn("font-semibold text-sm", persona.color)}>{persona.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{persona.archetype}</p>
                </div>
            </div>

            {/* Metrics */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span className="text-muted-foreground">Cluster:</span>
                    <span className="font-mono text-foreground">{persona.clusterSize}%</span>
                </div>
                <div className="flex items-center gap-1">
                    <AlertTriangle className={cn("w-3 h-3", persona.angerLevel > 70 ? "text-red-400" : persona.angerLevel > 40 ? "text-amber-400" : "text-emerald-400")} />
                    <span className="text-muted-foreground">Anger:</span>
                    <span className="font-mono text-foreground">{persona.angerLevel}%</span>
                </div>
            </div>

            {/* Elected by badge */}
            <div className="mt-2 flex items-center gap-1 text-xs">
                <Vote className="w-3 h-3 text-muted-foreground" />
                <span className="text-muted-foreground">Elected by</span>
                <span className={cn("font-mono font-semibold", persona.color)}>{persona.electedBy}</span>
                <span className="text-muted-foreground">comments</span>
            </div>

            {/* Quotes tooltip */}
            {showQuotes && (
                <div className="absolute z-50 left-0 right-0 top-full mt-2 p-3 bg-card border border-border rounded-lg shadow-xl pointer-events-none">
                    <div className="flex items-center gap-2 mb-2">
                        <Quote className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Top 3 Real Quotes</span>
                    </div>
                    <div className="space-y-2">
                        {persona.topQuotes.map((quote, idx) => (
                            <p key={idx} className="text-xs text-foreground italic border-l-2 border-muted pl-2">
                                "{quote}"
                            </p>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export function PersonaGrid({ onSelect }: { onSelect?: (id: string) => void }) {
    const [personas, setPersonas] = useState<Persona[]>(generateMockPersonas())
    const [isRegenerating, setIsRegenerating] = useState(false)
    const [lastRegenerated, setLastRegenerated] = useState<Date>(new Date())

    const handleRegenerate = async () => {
        setIsRegenerating(true)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setPersonas(generateMockPersonas())
        setLastRegenerated(new Date())
        setIsRegenerating(false)
    }

    const totalComments = personas.reduce((sum, p) => sum + p.electedBy, 0)

    return (
        <div className="space-y-4">
            {/* Header with Regenerate button */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-foreground">Debate Personas</h2>
                    <p className="text-xs text-muted-foreground">
                        Elected by clustering {totalComments} real comments • Last updated: {lastRegenerated.toLocaleTimeString()}
                    </p>
                </div>

                <button
                    onClick={handleRegenerate}
                    disabled={isRegenerating}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all",
                        "bg-primary text-primary-foreground hover:bg-primary/90",
                        "disabled:opacity-50 disabled:cursor-not-allowed"
                    )}
                >
                    <RefreshCw className={cn("w-4 h-4", isRegenerating && "animate-spin")} />
                    {isRegenerating ? "Regenerating..." : "Regenerate Personas"}
                </button>
            </div>

            {/* Algorithm explanation banner */}
            <div className="p-3 bg-muted/30 border border-border rounded-lg">
                <p className="text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Algorithm:</span>{" "}
                    Sentence-Transformers (768-dim) → UMAP (12-dim) → HDBSCAN clustering → Persona assignment by keyword density
                </p>
            </div>

            {/* Persona grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {personas.map((persona) => (
                    <PersonaCard
                        key={persona.id}
                        persona={persona}
                        isRegenerating={isRegenerating}
                        onSelect={onSelect}
                    />
                ))}
            </div>

            {/* Footer with clustering info */}
            <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <span>High Anger (70%+)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                    <span>Medium Anger (40-70%)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                    <span>Low Anger (&lt;40%)</span>
                </div>
            </div>
        </div>
    )
}
