/**
 * API Client for backend integration (localhost:8000)
 * All dashboard data fetching and mutations go through this module.
 */

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

// ============================================
// Types
// ============================================

export interface APIComment {
    id: number
    comment_id: string
    original: string
    enhanced: string
    clause: string
    score: number | null
    sentiment: {
        polarity: number // -1 to 1
        intensity: number // 0 to 100
        label: string // tone
    }
    stakeholder_type?: string
    approved_at: string | null
    created_at: string | null
    cabinet_note_url: string | null
}

export interface APIStats {
    total_comments: number
    approved_comments: number
    average_sentiment: number
    stance_distribution: Record<string, number>
}

export interface SubmitCommentResponse {
    status: string
    original: string
    enhanced: string
    intent: string
    clause: string
    score: number
    sentiment: {
        polarity: number
        intensity: number
        label: string
    }
    metadata: Record<string, unknown>
}

export interface ApproveRequest {
    original_text: string
    enhanced_text: string
    decision: "approve" | "reject"
    metadata?: Record<string, unknown>
}

// ============================================
// Risk Level Calculation
// ============================================

export type RiskLevel = "low" | "medium" | "high" | "critical"

export function calculateRiskLevel(polarity: number, intensity: number): RiskLevel {
    // polarity: -1 (negative) to +1 (positive)
    // intensity: 0-100 (emotion intensity)

    if (intensity > 80 && polarity < -0.5) return "critical"
    if (intensity > 60 && polarity < -0.3) return "high"
    if (intensity > 40 || polarity < -0.2) return "medium"
    return "low"
}

export function polarityToSentiment(polarity: number): "positive" | "negative" | "neutral" {
    if (polarity > 0.2) return "positive"
    if (polarity < -0.2) return "negative"
    return "neutral"
}

// ============================================
// Clause to Aspect Mapping
// ============================================

const CLAUSE_TO_ASPECT: Record<string, string> = {
    "C4A": "Compliance Timeline",
    "C7B": "Digital Infrastructure",
    "C9C": "Penalty Provisions",
    "C14": "Director Liability",
    "C23": "Penalty Provisions",
    "C31": "Director Liability",
    "C67": "Appeals Process",
}

export function clauseToAspect(clauseId: string | null): string {
    if (!clauseId) return "General"
    return CLAUSE_TO_ASPECT[clauseId] || "General"
}

// ============================================
// API Functions
// ============================================

/**
 * Fetch approved comments from the backend
 */
export async function fetchApprovedComments(
    clauseId?: string,
    limit: number = 100
): Promise<{ comments: APIComment[]; count: number }> {
    try {
        const params = new URLSearchParams()
        if (clauseId) params.append("clause_id", clauseId)
        if (limit) params.append("limit", limit.toString())

        const url = `${API_BASE}/api/approved_comments?${params.toString()}`
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        const data = await response.json()
        return {
            comments: data.comments || [],
            count: data.count || 0,
        }
    } catch (error) {
        console.error("Failed to fetch approved comments:", error)
        return { comments: [], count: 0 }
    }
}

/**
 * Fetch stats from the backend
 */
export async function fetchStats(): Promise<APIStats | null> {
    try {
        const response = await fetch(`${API_BASE}/api/stats`)

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Failed to fetch stats:", error)
        return null
    }
}

/**
 * Submit a comment for enhancement
 */
export async function submitComment(text: string, rephrase: boolean = false): Promise<SubmitCommentResponse | null> {
    try {
        const response = await fetch(`${API_BASE}/api/submit_comment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, rephrase }),
        })

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Failed to submit comment:", error)
        return null
    }
}

/**
 * Approve or reject a comment
 */
export async function approveComment(data: ApproveRequest): Promise<boolean> {
    try {
        const response = await fetch(`${API_BASE}/api/approve`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })

        return response.ok
    } catch (error) {
        console.error("Failed to approve comment:", error)
        return false
    }
}

/**
 * Analyze a comment without saving
 */
export async function analyzeComment(text: string): Promise<Record<string, unknown> | null> {
    try {
        const response = await fetch(`${API_BASE}/api/analyze`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
        })

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Failed to analyze comment:", error)
        return null
    }
}

// ============================================
// Conversion to Dashboard Format
// ============================================

import type { Submission } from "./mock-data"

/**
 * Convert API comments to the Submission format used by the dashboard
 */
export function apiCommentToSubmission(comment: APIComment, index: number): Submission {
    const sentiment = polarityToSentiment(comment.sentiment?.polarity || 0)
    const riskRate = calculateRiskLevel(
        comment.sentiment?.polarity || 0,
        comment.sentiment?.intensity || 0
    )

    // Map clause to cluster
    const clauseToCluster: Record<string, string> = {
        "C4A": "timeline",
        "C7B": "digital",
        "C9C": "penalties",
        "C14": "directors",
        "C23": "penalties",
        "C31": "directors",
        "C67": "appeals",
    }

    return {
        id: comment.comment_id || `API-${comment.id}`,
        source: "Agent API",
        stakeholderType: comment.stakeholder_type || "Individual Citizen",
        text: comment.enhanced || comment.original,
        originalSubmission: comment.original,
        summary: `${sentiment} sentiment comment on ${clauseToAspect(comment.clause)}`,
        sentiment,
        riskRate,
        status: comment.approved_at ? "complete" : "pending",
        clusterId: clauseToCluster[comment.clause] || "timeline",
        timestamp: comment.created_at || new Date().toISOString(),
        impactScore: Math.round((comment.sentiment?.intensity || 50)),
        tags: [
            clauseToAspect(comment.clause),
            sentiment,
            riskRate,
            comment.stakeholder_type || "citizen",
        ],
        language: "en" as const,
    }
}

/**
 * Fetch and convert comments for dashboard use
 */
export async function fetchDashboardComments(limit: number = 500): Promise<Submission[]> {
    const { comments } = await fetchApprovedComments(undefined, limit)
    return comments.map((c, i) => apiCommentToSubmission(c, i))
}

// ============================================
// Nuclear Option (EconML) API
// ============================================

export interface NuclearOptionResponse {
    status: string
    vector_preview: number[]
    cate_analysis: {
        base_success_pct: number
        optimal_success_pct: number
        lift_pct: number
        recommendation: Record<string, number>
        interventions: Record<string, string>
        cate: number
        confidence: string
        method: string
        reasoning: string
    }
    optimization_grid: Array<{
        combo: Record<string, number>
        score: number
        lift: number
    }>
    optimal_package: {
        combo: Record<string, number>
        score: number
        lift: number
    }
    cabinet_note_url: string
}

export async function runNuclearOption(text: string, clauseId: string): Promise<NuclearOptionResponse | null> {
    try {
        const response = await fetch(`${API_BASE}/api/nuclear_option`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, clause_id: clauseId }),
        })

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Failed to run Nuclear Option:", error)
        return null
    }
}

/**
 * Chat with a specific persona
 */
export async function personaChat(personaId: string, message: string, context: string = ""): Promise<string | null> {
    try {
        const response = await fetch(`${API_BASE}/api/persona_chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ persona_id: personaId, message, context }),
        })

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`)
        }

        const data = await response.json()
        return data.response
    } catch (error) {
        console.error("Failed to chat with persona:", error)
        return null
    }
}
