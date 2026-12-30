
'use client'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import Plot with ssr: false because Plotly relies on window
const Plot = dynamic(() => import('react-plotly.js'), { ssr: false })

const colors = ['#ef4444', '#3b82f6', '#6b7280', '#f59e0b', '#f97316', '#ec4899', '#10b981', '#a855f7']

// Use the API_BASE to ensure we hit the backend (8000) not frontend (3000)
import { API_BASE } from "@/lib/api"

export default function PersonasReal() {
    const [data, setData] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/personas/cluster`)
                const json = await res.json()

                if (!json.clusters) return

                const traces = json.clusters.map((c: any, i: number) => ({
                    x: c.x,
                    y: c.y,
                    mode: 'markers',
                    type: 'scatter',
                    name: `${c.archetype} (${c.dominance}%)`,
                    text: c.quotes.map((q: string) => q.slice(0, 100) + "..."), // Tooltip
                    hoverinfo: 'text+name',
                    marker: { size: Math.max(8, c.size / 5), color: colors[i % colors.length], opacity: 0.8 }
                }))

                setData({
                    data: traces,
                    layout: {
                        title: "Live Persona Election • Real HDBSCAN + UMAP + Multilingual Embeddings",
                        paper_bgcolor: "#09090b", // zinc-950
                        plot_bgcolor: "#09090b",
                        font: { color: "#e2e8f0" }, // slate-200
                        xaxis: { showgrid: false, zeroline: false, showticklabels: false },
                        yaxis: { showgrid: false, zeroline: false, showticklabels: false },
                        legend: { orientation: 'h', y: -0.1 },
                        margin: { t: 50, l: 20, r: 20, b: 50 },
                        autosize: true
                    }
                })
            } catch (e) {
                console.error(e)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
        // Poll every 15s
        const id = setInterval(fetchData, 15000)
        return () => clearInterval(id)
    }, [])

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">
            <div className="max-w-[1600px] mx-auto">
                <h1 className="text-4xl font-bold mb-2 font-heading tracking-tight">ARCANA PERSONA ENGINE</h1>
                <p className="text-lg text-zinc-400 mb-8 font-light">
                    Real-time HDBSCAN + UMAP • Multilingual Transformer (mpnet-base-v2) • Updates every 15s
                </p>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl h-[700px] flex items-center justify-center relative">
                    {loading && !data && (
                        <div className="text-center animate-pulse">
                            <div className="w-16 h-16 border-4 border-t-blue-500 border-blue-500/20 rounded-full animate-spin mx-auto mb-4" />
                            <p className="text-xl text-zinc-500">Computing Clusters (HDBSCAN)...</p>
                        </div>
                    )}

                    {data && (
                        <Plot
                            data={data.data}
                            layout={data.layout}
                            style={{ width: "100%", height: "100%" }}
                            useResizeHandler={true}
                            config={{ displayModeBar: false }}
                        />
                    )}

                    {!loading && !data && (
                        <div className="text-red-400">Failed to load cluster data. Is backend running?</div>
                    )}
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-zinc-500 text-sm font-mono">
                    <div className="p-4 border border-zinc-900 rounded bg-zinc-900/30">
                        <strong>Embedding Model:</strong> paraphrase-multilingual-mpnet-base-v2 (768 dim)
                    </div>
                    <div className="p-4 border border-zinc-900 rounded bg-zinc-900/30">
                        <strong>Dimensionality Reduction:</strong> UMAP (15 neighbors, 0.1 min_dist)
                    </div>
                    <div className="p-4 border border-zinc-900 rounded bg-zinc-900/30">
                        <strong>Clustering:</strong> HDBSCAN (hierarchical density-based)
                    </div>
                </div>
            </div>
        </div>
    )
}
