'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Scenario } from '@/lib/scenarios';

interface SimulationControlsProps {
    isPlaying: boolean;
    currentTime: number;
    speed: number;
    scenario: Scenario;
    scenarios: Scenario[];
    onPlayPause: () => void;
    onReset: () => void;
    onSpeedChange: (speed: number) => void;
    onSeek: (time: number) => void;
    onScenarioChange: (scenario: Scenario) => void;
}

const SPEED_OPTIONS = [1, 2, 5, 10];

export default function SimulationControls({
    isPlaying,
    currentTime,
    speed,
    scenario,
    scenarios,
    onPlayPause,
    onReset,
    onSpeedChange,
    onSeek,
    onScenarioChange,
}: SimulationControlsProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [showScenarios, setShowScenarios] = useState(false);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            // Space = play/pause
            if (e.code === 'Space' && e.target === document.body) {
                e.preventDefault();
                onPlayPause();
            }
            // R = reset
            if (e.code === 'KeyR' && e.target === document.body) {
                e.preventDefault();
                onReset();
            }
            // 1-4 = speed shortcuts
            if (['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code) && e.target === document.body) {
                const speedIndex = parseInt(e.code.replace('Digit', '')) - 1;
                if (SPEED_OPTIONS[speedIndex]) {
                    onSpeedChange(SPEED_OPTIONS[speedIndex]);
                }
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [onPlayPause, onReset, onSpeedChange]);

    const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percent = (x / rect.width) * 100;
        onSeek(Math.max(0, Math.min(100, percent)));
    };

    const formatTime = (percent: number) => {
        const totalSeconds = (percent / 100) * scenario.duration;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = Math.floor(totalSeconds % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <motion.div
            className="fixed bottom-6 right-6 z-50"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
        >
            <div className="glass-panel neon-border-cyan p-6 min-w-[400px]">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold neon-text-cyan uppercase tracking-wider flex items-center gap-2">
                        <span className="text-lg">🎮</span>
                        Simulation Controls
                    </h3>
                    <div className="text-xs text-gray-400">
                        {formatTime(currentTime)} / {formatTime(100)}
                    </div>
                </div>

                {/* Timeline */}
                <div className="mb-4">
                    <div
                        className="relative h-12 cursor-pointer group"
                        onClick={handleTimelineClick}
                    >
                        {/* Background track */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                            {/* Progress bar */}
                            <motion.div
                                className="h-full bg-gradient-to-r from-neon-cyan to-teal-success"
                                style={{ width: `${currentTime}%` }}
                                initial={{ width: 0 }}
                                animate={{ width: `${currentTime}%` }}
                            />
                        </div>

                        {/* Event markers */}
                        {scenario.events.map((event, idx) => (
                            <div
                                key={idx}
                                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                                style={{ left: `${event.time}%` }}
                            >
                                <motion.div
                                    className="w-3 h-3 rounded-full bg-neon-magenta shadow-neon-magenta"
                                    whileHover={{ scale: 1.5 }}
                                    title={event.message || event.text || event.type}
                                />
                            </div>
                        ))}

                        {/* Playhead */}
                        <motion.div
                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                            style={{ left: `${currentTime}%` }}
                            animate={{ scale: isPlaying ? [1, 1.2, 1] : 1 }}
                            transition={{ repeat: isPlaying ? Infinity : 0, duration: 1 }}
                        >
                            <div className="w-4 h-4 rounded-full bg-white shadow-neon-cyan border-2 border-neon-cyan" />
                        </motion.div>

                        {/* Phase labels */}
                        <div className="absolute -bottom-6 left-0 text-xs text-gray-500">Opening</div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">
                            Debate
                        </div>
                        <div className="absolute -bottom-6 right-0 text-xs text-gray-500">Resolution</div>
                    </div>
                </div>

                {/* Play Controls */}
                <div className="flex items-center gap-3 mb-4 mt-8">
                    {/* Play/Pause */}
                    <motion.button
                        onClick={onPlayPause}
                        className="flex-shrink-0 w-12 h-12 rounded-full bg-neon-cyan text-space-bg flex items-center justify-center font-bold hover:shadow-neon-cyan transition-shadow"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isPlaying ? '⏸' : '▶'}
                    </motion.button>

                    {/* Reset */}
                    <motion.button
                        onClick={onReset}
                        className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-colors flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Reset (R)"
                    >
                        🔄
                    </motion.button>

                    {/* Speed controls */}
                    <div className="flex-1 flex items-center gap-2">
                        <span className="text-xs text-gray-500">Speed:</span>
                        {SPEED_OPTIONS.map((s) => (
                            <motion.button
                                key={s}
                                onClick={() => onSpeedChange(s)}
                                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${speed === s
                                        ? 'bg-neon-cyan text-space-bg'
                                        : 'bg-gray-800 text-gray-400 hover:text-white'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                title={`${s}x speed (${s})`}
                            >
                                {s}x
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Scenario Selector */}
                <div className="relative">
                    <button
                        onClick={() => setShowScenarios(!showScenarios)}
                        className="w-full p-3 rounded bg-gray-800/50 border border-gray-700 hover:border-neon-cyan transition-colors text-left flex items-center justify-between group"
                    >
                        <div>
                            <div className="text-xs text-gray-500 mb-1">Scenario</div>
                            <div className="text-sm font-bold text-white group-hover:text-neon-cyan transition-colors">
                                {scenario.name}
                            </div>
                        </div>
                        <motion.span
                            animate={{ rotate: showScenarios ? 180 : 0 }}
                            className="text-gray-500"
                        >
                            ▼
                        </motion.span>
                    </button>

                    <AnimatePresence>
                        {showScenarios && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute bottom-full mb-2 w-full glass-panel neon-border-magenta p-2 max-h-64 overflow-y-auto"
                            >
                                {scenarios.map((s) => (
                                    <motion.button
                                        key={s.id}
                                        onClick={() => {
                                            onScenarioChange(s);
                                            setShowScenarios(false);
                                        }}
                                        className={`w-full p-3 rounded mb-2 text-left transition-colors ${s.id === scenario.id
                                                ? 'bg-neon-cyan/20 border border-neon-cyan'
                                                : 'bg-gray-800/30 border border-transparent hover:border-gray-600'
                                            }`}
                                        whileHover={{ scale: 1.02, x: 4 }}
                                    >
                                        <div className="text-sm font-bold text-white mb-1">{s.name}</div>
                                        <div className="text-xs text-gray-400">{s.description}</div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {Math.floor(s.duration / 60)}:{(s.duration % 60).toString().padStart(2, '0')} · {s.events.length} events
                                        </div>
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Keyboard shortcuts hint */}
                <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="text-xs text-gray-500 space-y-1">
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 rounded bg-gray-800 border border-gray-700 font-mono">Space</kbd>
                            <span>Play/Pause</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 rounded bg-gray-800 border border-gray-700 font-mono">R</kbd>
                            <span>Reset</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 rounded bg-gray-800 border border-gray-700 font-mono">1-4</kbd>
                            <span>Speed shortcuts</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
