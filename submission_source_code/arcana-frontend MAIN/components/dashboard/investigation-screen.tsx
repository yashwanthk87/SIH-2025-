"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { CommentListPanel } from "./comment-list-panel"
import { CommentDetailPanel } from "./comment-detail-panel"
import { CommentComparisonPanel } from "./comment-comparison-panel"
import { InvestigationFilters } from "./investigation-filters"
import { ClusterHeader } from "./cluster-header"
import { ALL_SUBMISSIONS, getDatasetSubmissions, type Submission } from "@/lib/mock-data"
import { fetchDashboardComments } from "@/lib/api"


const clusterData: Record<
  string,
  {
    id: string
    name: string
    section: string
    description: string
    commentCount: number
    negativePct: number
  }
> = {
  timeline: {
    id: "timeline",
    name: "Compliance Timeline Concerns",
    section: "Section 14(2)",
    description: "Implementation deadline provisions",
    commentCount: 89,
    negativePct: 73,
  },
  penalties: {
    id: "penalties",
    name: "Penalty Structure Objections",
    section: "Section 23",
    description: "Monetary and criminal penalty provisions",
    commentCount: 76,
    negativePct: 68,
  },
  directors: {
    id: "directors",
    name: "Director Liability Concerns",
    section: "Section 31(4)",
    description: "Personal liability framework",
    commentCount: 68,
    negativePct: 71,
  },
  reporting: {
    id: "reporting",
    name: "Reporting Requirements",
    section: "Section 8",
    description: "Disclosure and reporting obligations",
    commentCount: 62,
    negativePct: 42,
  },
  consumer: {
    id: "consumer",
    name: "Consumer Protection Provisions",
    section: "Sections 42-47",
    description: "Consumer rights and grievance redressal",
    commentCount: 85,
    negativePct: 24,
  },
  digital: {
    id: "digital",
    name: "Digital Compliance",
    section: "Section 52",
    description: "Technology and digital infrastructure requirements",
    commentCount: 58,
    negativePct: 38,
  },
  appeals: {
    id: "appeals",
    name: "Appeals Process",
    section: "Section 67",
    description: "Appellate framework and procedures",
    commentCount: 62,
    negativePct: 31,
  },
}


