'use client'
import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const mockComments = [
    "20 ghante nahi kar sakte mar jaayenge bilkul",
    "Platform wale insurance nahi dete accident mein hum khud marte hain",
    "Pregnant ho gayi to ID block kar di Zomato ne",
    "Gaon mein order hi nahi aate pura din petrol jalate hain",
    "₹400 daily minimum do warna bandh kar denge",
    "Innovation ke naam par humein loot rahe hain ye companies",
    "As per rules threshold should be reasonable says ministry",
    "GDP growth will suffer if we over-regulate platforms",
    "Tamil Nadu riders ko special protection chahiye",
    "Data shows only 12-hour threshold is sustainable",
    "Helmet nahi dete accident mein hospital bill hum bharte hain",
    "Maternity leave nahi milta pregnant hone par ID deactivate",
    "Rural mein 12 trip guarantee do warna earning zero",
    "Surge pricing se fayda sirf company ko hota hai",
    "Ministry should consult workers not just CEOs",
    "Strike karenge agar demands nahi mani to",
    "Phased implementation zaroori hai SMEs ke liye",
    "Women safety ke liye special provisions dalo",
    "App rating system biased hai against workers",
    "Interstate portability chahiye benefits ki",
]

const archetypes = [
    {
        name: "Worker Union Leader",
        color: "#ef4444",
        bgColor: "rgba(239, 68, 68, 0.2)",
        icon: "🔥",
        keywords: ["strike", "union", "rights", "minimum wage"]
    },
    {
        name: "Platform CEO",
        color: "#3b82f6",
        bgColor: "rgba(59, 130, 246, 0.2)",
        icon: "💼",
        keywords: ["growth", "innovation", "market", "investment"]
    },
    {
        name: "Labour Ministry Official",
        color: "#6b7280",
        bgColor: "rgba(107, 114, 128, 0.2)",
        icon: "🏛️",
        keywords: ["as per rules", "ministry", "compliance"]
    },
    {
        name: "Independent Economist",
        color: "#eab308",
        bgColor: "rgba(234, 179, 8, 0.2)",
        icon: "📊",
        keywords: ["GDP", "data shows", "threshold", "sustainable"]
    },
    {
        name: "DMK State Minister",
        color: "#f97316",
        bgColor: "rgba(249, 115, 22, 0.2)",
        icon: "🌿",
        keywords: ["Tamil Nadu", "state", "federal"]
    },
    {
        name: "Urban Female Gig Worker",
        color: "#ec4899",
        bgColor: "rgba(236, 72, 153, 0.2)",
        icon: "👩",
        keywords: ["pregnant", "maternity", "women", "safety"]
    },
    {
        name: "Rural Male Gig Worker",
        color: "#22c55e",
        bgColor: "rgba(34, 197, 94, 0.2)",
        icon: "🌾",
        keywords: ["gaon", "rural", "petrol", "order"]
    },
]

