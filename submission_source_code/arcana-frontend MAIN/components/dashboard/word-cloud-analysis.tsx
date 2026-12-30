"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface WordData {
  word: string
  frequency: number
  sentiment: "positive" | "neutral" | "negative"
  coOccurs: string[]
  commentCount: number
  percentage: number
}

const wordData: WordData[] = [
  {
    word: "deadline",
    frequency: 847,
    sentiment: "negative",
    coOccurs: ["impossible", "extension", "unfair"],
    commentCount: 847,
    percentage: 17.5,
  },
  {
    word: "compliance",
    frequency: 723,
    sentiment: "negative",
    coOccurs: ["burden", "cost", "timeline"],
    commentCount: 723,
    percentage: 14.9,
  },
  {
    word: "penalty",
    frequency: 612,
    sentiment: "negative",
    coOccurs: ["disproportionate", "harsh", "msme"],
    commentCount: 612,
    percentage: 12.6,
  },
  {
    word: "support",
    frequency: 534,
    sentiment: "positive",
    coOccurs: ["consumer", "protection", "welcome"],
    commentCount: 534,
    percentage: 11.0,
  },
  {
    word: "clarification",
    frequency: 445,
    sentiment: "neutral",
    coOccurs: ["needed", "definition", "scope"],
    commentCount: 445,
    percentage: 9.2,
  },
  {
    word: "burden",
    frequency: 398,
    sentiment: "negative",
    coOccurs: ["small", "business", "compliance"],
    commentCount: 398,
    percentage: 8.2,
  },
  {
    word: "welcome",
    frequency: 356,
    sentiment: "positive",
    coOccurs: ["reform", "step", "direction"],
    commentCount: 356,
    percentage: 7.3,
  },
  {
    word: "unfair",
    frequency: 312,
    sentiment: "negative",
    coOccurs: ["deadline", "penalty", "msme"],
    commentCount: 312,
    percentage: 6.4,
  },
  {
    word: "extension",
    frequency: 278,
    sentiment: "neutral",
    coOccurs: ["request", "deadline", "timeline"],
    commentCount: 278,
    percentage: 5.7,
  },
  {
    word: "msme",
    frequency: 245,
    sentiment: "neutral",
    coOccurs: ["burden", "exemption", "small"],
    commentCount: 245,
    percentage: 5.1,
  },
  {
    word: "reform",
    frequency: 223,
    sentiment: "positive",
    coOccurs: ["welcome", "needed", "positive"],
    commentCount: 223,
    percentage: 4.6,
  },
  {
    word: "unconstitutional",
    frequency: 89,
    sentiment: "negative",
    coOccurs: ["challenge", "rights", "article"],
    commentCount: 89,
    percentage: 1.8,
  },
]

// Calculate relative sizes based on frequency
const maxFreq = Math.max(...wordData.map((w) => w.frequency))
const minFreq = Math.min(...wordData.map((w) => w.frequency))

function getWordSize(frequency: number): string {
  const ratio = (frequency - minFreq) / (maxFreq - minFreq)
  if (ratio > 0.8) return "text-xl font-semibold"
  if (ratio > 0.6) return "text-lg font-medium"
  if (ratio > 0.4) return "text-base"
  if (ratio > 0.2) return "text-sm"
  return "text-xs"
}

export function WordCloudAnalysis() {
  const [hoveredWord, setHoveredWord] = useState<WordData | null>(null)
  const [selectedWord, setSelectedWord] = useState<string | null>(null)

  return (
    <div className="border border-border bg-card h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-medium uppercase tracking-wider">Vocabulary Analysis</h2>
        <p className="text-xs text-muted-foreground mt-1">Click term to filter • Hover for details</p>
      </div>

      {/* Word cloud area */}
      <div className="flex-1 p-4 relative">
        <div className="flex flex-wrap gap-x-3 gap-y-2 items-baseline">
          {wordData.map((word) => (
            <button
              key={word.word}
              onMouseEnter={() => setHoveredWord(word)}
              onMouseLeave={() => setHoveredWord(null)}
              onClick={() => setSelectedWord(selectedWord === word.word ? null : word.word)}
              className={cn(
                "transition-colors cursor-pointer",
                getWordSize(word.frequency),
                word.sentiment === "positive" && "text-secondary hover:text-secondary/80",
                word.sentiment === "neutral" && "text-muted-foreground hover:text-foreground",
                word.sentiment === "negative" && "text-destructive hover:text-destructive/80",
                selectedWord === word.word && "underline underline-offset-4",
              )}
            >
              {word.word}
            </button>
          ))}
        </div>

        {/* Hover tooltip */}
        {hoveredWord && (
          <div className="absolute bottom-4 left-4 right-4 p-3 bg-popover border border-border text-xs">
            <div className="flex justify-between mb-2">
              <span className="font-medium text-foreground">"{hoveredWord.word}"</span>
              <span className="text-muted-foreground font-mono">
                {hoveredWord.commentCount.toLocaleString()} comments ({hoveredWord.percentage}%)
              </span>
            </div>
            <div className="text-muted-foreground">
              <span>Co-occurs with: </span>
              <span className="text-foreground">{hoveredWord.coOccurs.join(", ")}</span>
            </div>
          </div>
        )}
      </div>

      {/* Selected word action */}
      {selectedWord && (
        <div className="p-3 border-t border-border bg-muted/30">
          <p className="text-xs text-muted-foreground mb-2">
            Filtered by: <span className="text-foreground font-medium">"{selectedWord}"</span>
          </p>
          <button onClick={() => setSelectedWord(null)} className="text-xs text-primary hover:underline">
            Clear filter
          </button>
        </div>
      )}
    </div>
  )
}
