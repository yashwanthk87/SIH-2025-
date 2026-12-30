
"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Play, RotateCcw, Info, Users, Clock, Zap, MessageSquare, Mic, Send, BarChart2, Network, User, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"
// Import PersonaGrid (we reuse it for the Analysis tab)
import { PersonaGrid } from "@/components/personas/persona-grid"
import { personaChat, API_BASE } from "@/lib/api"
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts'
import { DEBATE_POLICIES, DEBATE_SCRIPTS } from "@/data/debate_scripts"

// Persona definitions matched with Backend
const personas = [
  { id: "union-leader", name: "Worker Union Leader", role: "Representing Gig Workers", avatar: "/personas/union-leader.jpg", color: "#f87171" },
  { id: "platform-ceo", name: "Platform CEO", role: "Representing Aggregators", avatar: "/personas/ceo.jpg", color: "#60a5fa" },
  { id: "ministry-official", name: "Labour Ministry Official", role: "Government Moderator", avatar: "/personas/official.jpg", color: "#94a3b8" },
  { id: "urban-female-worker", name: "Urban Female Gig Worker", role: "Part-time Service Partner", avatar: "/personas/female-worker.jpg", color: "#f472b6" },
  { id: "rural-male-worker", name: "Rural Gig Worker", role: "Full-time Delivery Partner", avatar: "/personas/male-worker.jpg", color: "#fbbf24" },
  { id: "economist", name: "Independent Economist", role: "Policy Expert", avatar: "/personas/economist.jpg", color: "#34d399" },
  { id: "state-minister", name: "State Minister (Regional)", role: "State Government", avatar: "/personas/minister.jpg", color: "#a78bfa" }
]

interface ChatMessage {
  role: "user" | "agent"
  content: string
  personaId?: string
  name?: string
  timestamp: Date
}

