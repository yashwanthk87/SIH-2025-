/**
 * Dataset module for loading and querying the 5k+ multilingual policy comments.
 * All dashboard simulations rely on this dataset.
 */

import datasetJson from "@/data/arcana_5k_dataset.json"

export interface Comment {
    comment_id: string
    policy_id: string
    policy_name: string
    region: string
    year: number
    section_reference: string
    comment_text: string
    stakeholder_type: string
    sentiment: "positive" | "negative" | "neutral"
    rage_level: "low" | "medium" | "high" | "critical"
    rage_phrases: string[]
    risk_score: number
    aspect: string
    language: string
    submitted_at: string
    word_count: number
    synthetic: boolean
}

// Cast the imported JSON to our type
const dataset: Comment[] = datasetJson as Comment[]

/**
 * Get all comments from the dataset
 */
export function getAllComments(): Comment[] {
    return dataset
}

/**
 * Get comments filtered by policy ID
 */
export function getCommentsByPolicy(policyId: string): Comment[] {
    return dataset.filter(c => c.policy_id === policyId)
}

/**
 * Get comments filtered by section reference (e.g., "Section 14(2)")
 */
export function getCommentsBySection(sectionRef: string): Comment[] {
    return dataset.filter(c => c.section_reference === sectionRef)
}

/**
 * Get comments filtered by aspect (e.g., "Compliance Timeline")
 */
export function getCommentsByAspect(aspect: string): Comment[] {
    return dataset.filter(c => c.aspect === aspect)
}

/**
 * Get comments filtered by stakeholder type
 */
export function getCommentsByStakeholder(stakeholderType: string): Comment[] {
    return dataset.filter(c => c.stakeholder_type === stakeholderType)
}

/**
 * Get sentiment distribution for a policy or all policies
 */
export function getSentimentDistribution(policyId?: string): {
    positive: number
    negative: number
    neutral: number
} {
    const comments = policyId ? getCommentsByPolicy(policyId) : dataset
    const total = comments.length || 1

    const positive = comments.filter(c => c.sentiment === "positive").length
    const negative = comments.filter(c => c.sentiment === "negative").length
    const neutral = comments.filter(c => c.sentiment === "neutral").length

    return {
        positive: Math.round((positive / total) * 100),
        negative: Math.round((negative / total) * 100),
        neutral: Math.round((neutral / total) * 100),
    }
}

/**
 * Get rage level breakdown
 */
export function getRageBreakdown(policyId?: string): {
    low: number
    medium: number
    high: number
    critical: number
} {
    const comments = policyId ? getCommentsByPolicy(policyId) : dataset

    return {
        low: comments.filter(c => c.rage_level === "low").length,
        medium: comments.filter(c => c.rage_level === "medium").length,
        high: comments.filter(c => c.rage_level === "high").length,
        critical: comments.filter(c => c.rage_level === "critical").length,
    }
}

/**
 * Get high-risk comments (rage_level high or critical)
 */
export function getHighRiskComments(limit?: number): Comment[] {
    const highRisk = dataset
        .filter(c => c.rage_level === "high" || c.rage_level === "critical")
        .sort((a, b) => b.risk_score - a.risk_score)

    return limit ? highRisk.slice(0, limit) : highRisk
}

/**
 * Get stakeholder breakdown for a policy
 */
export function getStakeholderBreakdown(policyId?: string): Record<string, number> {
    const comments = policyId ? getCommentsByPolicy(policyId) : dataset
    const breakdown: Record<string, number> = {}

    for (const comment of comments) {
        breakdown[comment.stakeholder_type] = (breakdown[comment.stakeholder_type] || 0) + 1
    }

    return breakdown
}

/**
 * Get language distribution
 */
export function getLanguageDistribution(policyId?: string): Record<string, number> {
    const comments = policyId ? getCommentsByPolicy(policyId) : dataset
    const distribution: Record<string, number> = {}

    for (const comment of comments) {
        distribution[comment.language] = (distribution[comment.language] || 0) + 1
    }

    return distribution
}

/**
 * Get unique policies in the dataset
 */
export function getUniquePolicies(): { policy_id: string; policy_name: string; count: number }[] {
    const policyMap = new Map<string, { policy_name: string; count: number }>()

    for (const comment of dataset) {
        const existing = policyMap.get(comment.policy_id)
        if (existing) {
            existing.count++
        } else {
            policyMap.set(comment.policy_id, { policy_name: comment.policy_name, count: 1 })
        }
    }

    return Array.from(policyMap.entries()).map(([policy_id, data]) => ({
        policy_id,
        policy_name: data.policy_name,
        count: data.count,
    }))
}

/**
 * Get comments for heatmap (grouped by aspect and stakeholder)
 */
export function getHeatmapData(): Record<string, Record<string, {
    count: number
    avgSentiment: number
    avgRisk: number
}>> {
    const data: Record<string, Record<string, {
        totalSentiment: number
        totalRisk: number
        count: number
    }>> = {}

    const sentimentValues = { positive: 1, neutral: 0, negative: -1 }

    for (const comment of dataset) {
        if (!data[comment.aspect]) {
            data[comment.aspect] = {}
        }
        if (!data[comment.aspect][comment.stakeholder_type]) {
            data[comment.aspect][comment.stakeholder_type] = {
                totalSentiment: 0,
                totalRisk: 0,
                count: 0
            }
        }

        const cell = data[comment.aspect][comment.stakeholder_type]
        cell.totalSentiment += sentimentValues[comment.sentiment]
        cell.totalRisk += comment.risk_score
        cell.count++
    }

    // Convert totals to averages
    const result: Record<string, Record<string, {
        count: number
        avgSentiment: number
        avgRisk: number
    }>> = {}

    for (const [aspect, stakeholders] of Object.entries(data)) {
        result[aspect] = {}
        for (const [stakeholder, values] of Object.entries(stakeholders)) {
            result[aspect][stakeholder] = {
                count: values.count,
                avgSentiment: Math.round((values.totalSentiment / values.count) * 100) / 100,
                avgRisk: Math.round(values.totalRisk / values.count),
            }
        }
    }

    return result
}

/**
 * Search comments by text
 */
export function searchComments(query: string, limit = 50): Comment[] {
    const lowerQuery = query.toLowerCase()
    return dataset
        .filter(c =>
            c.comment_text.toLowerCase().includes(lowerQuery) ||
            c.policy_name.toLowerCase().includes(lowerQuery) ||
            c.aspect.toLowerCase().includes(lowerQuery)
        )
        .slice(0, limit)
}

/**
 * Get dataset statistics
 */
export function getDatasetStats(): {
    totalComments: number
    uniquePolicies: number
    languages: string[]
    sentimentBreakdown: { positive: number; negative: number; neutral: number }
    rageBreakdown: { low: number; medium: number; high: number; critical: number }
} {
    const languages = [...new Set(dataset.map(c => c.language))]

    return {
        totalComments: dataset.length,
        uniquePolicies: getUniquePolicies().length,
        languages,
        sentimentBreakdown: getSentimentDistribution(),
        rageBreakdown: getRageBreakdown(),
    }
}

// Export the raw dataset for direct access if needed
export { dataset }