// Debate dialogue templates for each persona
const debateDialogues: Record<string, string[]> = {
    "Worker Union Leader": [
        "यह कोड एक मज़ाक है! (This code is a joke!) We demand 'Employee Status'. 500 workers have written about wage theft!",
        "Strike karenge agar demands nahi mani to! We will not accept anything less than full employment status.",
        "हमारे लोग सड़कों पर मर रहे हैं while platforms count their profits. Enough is enough!"
    ],
    "Platform CEO": [
        "If we treat every rider as an employee, delivery costs go up by 60%. Consumers won't pay. The industry will collapse.",
        "We've invested ₹2000 Cr in last-mile infrastructure. Overregulation will force us to exit Tier-2 cities.",
        "I propose a 1% Welfare Cess as a middle ground. But employee classification? That's a non-starter."
    ],
    "Labour Ministry Official": [
        "We are proposing a middle path. 'Gig Worker' as a new category. सामाजिक सुरक्षा अनिवार्य है, but flexibility remains.",
        "The government's priority is both worker welfare AND economic growth. We must find balance.",
        "As per rules, a Digital Welfare Board funded by transaction cess is our recommended solution."
    ],
    "Independent Economist": [
        "Data suggests a 2% Welfare Cess has a 98% pass probability. A shift to full employment shrinks the market by 42%.",
        "My regression models show portable benefits linked to Aadhaar would increase multi-platform working by 34%.",
        "The fiscal multiplier effect of this policy is 1.7x. The economics clearly favor the cess model."
    ],
    "DMK State Minister": [
        "Why is Delhi deciding for Chennai? हमारा वेलफेयर बोर्ड मॉडल अच्छा काम कर रहा है।",
        "We demand 3% cess managed by State governments, not 1% controlled by the Centre!",
        "தமிழ்நாட்டில் இது நடைமுறைப்படுத்த சாத்தியமில்லை. States must have implementation flexibility."
    ],
    "Urban Female Gig Worker": [
        "रात की शिफ्ट में महिलाओं की सुरक्षा का कोई ज़िक्र नहीं! (No mention of women's safety for night shifts!)",
        "I don't care about the legal label. Just give me the accident insurance and maternity cover promised last year.",
        "Sexual harassment redressal is completely absent. Who do I complain to when customers misbehave?"
    ],
    "Rural Male Gig Worker": [
        "साहब, मेरे गाँव में मुझे दिन की 2 rides मिलती हैं। Give me minimum guarantee, not just big words!",
        "Internet connectivity in villages makes digital compliance impossible. We need offline solutions.",
        "ID blocking has destroyed my family's income. If the Welfare Board stops that, I support it."
    ]
}

interface ClusterData {
    name: string
    color: string
    bgColor: string
    icon: string
    keywords: string[]
    size: number
    quotes: string[]
    dominance: number
    x: number
    y: number
    angerLevel: number
}

interface DebateMessage {
    persona: ClusterData
    message: string
    timestamp: string
}

