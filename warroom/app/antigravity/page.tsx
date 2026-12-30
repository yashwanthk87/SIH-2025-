'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationEngine } from '@/lib/simulationEngine';
import { scenarios, agricultureScenario } from '@/lib/scenarios';
import type { SimulationState } from '@/lib/simulationEngine';
import type { Scenario } from '@/lib/scenarios';

import SimulationControls from '@/components/SimulationControls';
import MiniTile from '@/components/MiniTile';
import LiveFeed from '@/components/LiveFeed';
import OrbitingAvatars from '@/components/OrbitingAvatars';
import ConsensusMeter from '@/components/ConsensusMeter';
import LiveTranscript from '@/components/LiveTranscript';
import PolicyHeatmap from '@/components/PolicyHeatmap';
import WordCloud from '@/components/WordCloud';
import GlassCard from '@/components/GlassCard';
import { generatePolicyHeatmap, type MiniTileData } from '@/lib/mockData';

export default function AntigravityWarRoom() {
    const [engine, setEngine] = useState<SimulationEngine | null>(null);
    const [simState, setSimState] = useState<SimulationState | null>(null);
    const [heatmapData, setHeatmapData] = useState<any[]>([]);

    // Initialize simulation engine
    useEffect(() => {
        const sim = new SimulationEngine(agricultureScenario);
        setEngine(sim);

        // Subscribe to state updates
        const unsubscribe = sim.subscribe((state) => {
            setSimState(state);

            // key: Make heatmap dynamic based on average rage
            // We only regenerate every few ticks to save performance, or just use the rage value to shift colors
            // Better approach: Regenerate heatmap data when rage changes significantly or periodically
            if (Math.random() < 0.1) { // Update 10% of the time on tick to create "living" effect
                setHeatmapData(prev => {
                    const rageFactor = state.metrics.avgRage / 100;
                    return prev.map(policy => ({
                        ...policy,
                        intensity: Math.min(100, Math.max(0, policy.intensity + (Math.random() - 0.5) * 10 + (rageFactor > 0.6 ? 2 : -2)))
                    }));
                });
            }
        });

        // Load initial heatmap
        setHeatmapData(generatePolicyHeatmap());

        // Auto-play on mount
        setTimeout(() => {
            sim.play();
        }, 1000);

        return () => {
            unsubscribe();
        };
    }, []);

    // Effect to sync heatmap baseline with scenario rage curve
    useEffect(() => {
        if (simState) {
            // Regenerate distribution based on current rage
            // This ensures the visual heat matches the metric
            const targetAvg = simState.metrics.avgRage;
            setHeatmapData(prev => {
                // Adjust all policies towards the target average with some noise
                return prev.map(p => {
                    const noise = (Math.random() - 0.5) * 20;
                    // Move 10% towards target value each update
                    const newValue = p.intensity + (targetAvg - p.intensity) * 0.1 + noise;
                    return {
                        ...p,
                        intensity: Math.min(100, Math.max(0, newValue))
                    };
                });
            });
        }
    }, [simState?.metrics.avgRage]); // Only run when avgRage changes meaningfully

    // Generate mini-tiles from simulation state
    const miniTiles: MiniTileData[] = simState
        ? [
            {
                title: 'Total Voices',
                value: simState.metrics.totalVoices.toLocaleString(),
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map((_, i) => {
                    const progress = (i / 20) * simState.currentTime;
                    return Math.floor(60 + progress * 0.4);
                }),
                color: 'cyan',
            },
            {
                title: 'Critical %',
                value: Math.round(simState.metrics.criticalPercent),
                unit: '%',
                trend: simState.currentTime < 50 ? ('up' as const) : ('down' as const),
                sparkline: Array(20).fill(0).map((_, i) => simState.metrics.criticalPercent),
                color: 'red',
            },
            {
                title: 'Avg Rage',
                value: simState.metrics.avgRage.toFixed(1),
                trend: 'down' as const,
                sparkline: Array(20).fill(0).map(() => simState.metrics.avgRage),
                color: 'orange',
            },
            {
                title: 'Top Clause',
                value: 'C4A',
                trend: 'stable' as const,
                sparkline: Array(20).fill(50),
                color: 'yellow',
            },
            {
                title: 'Hottest Phrase',
                value: simState.wordCloudWords[0] || 'loading',
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map(() => 60 + Math.random() * 30),
                color: 'magenta',
            },
            {
                title: 'Peak Hour',
                value: '02:14 AM',
                trend: 'stable' as const,
                sparkline: Array(20).fill(0).map((_, i) => 30 + Math.sin(i / 3) * 20),
                color: 'cyan',
            },
            {
                title: 'Female Voices',
                value: Math.round(simState.metrics.femaleVoices),
                unit: '%',
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map(() => simState.metrics.femaleVoices),
                color: 'magenta',
            },
            {
                title: 'Rural %',
                value: Math.round(simState.metrics.ruralPercent),
                unit: '%',
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map(() => simState.metrics.ruralPercent),
                color: 'teal',
            },
            {
                title: 'EconML Win',
                value: Math.round(simState.metrics.econmlWin),
                unit: '%',
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map(() => simState.metrics.econmlWin),
                color: 'teal',
            },
            {
                title: 'Consensus',
                value: Math.round(simState.metrics.consensus),
                unit: '%',
                trend: simState.currentTime > 50 ? ('up' as const) : ('stable' as const),
                sparkline: Array(20).fill(0).map(() => simState.metrics.consensus),
                color: 'teal',
            },
            {
                title: 'Comments/min',
                value: Math.round(simState.metrics.commentsPerMin),
                unit: '/min',
                trend: 'stable' as const,
                sparkline: Array(20).fill(0).map(() => simState.metrics.commentsPerMin),
                color: 'cyan',
            },
            {
                title: 'Voices/hr',
                value: Math.round((simState.currentTime / 100) * 2500 + 300).toLocaleString(),
                unit: '/hr',
                trend: 'up' as const,
                sparkline: Array(20).fill(0).map((_, i) => 40 + i * 2),
                color: 'cyan',
            },
        ]
        : [];

    // Generate AI summary based on simulation progress
    const getAISummary = (): string[] => {
        if (!simState) return [];

        const progress = simState.currentTime;
        const consensus = simState.metrics.consensus;

        if (progress < 20) {
            return [
                `🔥 Initial resistance: ${Math.round(100 - consensus)}% opposition to direct cash transfers`,
                `⚡ Equipment subsidy supporters dominating early debate phase`,
                `💡 Farmers' concerns about dealer price manipulation trending`,
            ];
        } else if (progress < 50) {
            return [
                `🔥 EconML data presentation shifting sentiment by ${Math.round(consensus - 32)}%`,
                `⚡ Transparency arguments gaining traction in rural clusters`,
                `💡 Price monitoring concerns emerging as key negotiation point`,
            ];
        } else if (progress < 80) {
            return [
                `🔥 Compromise proposal (cash + price caps) building momentum`,
                `⚡ Stakeholder positions converging toward ${Math.round(consensus)}% consensus`,
                `💡 Implementation timeline discussions accelerating agreement`,
            ];
        } else {
            return [
                `🔥 Final consensus reached at ${Math.round(consensus)}% approval`,
                `⚡ Amendments addressing farmer protections secured support`,
                `💡 Quarterly price audits commitment sealed the compromise`,
            ];
        }
    };

    const handlePlayPause = useCallback(() => {
        if (!engine) return;
        if (simState?.status === 'playing') {
            engine.pause();
        } else {
            engine.play();
        }
    }, [engine, simState]);

    const handleReset = useCallback(() => {
        engine?.reset();
    }, [engine]);

    const handleSpeedChange = useCallback(
        (speed: number) => {
            engine?.setSpeed(speed);
        },
        [engine]
    );

    const handleSeek = useCallback(
        (time: number) => {
            engine?.seekTo(time);
        },
        [engine]
    );

    const handleScenarioChange = useCallback(
        (scenario: Scenario) => {
            engine?.setScenario(scenario);
        },
        [engine]
    );

    if (!simState) {
        return (
            <div className="min-h-screen bg-space-bg flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 border-4 border-neon-cyan border-t-transparent rounded-full"
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-space-bg text-white overflow-hidden">
            {/* Particle background */}
            <div className="particle-bg" />

            {/* Main container */}
            <div className="relative z-10 h-screen flex flex-col">
                {/* HEADER - 5vh */}
                <header className="h-[5vh] border-b border-neon-cyan/30 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold neon-text-cyan tracking-wider">
                            ARCANA ANTIGRAVITY · LIVE CONSULTATION WAR-ROOM
                        </h1>
                        {simState.status === 'playing' && (
                            <motion.span
                                className="text-xs text-teal-success flex items-center gap-1"
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <span className="w-2 h-2 rounded-full bg-teal-success" />
                                LIVE
                            </motion.span>
                        )}
                    </div>
                    <motion.div
                        className="flex items-center gap-3"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="text-sm text-gray-400">Total Voices:</span>
                        <span className="text-3xl font-bold neon-text-cyan">
                            {simState.metrics.totalVoices.toLocaleString()}
                        </span>
                    </motion.div>
                </header>

                {/* MAIN GRID - 82vh */}
                <main className="h-[82vh] p-4 grid grid-rows-[60fr_40fr] gap-4">
                    {/* TOP ROW */}
                    <div className="grid grid-cols-[25fr_75fr] gap-4">
                        {/* Quadrant 1: LIVE FEED */}
                        <GlassCard className="overflow-hidden" neonColor="cyan">
                            <div className="h-full flex flex-col">
                                <div className="p-3 border-b border-white/10">
                                    <h2 className="text-sm font-bold neon-text-cyan uppercase tracking-wider">
                                        Live Feed
                                    </h2>
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <LiveFeed comments={simState.comments} maxItems={10} />
                                </div>
                            </div>
                        </GlassCard>

                        {/* Quadrant 2: STAKEHOLDER DEBATE ARENA */}
                        <GlassCard className="overflow-hidden" neonColor="magenta">
                            <div className="h-full flex flex-col p-4">
                                {/* Header with round info */}
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-sm font-bold neon-text-magenta uppercase tracking-wider">
                                        Stakeholder Debate Arena
                                    </h2>
                                    <div className="text-sm text-gray-400">
                                        Round {Math.floor((simState.currentTime / 100) * 10) + 1}/10 ·
                                        <span className="text-teal-success ml-2">
                                            {Math.round(simState.metrics.consensus)}% consensus
                                        </span>
                                    </div>
                                </div>

                                <div className="flex-1 grid grid-cols-[1fr_1fr] gap-4">
                                    {/* Left: Orbiting avatars + consensus meter */}
                                    <div className="flex flex-col items-center justify-center">
                                        <OrbitingAvatars size={220} />
                                        <div className="mt-4">
                                            <ConsensusMeter consensus={Math.round(simState.metrics.consensus)} size={140} />
                                        </div>
                                    </div>

                                    {/* Right: Live transcript */}
                                    <GlassCard className="overflow-hidden" neonColor="none">
                                        <div className="h-full flex flex-col">
                                            <div className="p-2 border-b border-white/10">
                                                <h3 className="text-xs font-bold text-gray-400 uppercase">Live Transcript</h3>
                                            </div>
                                            <div className="flex-1 overflow-hidden">
                                                <LiveTranscript messages={simState.debateTranscript} maxMessages={8} />
                                            </div>
                                        </div>
                                    </GlassCard>
                                </div>
                            </div>
                        </GlassCard>
                    </div>

                    {/* BOTTOM ROW */}
                    <div className="grid grid-cols-[45fr_55fr] gap-4">
                        {/* Quadrant 3: 108-POLICY HEATMAP */}
                        <GlassCard className="overflow-hidden" neonColor="red">
                            <div className="h-full flex flex-col">
                                <div className="p-3 border-b border-white/10">
                                    <h2 className="text-sm font-bold neon-text-red uppercase tracking-wider">
                                        108-Policy Friction Heatmap
                                    </h2>
                                </div>
                                <div className="flex-1">
                                    <PolicyHeatmap policies={heatmapData} rows={9} cols={12} />
                                </div>
                            </div>
                        </GlassCard>

                        {/* Quadrant 4: WORD CLOUD + AI SUMMARY */}
                        <GlassCard className="overflow-hidden" neonColor="teal">
                            <div className="h-full flex flex-col">
                                <div className="p-3 border-b border-white/10">
                                    <h2 className="text-sm font-bold neon-text-cyan uppercase tracking-wider">
                                        Sentiment Word Cloud
                                    </h2>
                                </div>
                                <div className="flex-1">
                                    <WordCloud
                                        words={[
                                            { text: 'equipment', value: 140, sentiment: 'negative' },
                                            { text: 'subsidy', value: 120, sentiment: 'neutral' },
                                            { text: 'transparency', value: 100, sentiment: 'positive' },
                                            { text: 'farmers', value: 95, sentiment: 'neutral' },
                                            { text: 'cash', value: 90, sentiment: 'neutral' },
                                            { text: 'monitoring', value: 75, sentiment: 'positive' },
                                            ...simState.wordCloudWords.map((word, idx) => ({
                                                text: word,
                                                value: 70 - idx * 5,
                                                sentiment: 'neutral' as const,
                                            })),
                                        ]}
                                        summary={getAISummary()}
                                    />
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </main>

                {/* MINI-TILES ROW - 10vh */}
                <section className="h-[10vh] px-4 pb-2">
                    <div className="h-full grid grid-cols-4 grid-rows-3 gap-2">
                        <AnimatePresence mode="wait">
                            {miniTiles.map((tile, index) => (
                                <motion.div
                                    key={tile.title}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <MiniTile
                                        title={tile.title}
                                        value={tile.value}
                                        unit={tile.unit}
                                        trend={tile.trend}
                                        sparkline={tile.sparkline}
                                        color={tile.color as any}
                                        pulse={tile.title === 'Total Voices'}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </section>

                {/* FOOTER - 3vh */}
                <footer className="h-[3vh] border-t border-teal-success/30 flex items-center justify-center text-xs text-gray-500">
                    <span>
                        Data in <span className="text-teal-success">Mumbai DC-2</span> · Real-time · PostgreSQL ·
                        <span className="text-teal-success ml-1">Never leaves India</span>
                    </span>
                </footer>
            </div>

            {/* Simulation Controls */}
            <SimulationControls
                isPlaying={simState.status === 'playing'}
                currentTime={simState.currentTime}
                speed={simState.speed}
                scenario={simState.scenario}
                scenarios={scenarios}
                onPlayPause={handlePlayPause}
                onReset={handleReset}
                onSpeedChange={handleSpeedChange}
                onSeek={handleSeek}
                onScenarioChange={handleScenarioChange}
            />
        </div>
    );
}