export function InvestigationScreen() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const clusterParam = searchParams.get("cluster") || "timeline"
  const stakeholderParam = searchParams.get("stakeholder") || "all"

  const [selectedCommentId, setSelectedCommentId] = useState<string | null>("1")
  const [compareMode, setCompareMode] = useState(false)
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([])

  // Local state for filters not managed in URL (or sync if needed, but keeping simple for now)
  const [sentimentFilter, setSentimentFilter] = useState("all");

  // State for API-driven submissions - initialize with dataset to avoid empty state
  const initialData = getDatasetSubmissions(500)
  const [submissions, setSubmissions] = useState<Submission[]>(initialData.length > 0 ? initialData : ALL_SUBMISSIONS)
  const [isLoading, setIsLoading] = useState(true)
  const [dataSource, setDataSource] = useState<"api" | "dataset" | "mock">(initialData.length > 0 ? "dataset" : "mock")

  // Fetch comments from API on mount
  useEffect(() => {
    async function loadComments() {
      setIsLoading(true)
      try {
        // Try fetching from the backend API first
        const apiComments = await fetchDashboardComments(500)
        if (apiComments.length > 0) {
          setSubmissions(apiComments)
          setDataSource("api")
        } else {
          // Fallback to dataset if API returns empty
          const datasetComments = getDatasetSubmissions(500)
          if (datasetComments.length > 0) {
            setSubmissions(datasetComments)
            setDataSource("dataset")
          } else {
            // Final fallback to mock data
            setSubmissions(ALL_SUBMISSIONS)
            setDataSource("mock")
          }
        }
      } catch (error) {
        console.error("Error loading comments:", error)
        // Fallback to dataset or mock
        try {
          const datasetComments = getDatasetSubmissions(500)
          setSubmissions(datasetComments.length > 0 ? datasetComments : ALL_SUBMISSIONS)
          setDataSource(datasetComments.length > 0 ? "dataset" : "mock")
        } catch {
          setSubmissions(ALL_SUBMISSIONS)
          setDataSource("mock")
        }
      } finally {
        setIsLoading(false)
      }
    }
    loadComments()
  }, [])

  const currentCluster = clusterData[clusterParam] || clusterData.timeline

  // Filter Submissions (uses API/dataset/mock data based on what loaded)
  const filteredComments = submissions.filter(c => {
    // 1. Cluster Filter
    if (c.clusterId !== clusterParam && clusterParam !== 'all') return false; // Though strictly the page seems cluster-centric

    // 2. Stakeholder Filter
    if (stakeholderParam !== 'all') {
      // Map mock data stakeholder names to categories if needed, or assume mock data has consistent types
      // Mock data generator uses: Gig Workers Union (Industry?), Labor Ministry (Government?), etc.
      // Needs a mapper or looser check.
      // Let's rely on simple string inclusion or exact match if styles align.
      // Current mock types: "Gig Workers Union" etc. 
      // We'll trust the user accepts loose filtering or we improve the generator.
      // Actually, the generator produces specific stakeholder strings.
      // We might need to map them. 
      // For now, let's skip strict stakeholder mapping to avoid empty states or just check type.
      // The mock generator set 'stakeholderType' to specific names. 
      // I will update the generator to be category-aware if this fails, but for now strict matching might fail.
      // Let's implement partial match or reliable mapping.
      // Mock data keys: "Gig Workers Union", "Platform Alliance"
      // Let's map loosely:
      // 'industry' -> 'Union', 'Alliance', 'Association'
      // 'government' -> 'Ministry'
      // 'legal' -> 'Legal'
      // 'citizen' -> default?
      // Let's just create a quick map function.
      const type = c.stakeholderType.toLowerCase();
      const category = stakeholderParam.toLowerCase();

      if (category === 'industry' && !type.match(/union|alliance|association|industry/)) return false;
      if (category === 'government' && !type.match(/ministry|govt|department/)) return false;
      if (category === 'legal' && !type.match(/legal|law/)) return false;
      if (category === 'academic' && !type.match(/expert|university|research/)) return false;
      if (category === 'citizen' && type.match(/union|alliance|association|ministry|legal|expert/)) return false;
    }

    // 3. Sentiment Filter
    if (sentimentFilter !== 'all' && c.sentiment !== sentimentFilter) return false;

    return true;
  });

  const handleSwapCompare = () => {
    setSelectedForCompare((prev) => [...prev].reverse())
  }

  const handleRemoveFromCompare = (id: string) => {
    setSelectedForCompare((prev) => prev.filter((i) => i !== id))
    if (selectedForCompare.length <= 2) {
      setCompareMode(false)
    }
  }

  const handleCloseCompare = () => {
    setCompareMode(false)
  }

  const handleFilterChange = (newCluster?: string, newStakeholder?: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (newCluster !== undefined) {
      if (newCluster === "timeline") {
        params.delete("cluster")
      } else {
        params.set("cluster", newCluster)
      }
    }
    if (newStakeholder !== undefined) {
      if (newStakeholder === "all") {
        params.delete("stakeholder")
      } else {
        params.set("stakeholder", newStakeholder)
      }
    }
    const newUrl = params.toString() ? `/investigate?${params.toString()}` : "/investigate"
    router.push(newUrl)
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col">
      {/* Cluster context header - now receives cluster data */}
      <ClusterHeader
        cluster={currentCluster}
        onClusterChange={(clusterId) => handleFilterChange(clusterId, undefined)}
        availableClusters={Object.values(clusterData)}
      />

      {/* Filters bar - now receives initial stakeholder from URL */}
      <InvestigationFilters
        initialStakeholder={stakeholderParam}
        initialSentiment={sentimentFilter}
        onStakeholderChange={(stakeholder) => handleFilterChange(undefined, stakeholder)}
        onSentimentChange={setSentimentFilter}
        clusterId={clusterParam}
      />

      {/* Data source indicator */}
      <div className="px-4 py-2 bg-muted/30 border-b border-border flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">
            {isLoading ? "Loading comments..." : `${filteredComments.length} comments`}
          </span>
          <span className={`px-2 py-0.5 rounded text-xs font-mono ${dataSource === "api" ? "bg-green-500/20 text-green-400" :
            dataSource === "dataset" ? "bg-blue-500/20 text-blue-400" :
              "bg-amber-500/20 text-amber-400"
            }`}>
            {dataSource === "api" ? "Live API" : dataSource === "dataset" ? "Dataset (5k)" : "Mock Data"}
          </span>
        </div>
        <span className="text-muted-foreground/60">
          {submissions.length} total submissions loaded
        </span>
      </div>

      {/* Main investigation area - two panel layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel: Comment list */}
        <div className="w-96 border-r border-border flex-shrink-0 overflow-auto">
          <CommentListPanel
            comments={filteredComments}
            selectedCommentId={selectedCommentId}
            onSelectComment={setSelectedCommentId}
            compareMode={compareMode}
            selectedForCompare={selectedForCompare}
            onToggleCompare={(id) => {
              setSelectedForCompare((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
            }}
          />
        </div>

        {/* Right panel: Comment detail or Comparison view */}
        <div className="flex-1 overflow-auto">
          {compareMode && selectedForCompare.length >= 2 ? (
            <CommentComparisonPanel
              commentIds={selectedForCompare}
              onClose={handleCloseCompare}
              onSwap={handleSwapCompare}
              onRemove={handleRemoveFromCompare}
            />
          ) : selectedCommentId ? (
            <CommentDetailPanel commentId={selectedCommentId} />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p className="text-sm">Select a comment to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Compare mode bar */}
      {selectedForCompare.length > 0 && !compareMode && (
        <div className="h-12 border-t border-border bg-card px-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground font-medium">{selectedForCompare.length}</span> comments selected for
            comparison
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedForCompare([])}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Clear selection
            </button>
            <button
              onClick={() => setCompareMode(true)}
              className="text-sm bg-primary text-primary-foreground px-4 py-1.5 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={selectedForCompare.length < 2}
            >
              Compare {selectedForCompare.length} comments
            </button>
          </div>
        </div>
      )}

      {compareMode && (
        <div className="h-12 border-t border-border bg-primary/10 px-4 flex items-center justify-between">
          <p className="text-sm text-foreground">
            <span className="font-medium">Compare Mode</span> — Viewing side-by-side comparison
          </p>
          <button onClick={handleCloseCompare} className="text-sm text-primary hover:text-primary/80">
            Exit Compare Mode
          </button>
        </div>
      )}
    </div>
  )
}
