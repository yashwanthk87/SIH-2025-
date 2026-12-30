
"use client"

import { useState, useEffect } from "react"
import { Bot, Send, ArrowRight, FileText, CheckCircle, Sparkles, AlertTriangle, XCircle, Clock, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { submitComment, approveComment, fetchApprovedComments, API_BASE, type SubmitCommentResponse, type APIComment } from "@/lib/api"
import { cn } from "@/lib/utils"

export function AgentScreen() {
    const [input, setInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [result, setResult] = useState<SubmitCommentResponse | null>(null)
    const [isApproving, setIsApproving] = useState(false)
    const [approvalStatus, setApprovalStatus] = useState<"none" | "approved" | "rejected">("none")
    const [history, setHistory] = useState<APIComment[]>([])

    useEffect(() => {
        loadHistory()
    }, [])

    const loadHistory = async () => {
        const data = await fetchApprovedComments(undefined, 10)
        setHistory(data.comments)
    }

    const handleSubmit = async () => {
        if (!input.trim()) return

        setIsLoading(true)
        setResult(null)
        setApprovalStatus("none")

        try {
            const response = await submitComment(input)
            setResult(response)
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleApprove = async () => {
        if (!result) return
        setIsApproving(true)
        try {
            const success = await approveComment({
                original_text: result.original,
                enhanced_text: result.enhanced,
                decision: "approve",
                metadata: result.metadata as Record<string, unknown>
            })
            if (success) {
                setApprovalStatus("approved")
                loadHistory() // Refresh history
            }
        } catch (error) {
            console.error(error)
        } finally {
            setIsApproving(false)
        }
    }

    const handleReject = () => {
        setResult(null)
        setInput("")
        setApprovalStatus("rejected")
    }

    return (
        <div className="h-full flex flex-col max-w-[1600px] mx-auto p-6">
            <header className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3 mb-1">
                        <Bot className="w-8 h-8 text-primary" />
                        Policy Agent
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Submit raw public comments for AI enhancement & policy alignment.
                    </p>
                </div>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full min-h-0">
                {/* Left: Input (4 cols) */}
                <div className="xl:col-span-4 flex flex-col gap-4 min-h-0 overflow-y-auto">
                    <div className="bg-card border border-border rounded-lg p-5 flex flex-col h-full shadow-sm">
                        <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                            Input Comment
                        </h2>
                        <Textarea
                            placeholder="Paste raw worker or stakeholder comment here..."
                            className="flex-1 resize-none bg-muted/30 font-mono text-xs md:text-sm mb-4 border-white/10 focus:border-primary/50 min-h-[300px]"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <div className="flex justify-end">
                            <Button
                                onClick={handleSubmit}
                                disabled={isLoading || !input.trim()}
                                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                            >
                                {isLoading ? (
                                    <>
                                        <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Enhance Comment <Send className="w-4 h-4 ml-2" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Middle: Output (5 cols) */}
                <div className="xl:col-span-5 flex flex-col min-h-0 overflow-y-auto">
                    <div className="bg-card border border-border rounded-lg p-6 flex flex-col h-full relative overflow-hidden shadow-sm">
                        {!result && !isLoading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/30 pointer-events-none">
                                <Sparkles className="w-16 h-16 mb-4 opacity-50" />
                                <p>AI Output will appear here</p>
                            </div>
                        )}

                        {isLoading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 z-10 backdrop-blur-sm">
                                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
                                <p className="text-sm font-mono text-primary animate-pulse">Analyzing & Enhancing...</p>
                            </div>
                        )}

                        {result && (
                            <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                                {/* Output Header */}
                                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
                                    <span className="text-xs uppercase tracking-widest text-muted-foreground">Enhanced Version</span>
                                    <span className="text-xs px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                        Score: {Math.round(result.score || 0)}/100
                                    </span>
                                </div>

                                {/* Enhanced Text */}
                                <div className="flex-1 overflow-y-auto mb-6 pr-2">
                                    <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg text-emerald-50 text-sm leading-relaxed font-serif">
                                        {result.enhanced}
                                    </div>
                                </div>

                                {/* Metadata Grid */}
                                <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
                                    <div className="p-2 bg-muted/30 rounded border border-border">
                                        <span className="text-muted-foreground block mb-1">Clause</span>
                                        <span className="font-mono font-bold text-foreground">{result.clause}</span>
                                    </div>
                                    <div className="p-2 bg-muted/30 rounded border border-border">
                                        <span className="text-muted-foreground block mb-1">Intent</span>
                                        <span className="font-medium text-foreground capitalize">{result.intent}</span>
                                    </div>
                                    <div className="p-2 bg-muted/30 rounded border border-border col-span-2 flex items-center gap-2">
                                        <div className={cn("w-2 h-2 rounded-full", (result.sentiment?.polarity || 0) > 0 ? "bg-emerald-500" : "bg-red-500")} />
                                        <span className="font-medium text-foreground capitalize">{result.sentiment?.label || "Neutral"}</span>
                                        <span className="text-xs text-muted-foreground ml-auto">
                                            {result.sentiment?.intensity || 0}% Intensity
                                        </span>
                                    </div>
                                </div>

                                {/* Cabinet Note Link */}
                                <a
                                    href={result.metadata?.cabinet_note_url
                                        ? (result.metadata.cabinet_note_url as string).startsWith("http")
                                            ? result.metadata.cabinet_note_url as string
                                            : `${API_BASE}${result.metadata.cabinet_note_url}`
                                        : "#"}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={cn(
                                        "w-full flex items-center justify-center gap-2 p-3 rounded-lg font-medium text-sm transition-colors mb-4",
                                        result.metadata?.cabinet_note_url
                                            ? "bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 border border-blue-600/20"
                                            : "bg-muted text-muted-foreground cursor-not-allowed"
                                    )}
                                >
                                    <FileText className="w-4 h-4" />
                                    {result.metadata?.cabinet_note_url ? "Preview Cabinet Note" : "No Note Available"}
                                </a>

                                {/* Approval Actions */}
                                {approvalStatus === "none" ? (
                                    <div className="flex gap-3 mt-auto">
                                        <Button
                                            onClick={handleReject}
                                            variant="outline"
                                            className="flex-1 border-destructive/50 text-destructive hover:bg-destructive/10"
                                        >
                                            <XCircle className="w-4 h-4 mr-2" />
                                            Reject
                                        </Button>
                                        <Button
                                            onClick={handleApprove}
                                            disabled={isApproving}
                                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                                        >
                                            {isApproving ? <Sparkles className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
                                            Approve & Publish
                                        </Button>
                                    </div>
                                ) : (
                                    <div className={cn(
                                        "mt-auto p-4 rounded-lg flex items-center justify-center gap-2 font-medium animate-in zoom-in-95",
                                        approvalStatus === "approved"
                                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                            : "bg-destructive/20 text-destructive border border-destructive/30"
                                    )}>
                                        {approvalStatus === "approved" ? (
                                            <>
                                                <CheckCircle className="w-5 h-5" /> Approved & Published to Dashboard
                                            </>
                                        ) : (
                                            <>
                                                <XCircle className="w-5 h-5" /> Rejected
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: History (3 cols) */}
                <div className="xl:col-span-3 min-h-0 overflow-y-auto">
                    <div className="bg-card border border-border rounded-lg p-5 h-full flex flex-col shadow-sm">
                        <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            Recent activity
                        </h2>

                        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                            {history.length === 0 ? (
                                <p className="text-xs text-muted-foreground text-center py-8">
                                    No approved comments yet.
                                </p>
                            ) : (
                                history.map((item) => (
                                    <div key={item.id} className="p-3 bg-muted/20 border border-border/50 rounded-md hover:bg-muted/40 transition-colors text-xs">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-mono text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded text-[10px]">
                                                {item.clause}
                                            </span>
                                            <span className="text-[10px] text-muted-foreground">
                                                {item.approved_at ? new Date(item.approved_at).toLocaleDateString() : 'Just now'}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground line-clamp-2 mb-2">
                                            {item.enhanced || item.original}
                                        </p>
                                        <div className="flex items-center gap-2 text-[10px]">
                                            <span className={cn(
                                                "w-1.5 h-1.5 rounded-full",
                                                (item.sentiment?.polarity || 0) > 0 ? "bg-emerald-500" : "bg-red-500"
                                            )} />
                                            <span className="capitalize text-muted-foreground">
                                                {item.sentiment?.label || "neutral"}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
