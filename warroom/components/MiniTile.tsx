'use client';

import { motion } from 'framer-motion';
import { LineChart, Line } from 'recharts';
import { ReactNode } from 'react';

interface MiniTileProps {
    title: string;
    value: string | number;
    unit?: string;
    trend?: 'up' | 'down' | 'stable';
    sparkline?: number[];
    color?: 'cyan' | 'magenta' | 'red' | 'teal' | 'yellow' | 'orange';
    icon?: ReactNode;
    pulse?: boolean;
}

const colorMap = {
    cyan: {
        border: 'border-neon-cyan',
        shadow: 'shadow-neon-cyan',
        text: 'text-neon-cyan',
        line: '#00ffff',
    },
    magenta: {
        border: 'border-neon-magenta',
        shadow: 'shadow-neon-magenta',
        text: 'text-neon-magenta',
        line: '#ff00ff',
    },
    red: {
        border: 'border-blood-red',
        shadow: 'shadow-neon-red',
        text: 'text-blood-red',
        line: '#ff0033',
    },
    teal: {
        border: 'border-teal-success',
        shadow: 'shadow-neon-teal',
        text: 'text-teal-success',
        line: '#00ffaa',
    },
    yellow: {
        border: 'border-neon-yellow',
        shadow: 'shadow-lg',
        text: 'text-neon-yellow',
        line: '#ffff00',
    },
    orange: {
        border: 'border-rage-orange',
        shadow: 'shadow-lg',
        text: 'text-rage-orange',
        line: '#ff6600',
    },
};

export default function MiniTile({
    title,
    value,
    unit,
    trend,
    sparkline,
    color = 'cyan',
    icon,
    pulse = false,
}: MiniTileProps) {
    const colors = colorMap[color];

    const chartData = sparkline?.map((value, index) => ({ value, index })) || [];

    const trendIcon = trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→';
    const trendColor = trend === 'up' ? 'text-teal-success' : trend === 'down' ? 'text-blood-red' : 'text-gray-400';

    return (
        <motion.div
            className={`glass-panel ${colors.border} ${colors.shadow} p-4 relative overflow-hidden group cursor-pointer`}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.2 }}
            animate={pulse ? { scale: [1, 1.02, 1] } : {}}
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30 opacity-50"></div>

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{title}</h3>
                    {trend && (
                        <span className={`text-sm ${trendColor}`}>{trendIcon}</span>
                    )}
                </div>

                {/* Value */}
                <div className={`text-3xl font-bold ${colors.text} mb-2 ${pulse ? 'animate-pulse-slow' : ''}`}>
                    {value}
                    {unit && <span className="text-lg ml-1 opacity-70">{unit}</span>}
                </div>

                {/* Sparkline */}
                {sparkline && sparkline.length > 0 && (
                    <div className="h-12 -mx-2 mt-2">
                        <LineChart width={200} height={48} data={chartData}>
                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke={colors.line}
                                strokeWidth={2}
                                dot={false}
                                isAnimationActive={false}
                            />
                        </LineChart>
                    </div>
                )}

                {/* Icon overlay */}
                {icon && (
                    <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-40 transition-opacity">
                        {icon}
                    </div>
                )}
            </div>

            {/* Glow effect on hover */}
            <div className={`absolute inset-0 ${colors.shadow} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
        </motion.div>
    );
}
