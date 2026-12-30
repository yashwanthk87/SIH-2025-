
"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Cpu, Network, Zap, FileText, Check, AlertTriangle, ArrowRight } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { runNuclearOption, type NuclearOptionResponse, API_BASE } from "@/lib/api"
import { cn } from "@/lib/utils"

interface NuclearOptionModalProps {
    isOpen: boolean
    onClose: () => void
    commentText: string
    clauseId: string
}

export function NuclearOptionModal({ isOpen, onClose, commentText, clauseId }: NuclearOptionModalProps) {
    const [step, setStep] = useState<"idle" | "vectorizing" | "forest" | "optimizing" | "complete">("idle")
    const [data, setData] = useState<NuclearOptionResponse | null>(null)
    const [evaluatingIndex, setEvaluatingIndex] = useState(-1) // For grid animation

    // Reset when opened
    useEffect(() => {
        if (isOpen) {
            setStep("idle")
            setData(null)
            setEvaluatingIndex(-1)
        }
    }, [isOpen])

    const startProcess = async () => {
        setStep("vectorizing")

        // Fetch data
        const result = await runNuclearOption(commentText, clauseId)

        if (result) {
            // Fake animation delays for dramatic effect
            setTimeout(() => {
                setStep("forest")
                setTimeout(() => {
                    setStep("optimizing")
                    setData(result)

                    // Grid animation
                    let idx = 0
                    const interval = setInterval(() => {
                        setEvaluatingIndex(idx)
                        idx++
                        if (idx >= 16) {
                            clearInterval(interval)
                            setTimeout(() => setStep("complete"), 800)
                        }
                    }, 100) // Fast scan

                }, 2000)
            }, 2000)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-4xl bg-black/95 border-red-500/20 text-white p-0 overflow-hidden shadow-2xl shadow-red-900/20">
                <div className="flex h-[600px]">
                    {/* Left Panel: Status & Logs */}
                    <div className="w-1/3 border-r border-white/10 p-6 flex flex-col relative overflow-hidden">
                        <div className="absolute inset-0 bg-red-950/10 pointer-events-none" />

                        <div className="mb-8 relative z-10">
                            <h2 className="text-xl font-bold flex items-center gap-2 text-red-500">
                                <Zap className="w-5 h-5" />
                                THE NUCLEAR OPTION
                            </h2>
                            <p className="text-xs text-red-400/60 mt-1 font-mono uppercase tracking-widest">
                                EconML Optimization Engine
                            </p>
                        </div>

                        <div className="flex-1 space-y-6 relative z-10">
                            <AnimatePresence mode="popLayout">
                                {["vectorizing", "forest", "optimizing", "complete"].includes(step) && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                            <Network className="w-4 h-4 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-blue-100">Vectorization</p>
                                            <p className="text-xs text-blue-400/60">sentence-transformers (768-dim)</p>
                                        </div>
                                        {step !== "vectorizing" && <Check className="w-4 h-4 text-green-500 ml-auto" />}
                                    </motion.div>
                                )}

                                {["forest", "optimizing", "complete"].includes(step) && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                                            <Cpu className="w-4 h-4 text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-emerald-100">Causal Forest</p>
                                            <p className="text-xs text-emerald-400/60">CATE Estimation</p>
                                        </div>
                                        {step !== "forest" && <Check className="w-4 h-4 text-green-500 ml-auto" />}
                                    </motion.div>
                                )}

                                {["optimizing", "complete"].includes(step) && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
                                            <AlertTriangle className="w-4 h-4 text-amber-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-amber-100">Brute-Force Search</p>
                                            <p className="text-xs text-amber-400/60">16 Scenarios Evaluated</p>
                                        </div>
                                        {step === "complete" && <Check className="w-4 h-4 text-green-500 ml-auto" />}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {step === "complete" && data && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-auto pt-4 border-t border-white/10"
                            >
                                <a
                                    href={data.cabinet_note_url.startsWith("http") ? data.cabinet_note_url : `${API_BASE}${data.cabinet_note_url}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center w-full gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-md font-medium transition-colors"
                                >
                                    <FileText className="w-4 h-4" />
                                    Generate Cabinet Note
                                </a>
                            </motion.div>
                        )}
                    </div>

                    {/* Right Panel: Visualization */}
                    <div className="flex-1 p-8 bg-zinc-900/50 flex flex-col items-center justify-center relative">
                        {step === "idle" && (
                            <div className="text-center space-y-6 max-w-md">
                                <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-left">
                                    <p className="text-sm text-gray-300 italic">"{commentText}"</p>
                                </div>
                                <Button
                                    onClick={startProcess}
                                    className="bg-white text-black hover:bg-gray-200 font-bold px-8"
                                >
                                    Initiate Simulation
                                </Button>
                            </div>
                        )}

                        {step === "vectorizing" && (
                            <div className="w-full max-w-md space-y-4">
                                <p className="text-center text-blue-400 font-mono text-xs mb-4">GENERATING 768-DIMENSIONAL VECTOR embedding</p>
                                <div className="grid grid-cols-8 gap-2 opacity-50">
                                    {Array.from({ length: 64 }).map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: [0, 1, 0.5], scale: [0, 1.2, 1] }}
                                            transition={{ delay: i * 0.02, duration: 0.5 }}
                                            className="w-full pt-[100%] bg-blue-500/40 rounded-sm"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === "forest" && (
                            <div className="text-center space-y-4">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="w-32 h-32 rounded-full border-2 border-dashed border-emerald-500/50 flex items-center justify-center mx-auto"
                                >
                                    <Cpu className="w-12 h-12 text-emerald-500" />
                                </motion.div>
                                <p className="text-emerald-400 font-mono">CALCULATING CONDITIONAL AVERAGE TREATMENT EFFECT (CATE)</p>
                            </div>
                        )}

                        {(step === "optimizing" || step === "complete") && data && (
                            <div className="w-full max-w-lg">
                                <div className="grid grid-cols-4 gap-3 mb-6">
                                    {data.optimization_grid.slice(0, 16).map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0.3, scale: 0.9 }}
                                            animate={{
                                                opacity: i <= evaluatingIndex ? 1 : 0.3,
                                                scale: i === evaluatingIndex ? 1.1 : 1,
                                                borderColor: i === evaluatingIndex ? "#fbbf24" : "rgba(255,255,255,0.1)",
                                                backgroundColor: i === evaluatingIndex ? "rgba(251, 191, 36, 0.2)" : "rgba(0,0,0,0.2)"
                                            }}
                                            className={cn(
                                                "aspect-video rounded border flex flex-col items-center justify-center p-2 transition-colors duration-200",
                                                step === "complete" && item.score === data.optimal_package.score ? "border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]" : "border-white/10"
                                            )}
                                        >
                                            <span className="text-[10px] text-gray-400">#{i + 1}</span>
                                            {i <= evaluatingIndex && (
                                                <span className={cn(
                                                    "text-sm font-bold",
                                                    item.score > 80 ? "text-green-400" : "text-gray-300"
                                                )}>
                                                    {item.score}%
                                                </span>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>

                                {step === "complete" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-black/40 border border-green-500/30 rounded-lg p-6 backdrop-blur-sm"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-xs text-green-400 uppercase tracking-widest mb-1">Optimal Intervention Package</p>
                                                <h3 className="text-xl font-bold text-white mb-2">
                                                    {Object.entries(data.optimal_package.combo)
                                                        .filter(([_, val]) => val === 1)
                                                        .map(([key]) => key.replace(/_/g, ' '))
                                                        .join(' + ') || "No Intervention"}
                                                </h3>
                                                <p className="text-sm text-gray-400">
                                                    Passage Probability: <span className="text-green-400 font-bold">{data.optimal_package.score}%</span>
                                                    <span className="ml-2 text-xs bg-green-500/20 px-2 py-0.5 rounded text-green-300">+{data.optimal_package.lift}% Lift</span>
                                                </p>
                                            </div>
                                            <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                                <Check className="w-6 h-6 text-green-500" />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Status Text Overlay */}
                        <div className="absolute bottom-6 left-0 right-0 text-center">
                            <p className="text-xs text-white/30 font-mono">
                                {step === "vectorizing" && "TRANSFORMING TEXT TO VECTORS..."}
                                {step === "forest" && "TRAVERSING DECISION TREES..."}
                                {step === "optimizing" && `EVALUATING SCENARIO ${evaluatingIndex + 1}/16...`}
                                {step === "complete" && "OPTIMIZATION COMPLETE"}
                            </p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