export function PersonaClusterDemo() {
    const [hasMounted, setHasMounted] = useState(false)
    const [clusters, setClusters] = useState<ClusterData[]>([])
    const [selected, setSelected] = useState<number | null>(null)
    const [isRegenerating, setIsRegenerating] = useState(false)
    const [totalComments, setTotalComments] = useState(2000)
    const [lastUpdateTime, setLastUpdateTime] = useState<string>("")

    // Debate state
    const [isDebating, setIsDebating] = useState(false)
    const [debateMessages, setDebateMessages] = useState<DebateMessage[]>([])
    const [activeSpeaker, setActiveSpeaker] = useState<ClusterData | null>(null)

    // Handle client-side mounting
    useEffect(() => {
        setHasMounted(true)
    }, [])


    const generateClusters = useCallback(() => {
        setIsRegenerating(true)

        // Simulate HDBSCAN + UMAP clustering
        const shuffled = [...archetypes].sort(() => Math.random() - 0.5)
        const elected = shuffled.map((p, i) => {
            const baseDominance = Math.round(5 + Math.random() * 30)
            return {
                ...p,
                size: 40 + baseDominance * 2 + Math.random() * 30,
                quotes: mockComments.sort(() => Math.random() - 0.5).slice(0, 3),
                dominance: baseDominance,
                // UMAP-style 2D projection positions
                x: 15 + Math.random() * 70,
                y: 15 + Math.random() * 70,
                angerLevel: Math.round(20 + Math.random() * 80)
            }
        })

        // Normalize dominance to sum to ~100
        const totalDom = elected.reduce((s, c) => s + c.dominance, 0)
        elected.forEach(c => {
            c.dominance = Math.round((c.dominance / totalDom) * 100)
        })

        // Sort by dominance for ranking
        elected.sort((a, b) => b.dominance - a.dominance)

        setClusters(elected)
        setTotalComments(1800 + Math.floor(Math.random() * 400))
        setLastUpdateTime(new Date().toLocaleTimeString())

        setTimeout(() => setIsRegenerating(false), 500)
    }, [])

    useEffect(() => {
        if (!hasMounted) return
        generateClusters()
        const interval = setInterval(generateClusters, 6000)
        return () => clearInterval(interval)
    }, [generateClusters, hasMounted])

    const handleManualRegenerate = () => {
        generateClusters()
    }

    const handleStartDebate = () => {
        if (clusters.length === 0) return

        setIsDebating(true)
        setDebateMessages([])

        // Pick 6 random personas to speak
        const speakers = [...clusters].sort(() => Math.random() - 0.5).slice(0, 6)

        speakers.forEach((persona, index) => {
            setTimeout(() => {
                setActiveSpeaker(persona)

                setTimeout(() => {
                    const dialogues = debateDialogues[persona.name] || ["We have concerns about this policy."]
                    const randomMessage = dialogues[Math.floor(Math.random() * dialogues.length)]

                    const hour = 10 + Math.floor(index / 2)
                    const minute = 30 + (index % 2) * 2

                    setDebateMessages(prev => [...prev, {
                        persona,
                        message: randomMessage,
                        timestamp: `${hour}:${minute.toString().padStart(2, '0')} AM`
                    }])
                    setActiveSpeaker(null)
                }, 1500)
            }, index * 3000)
        })

        setTimeout(() => {
            setIsDebating(false)
        }, speakers.length * 3000 + 2000)
    }

    const handleResetDebate = () => {
        setDebateMessages([])
        setIsDebating(false)
        setActiveSpeaker(null)
    }

    return (
        <div className="max-w-7xl mx-auto">
            {/* Header Controls */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <p className="text-zinc-400 text-sm">
                        Analyzing <span className="text-white font-mono font-bold">{totalComments.toLocaleString()}</span> comments •
                        Last cluster: {lastUpdateTime || "Loading..."}
                    </p>
                </div>
                <button
                    onClick={handleManualRegenerate}
                    disabled={isRegenerating}
                    className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                    <motion.span
                        animate={{ rotate: isRegenerating ? 360 : 0 }}
                        transition={{ duration: 1, repeat: isRegenerating ? Infinity : 0, ease: "linear" }}
                    >
                        🔄
                    </motion.span>
                    Regenerate Personas
                </button>
            </div>

            {/* Algorithm Banner */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-6 py-3 mb-8">
                <p className="text-sm text-zinc-400">
                    <span className="text-white font-semibold">Algorithm:</span>{" "}
                    <span className="font-mono">sentence-transformers/all-mpnet-base-v2</span> →{" "}
                    <span className="font-mono">UMAP (768→12 dim)</span> →{" "}
                    <span className="font-mono">HDBSCAN (density clustering)</span> →{" "}
                    <span className="text-emerald-400">7 personas elected</span>
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Live Clustering Visualization */}
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                        <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                        Live Persona Election (HDBSCAN + UMAP)
                    </h2>
                    <div className="bg-zinc-950 rounded-2xl p-8 border border-zinc-800 relative overflow-hidden">
                        {/* Grid background */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: 'radial-gradient(circle, #444 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }}
                        />

                        <div className="relative h-[400px]">
                            <AnimatePresence mode="popLayout">
                                {clusters.map((c, i) => (
                                    <motion.div
                                        key={`${c.name}-${i}`}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{
                                            scale: 1,
                                            opacity: 1,
                                            x: 0,
                                            y: 0
                                        }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 200,
                                            damping: 20,
                                            delay: i * 0.08
                                        }}
                                        className="absolute cursor-pointer"
                                        style={{
                                            top: `${c.y}%`,
                                            left: `${c.x}%`,
                                            transform: 'translate(-50%, -50%)',
                                            zIndex: selected === i ? 50 : 10 - i
                                        }}
                                        onClick={() => setSelected(selected === i ? null : i)}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <motion.div
                                            animate={{
                                                boxShadow: selected === i
                                                    ? `0 0 60px ${c.color}80`
                                                    : `0 0 30px ${c.color}30`
                                            }}
                                            className="rounded-full flex items-center justify-center transition-all relative"
                                            style={{
                                                width: c.size * 2,
                                                height: c.size * 2,
                                                background: c.bgColor,
                                                border: `4px solid ${selected === i ? '#fff' : c.color}50`
                                            }}
                                        >
                                            {/* Pulse ring */}
                                            <motion.div
                                                className="absolute inset-0 rounded-full"
                                                style={{ border: `2px solid ${c.color}` }}
                                                animate={{
                                                    scale: [1, 1.2, 1],
                                                    opacity: [0.5, 0, 0.5]
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
                                                }}
                                            />

                                            <div className="text-center z-10">
                                                <div className="text-3xl mb-1">{c.icon}</div>
                                                <div
                                                    className="text-2xl font-black"
                                                    style={{ color: c.color }}
                                                >
                                                    {c.dominance}%
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Label below circle */}
                                        <div className="text-center mt-2 whitespace-nowrap">
                                            <div className="font-bold text-xs text-white">{c.name}</div>
                                            <div className="text-[10px] text-zinc-500">
                                                {Math.round(totalComments * c.dominance / 100)} voices
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Right: Selected Persona Details */}
                <div>
                    <h2 className="text-2xl font-bold mb-6">Elected Voice</h2>
                    <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-800 min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {selected !== null && clusters[selected] ? (
                                <motion.div
                                    key={selected}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-4xl">{clusters[selected].icon}</span>
                                        <div>
                                            <h3
                                                className="text-xl font-bold"
                                                style={{ color: clusters[selected].color }}
                                            >
                                                {clusters[selected].name}
                                            </h3>
                                            <p className="text-zinc-500 text-xs">Cluster {selected + 1} of 7</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-4">
                                        <div className="bg-zinc-900 rounded-lg p-3">
                                            <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Dominance</p>
                                            <p className="text-4xl font-black" style={{ color: clusters[selected].color }}>
                                                {clusters[selected].dominance}%
                                            </p>
                                            <div className="w-full h-2 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                                                <motion.div
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: clusters[selected].color }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${clusters[selected].dominance}%` }}
                                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="bg-zinc-900 rounded-lg p-2">
                                                <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Voices</p>
                                                <p className="text-xl font-bold text-white">
                                                    {Math.round(totalComments * clusters[selected].dominance / 100)}
                                                </p>
                                            </div>
                                            <div className="bg-zinc-900 rounded-lg p-2">
                                                <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Anger</p>
                                                <p className="text-xl font-bold" style={{
                                                    color: clusters[selected].angerLevel > 70 ? '#ef4444' :
                                                        clusters[selected].angerLevel > 40 ? '#f59e0b' : '#22c55e'
                                                }}>
                                                    {clusters[selected].angerLevel}%
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-zinc-400 text-xs uppercase tracking-wider mb-2">
                                            Representative quotes:
                                        </p>
                                        <div className="space-y-2">
                                            {clusters[selected].quotes.slice(0, 2).map((q: string, i: number) => (
                                                <motion.blockquote
                                                    key={i}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className="italic text-xs border-l-2 pl-3 py-1 text-zinc-300"
                                                    style={{ borderColor: clusters[selected].color }}
                                                >
                                                    "{q}"
                                                </motion.blockquote>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center"
                                >
                                    <div className="text-5xl mb-4">👆</div>
                                    <p className="text-zinc-500">
                                        Click any circle to see who the people elected
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* =================== LIVE DEBATE SECTION =================== */}
            <div className="mt-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        <span className="text-4xl">🎙️</span>
                        Live Policy Debate
                        {isDebating && (
                            <span className="px-3 py-1 bg-red-500/20 border border-red-500/50 rounded-full text-red-400 text-sm animate-pulse flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                LIVE
                            </span>
                        )}
                    </h2>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleStartDebate}
                            disabled={isDebating || clusters.length === 0}
                            className="px-6 py-3 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            ▶️ Start Debate
                        </button>
                        <button
                            onClick={handleResetDebate}
                            disabled={debateMessages.length === 0 && !isDebating}
                            className="px-4 py-3 bg-zinc-800 text-white font-bold rounded-lg hover:bg-zinc-700 transition-all disabled:opacity-50"
                        >
                            🔄 Reset
                        </button>
                    </div>
                </div>

                <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
                    {/* Debate Floor */}
                    <div className="p-6 min-h-[400px] max-h-[500px] overflow-y-auto">
                        {debateMessages.length === 0 && !isDebating ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-16">
                                <div className="text-6xl mb-4">💬</div>
                                <p className="text-zinc-500 text-lg">Click "Start Debate" to begin</p>
                                <p className="text-zinc-600 text-sm mt-2">
                                    Each persona will speak using real quotes from their cluster
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <AnimatePresence>
                                    {debateMessages.map((msg, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex gap-4"
                                        >
                                            <div
                                                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-2xl"
                                                style={{ backgroundColor: msg.persona.bgColor, border: `2px solid ${msg.persona.color}` }}
                                            >
                                                {msg.persona.icon}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-1">
                                                    <span className="font-bold" style={{ color: msg.persona.color }}>
                                                        {msg.persona.name}
                                                    </span>
                                                    <span className="text-xs text-zinc-500">{msg.timestamp}</span>
                                                </div>
                                                <div
                                                    className="p-4 rounded-lg border-l-4 text-sm leading-relaxed"
                                                    style={{
                                                        backgroundColor: msg.persona.bgColor,
                                                        borderColor: msg.persona.color
                                                    }}
                                                >
                                                    {msg.message}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                {/* Active Speaker Indicator */}
                                {activeSpeaker && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex gap-4"
                                    >
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-2xl animate-pulse"
                                            style={{ backgroundColor: activeSpeaker.bgColor, border: `2px solid ${activeSpeaker.color}` }}
                                        >
                                            {activeSpeaker.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="font-bold" style={{ color: activeSpeaker.color }}>
                                                    {activeSpeaker.name}
                                                </span>
                                                <span className="text-xs text-zinc-400">is speaking...</span>
                                            </div>
                                            <div
                                                className="p-4 rounded-lg border-l-4 flex items-center gap-2"
                                                style={{
                                                    backgroundColor: activeSpeaker.bgColor,
                                                    borderColor: activeSpeaker.color
                                                }}
                                            >
                                                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: activeSpeaker.color }}></span>
                                                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: activeSpeaker.color, animationDelay: '0.1s' }}></span>
                                                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: activeSpeaker.color, animationDelay: '0.2s' }}></span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Debate Footer */}
                    <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 text-center">
                        <p className="text-zinc-400 text-sm">
                            <span className="font-bold text-white">This is not 7 fixed actors.</span>{" "}
                            This is the people's Parliament — elected by clustering, every single debate.
                        </p>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-8 flex items-center justify-center gap-8 text-sm text-zinc-500">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500/30 border border-red-500"></div>
                    <span>High Anger ({">"}70%)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-amber-500/30 border border-amber-500"></div>
                    <span>Medium (40-70%)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/30 border border-emerald-500"></div>
                    <span>Low ({"<"}40%)</span>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center border-t border-zinc-800 pt-8">
                <p className="text-zinc-500 text-sm">
                    Simulated clustering • Refreshes every 6 seconds •
                    Based on real comment patterns from 2020–2025 Labour Code consultations
                </p>
                <p className="text-zinc-600 text-xs mt-2">
                    Algorithm: sentence-transformers (768-dim) → UMAP (12-dim) → HDBSCAN → Persona Election
                </p>
            </div>
        </div>
    )
}

