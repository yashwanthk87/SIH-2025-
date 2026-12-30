'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { MiniTileData } from '@/lib/mockData';

// Large Mini Tile for full-screen view
function LargeMiniTile({
    tile,
    index,
}: {
    tile: MiniTileData;
    index: number;
}) {
    const router = useRouter();

    const colorMap: Record<string, any> = {
        cyan: {
            border: 'border-neon-cyan',
            shadow: 'shadow-neon-cyan',
            text: 'text-neon-cyan',
            bg: 'from-neon-cyan/20',
        },
        magenta: {
            border: 'border-neon-magenta',
            shadow: 'shadow-neon-magenta',
            text: 'text-neon-magenta',
            bg: 'from-neon-magenta/20',
        },
        red: {
            border: 'border-blood-red',
            shadow: 'shadow-neon-red',
            text: 'text-blood-red',
            bg: 'from-blood-red/20',
        },
        teal: {
            border: 'border-teal-success',
            shadow: 'shadow-neon-teal',
            text: 'text-teal-success',
            bg: 'from-teal-success/20',
        },
        yellow: {
            border: 'border-neon-yellow',
            shadow: 'shadow-lg',
            text: 'text-neon-yellow',
            bg: 'from-neon-yellow/20',
        },
        orange: {
            border: 'border-rage-orange',
            shadow: 'shadow-lg',
            text: 'text-rage-orange',
            bg: 'from-rage-orange/20',
        },
    };

    const colors = colorMap[tile.color] || colorMap.cyan;
    const trendIcon = tile.trend === 'up' ? '↗' : tile.trend === 'down' ? '↘' : '→';
    const trendColor = tile.trend === 'up' ? 'text-teal-success' : tile.trend === 'down' ? 'text-blood-red' : 'text-gray-400';

    const handleClick = () => {
        router.push('/antigravity');
    };

    return (
        <motion.div
            className={`glass-panel ${colors.border} ${colors.shadow} p-8 relative overflow-hidden cursor-pointer group`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClick}
        >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} to-transparent opacity-30`} />

            <div className="relative z-10 h-full flex flex-col">
                {/* Title */}
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm md:text-base uppercase tracking-wider text-gray-400 font-bold">
                        {tile.title}
                    </h3>
                    <span className={`text-2xl ${trendColor}`}>{trendIcon}</span>
                </div>

                {/* Value */}
                <div className={`text-4xl md:text-6xl lg:text-7xl font-bold ${colors.text} mb-6 flex-1 flex items-center`}>
                    <motion.span
                        animate={
                            tile.title === 'Total Voices' || tile.title === 'Hottest Phrase'
                                ? { scale: [1, 1.1, 1] }
                                : {}
                        }
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        {tile.value}
                        {tile.unit && <span className="text-2xl md:text-3xl ml-2 opacity-70">{tile.unit}</span>}
                    </motion.span>
                </div>

                {/* Mini sparkline */}
                {tile.sparkline && tile.sparkline.length > 0 && (
                    <div className="h-16 flex items-end gap-1">
                        {tile.sparkline.slice(-20).map((value, i) => (
                            <motion.div
                                key={i}
                                className={`flex-1 ${colors.bg} rounded-t`}
                                style={{
                                    height: `${(value / 100) * 100}%`,
                                    minHeight: '2px',
                                }}
                                initial={{ height: 0 }}
                                animate={{ height: `${(value / 100) * 100}%` }}
                                transition={{ delay: index * 0.05 + i * 0.02 }}
                            />
                        ))}
                    </div>
                )}

                {/* Tap hint */}
                <div className="mt-4 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    Tap to view full war-room →
                </div>
            </div>

            {/* Glow effect */}
            <div className={`absolute inset-0 ${colors.shadow} opacity-0 group-hover:opacity-20 transition-opacity`} />
        </motion.div>
    );
}

export default function MiniTilesPage() {
    const [tiles, setTiles] = useState<MiniTileData[]>([]);

    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/stats');
                const data = await res.json();
                setTiles(data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            }
        };

        fetchData();

        // Auto-refresh every 5 seconds
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-space-bg text-white overflow-auto">
            {/* Particle background */}
            <div className="particle-bg" />

            {/* Main container */}
            <div className="relative z-10 p-4 md:p-8">
                {/* Header */}
                <motion.div
                    className="mb-8 text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl md:text-5xl font-bold neon-text-cyan tracking-wider mb-2">
                        ANTIGRAVITY MINI
                    </h1>
                    <p className="text-sm text-gray-400">Real-time metrics · Auto-refresh every 5s</p>
                </motion.div>

                {/* Tiles Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 max-w-[1920px] mx-auto">
                    {tiles.map((tile, index) => (
                        <div key={index} className="aspect-square">
                            <LargeMiniTile tile={tile} index={index} />
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <motion.div
                    className="mt-12 text-center text-xs text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p>
                        Tap any tile to navigate to main war-room ·
                        <span className="text-teal-success ml-2">Live from Mumbai DC-2</span>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