export function DebateScreen() {
  const [activeTab, setActiveTab] = useState("analysis")
  const [selectedPersona, setSelectedPersona] = useState<string>("union-leader")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Track who is speaking for visual indication
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(null)

  const [selectedPolicyId, setSelectedPolicyId] = useState("p1")

  // Cluster Visualization State
  const [clusterPoints, setClusterPoints] = useState<any[]>([])

  useEffect(() => {
    // Scroll to bottom of chat
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  useEffect(() => {
    // Fetch real cluster points from backend
    // Since we don't have a direct helper, we fetch directly
    fetch(`${API_BASE}/api/personas/current`)
      .then(res => res.json())
      .then(data => {
        if (data.cluster_visualization) {
          setClusterPoints(data.cluster_visualization)
        }
      })
      .catch(err => console.error("Cluster fetch error:", err))
  }, [])

  // Handle Persona vs Persona Interaction (HARDCODED MODE)
  const handleDebateTurn = async (personaId: string) => {
    setActiveSpeakerId(personaId)
    setIsTyping(true)

    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    try {
      const policyScripts = DEBATE_SCRIPTS[selectedPolicyId]
      const personaScripts = policyScripts?.[personaId]

      // Randomly select a script or fallback
      let response = ""
      if (personaScripts && personaScripts.length > 0) {
        response = personaScripts[Math.floor(Math.random() * personaScripts.length)]
      } else {
        // Fallback for personas without specific scripts for this policy
        response = `My constituents are deeply concerned about the ${DEBATE_POLICIES.find(p => p.id === selectedPolicyId)?.title} and getting ignored.`
      }

      const speaker = personas.find(p => p.id === personaId)

      const turnMsg: ChatMessage = {
        role: "agent",
        content: response,
        personaId: personaId,
        name: speaker?.name,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, turnMsg])
    } catch (e) {
      console.error(e)
    } finally {
      setIsTyping(false)
      setActiveSpeakerId(null)
    }
  }

  // Triggered when clicking a card in Grid or Sidebar
  const activatePersona = (id: string) => {
    setSelectedPersona(id)
    setActiveTab("interactive")
    handleDebateTurn(id)
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: ChatMessage = { role: "user", content: input, timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput("")

    // Auto-reply from currently selected persona if it's their turn?
    // Or just wait for user to click another persona.
    // Let's auto-reply from the SELECTED persona to keep flow
    handleDebateTurn(selectedPersona)
  }

  const currentPersona = personas.find(p => p.id === selectedPersona)

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col p-6 gap-6 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold font-heading tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            Live Policy Debate & Analysis
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Advanced persona clustering and interactive agent simulation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedPolicyId} onValueChange={setSelectedPolicyId}>
            <SelectTrigger className="w-[300px] h-9">
              <SelectValue placeholder="Select Policy Topic" />
            </SelectTrigger>
            <SelectContent>
              {DEBATE_POLICIES.map(policy => (
                <SelectItem key={policy.id} value={policy.id}>
                  <span className="font-semibold">{policy.title}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <TabsList>
            <TabsTrigger value="analysis" className="gap-2">
              <Network className="w-4 h-4" /> Persona Analysis
            </TabsTrigger>
            <TabsTrigger value="interactive" className="gap-2">
              <MessageSquare className="w-4 h-4" /> Interactive Debate
            </TabsTrigger>
          </TabsList>
        </div>
      </div>


      <div className="flex-1 min-h-0">
        <TabsContent value="analysis" className="h-full m-0 flex flex-col gap-6 overflow-y-auto pr-2">
          {/* 1. Persona Grid (Detailed View) */}
          <PersonaGrid onSelect={(id) => {
            activatePersona(id)
          }} />

          {/* 2. Cluster Visualization (HDBSCAN + UMAP) */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border/50 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Network className="w-4 h-4 text-primary" />
                Semantic Cluster Analysis (HDBSCAN + UMAP)
              </CardTitle>
              {clusterPoints.length > 0 && (
                <span className="text-xs text-muted-foreground">Displaying {clusterPoints.length} clustered comments</span>
              )}
            </CardHeader>
            <CardContent className="h-[500px] p-4">
              {clusterPoints.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis type="number" dataKey="x" name="UMAP-1" domain={[0, 100]} hide />
                    <YAxis type="number" dataKey="y" name="UMAP-2" domain={[0, 100]} hide />
                    <Tooltip
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="bg-popover border border-border p-3 rounded shadow-lg text-xs max-w-[250px]">
                              <p className="font-bold mb-1" style={{ color: data.color }}>{data.cluster}</p>
                              <p className="italic text-muted-foreground">"{data.snippet}"</p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Legend />
                    <Scatter name="Comments" data={clusterPoints} fill="#8884d8">
                      {clusterPoints.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <Users className="w-8 h-8 mr-2 animate-pulse" />
                  Loading Cluster Data...
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interactive" className="h-full m-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            {/* Sidebar: Persona Selector */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <Card className="h-full border-border bg-card flex flex-col">
                <CardHeader>
                  <CardTitle className="text-sm">Select Participant</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-4 space-y-2">
                      {personas.map(p => (
                        <button
                          key={p.id}
                          onClick={() => activatePersona(p.id)}
                          className={cn(
                            "w-full text-left p-2 rounded-lg transition-all border flex items-center gap-3",
                            selectedPersona === p.id
                              ? "bg-primary/10 border-primary/30"
                              : "hover:bg-muted/50 border-transparent"
                          )}
                        >
                          <div className="w-8 h-8 rounded-full overflow-hidden border">
                            <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className={cn("text-xs font-semibold truncate", selectedPersona === p.id && "text-primary")}>
                              {p.name}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate">{p.role}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Main Chat Area */}
            <div className="lg:col-span-9 flex flex-col gap-4">
              <Card className="flex-1 border-border bg-card flex flex-col shadow-sm overflow-hidden">
                {/* Chat Header */}
                <div className="p-4 border-b border-border/50 bg-muted/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-primary/20 overflow-hidden">
                      <img src={currentPersona?.avatar} alt={currentPersona?.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{currentPersona?.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Online • {currentPersona?.role}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs font-mono">
                    Context: Policy Debate
                  </Badge>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 dark:bg-slate-900/10">
                  {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                      <MessageSquare className="w-12 h-12 mb-2" />
                      <p className="text-sm">Start the debate by asking a question...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg, idx) => {
                        const isMe = msg.role === "user"
                        const speaker = personas.find(p => p.id === msg.personaId) || currentPersona

                        return (
                          <div
                            key={idx}
                            className={cn(
                              "flex gap-3 max-w-[80%]",
                              isMe ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center text-xs border shrink-0 overflow-hidden",
                              isMe ? "bg-primary text-primary-foreground" : "bg-card"
                            )}>
                              {isMe ? <User className="w-4 h-4" /> : <img src={speaker?.avatar} className="w-full h-full object-cover" />}
                            </div>
                            <div>
                              {!isMe && <p className="text-[10px] text-muted-foreground ml-1 mb-1">{speaker?.name}</p>}
                              <div className={cn(
                                "p-3 rounded-2xl text-sm leading-relaxed",
                                isMe
                                  ? "bg-primary text-primary-foreground rounded-tr-none"
                                  : "bg-card border border-border rounded-tl-none shadow-sm"
                              )}>
                                {msg.content}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                      {isTyping && (
                        <div className="flex gap-3 mr-auto items-center">
                          <div className="w-8 h-8 rounded-full bg-card border flex items-center justify-center shrink-0 overflow-hidden">
                            <img src={personas.find(p => p.id === activeSpeakerId)?.avatar || currentPersona?.avatar} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex gap-1 bg-card border border-border p-3 rounded-2xl rounded-tl-none">
                            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" />
                            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-150" />
                            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-300" />
                          </div>
                        </div>
                      )}
                      <div ref={scrollRef} />
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-card border-t border-border/50">
                  <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-2"
                  >
                    <Input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder={`Ask ${currentPersona?.name} about their stance...`}
                      className="flex-1"
                    />
                    <Button type="submit" disabled={!input.trim() || isTyping}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>
      </div>
    </Tabs >
  )
}
