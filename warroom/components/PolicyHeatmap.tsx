'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface PolicyData {
    policy_id: number;
    intensity: number; // 0-100
    comments_count: number;
    name: string;
}

interface PolicyHeatmapProps {
    policies: PolicyData[];
    rows?: number;
    cols?: number;
}

export default function PolicyHeatmap({ policies, rows = 9, cols = 12 }: PolicyHeatmapProps) {
    const [hoveredPolicy, setHoveredPolicy] = useState<PolicyData | null>(null);

    // Ensure we have exactly rows × cols policies
    const gridPolicies = policies.slice(0, rows * cols);

    const getIntensityColor = (intensity: number) => {
        // Blood-red gradient
        const alpha = intensity / 100;
        return `rgba(255, 0, 51, ${alpha * 0.9})`;
    };

    return (
        <div className="relative w-full h-full p-4">
            {/* Grid */}
            <div
                className="grid gap-1 h-full"
                style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                }}
            >
                {gridPolicies.map((policy) => (
                    <motion.div
                        key={policy.policy_id}
                        className="relative cursor-pointer border border-white/10 rounded-sm overflow-hidden"
                        style={{
                            backgroundColor: getIntensityColor(policy.intensity),
                        }}
                        whileHover={{ scale: 1.15, zIndex: 10 }}
                        onHoverStart={() => setHoveredPolicy(policy)}
                        onHoverEnd={() => setHoveredPolicy(null)}
                    >
                        {/* Policy ID (visible on bright cells) */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[8px] font-mono opacity-50">
                                {policy.policy_id.toString().padStart(3, '0')}
                            </span>
                        </div>

                        {/* Hover glow */}
                        <motion.div
                            className="absolute inset-0 border-2 border-blood-red"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Tooltip */}
            {hoveredPolicy && (
                <motion.div
                    className="absolute z-50 glass-panel neon-border-red p-3 pointer-events-none"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        minWidth: '200px',
                    }}
                >
                    <div className="text-sm font-bold text-blood-red mb-1">{hoveredPolicy.name}</div>
                    <div className="text-xs text-gray-400">
                        <div>Policy ID: {hoveredPolicy.policy_id.toString().padStart(3, '0')}</div>
                        <div>Intensity: {hoveredPolicy.intensity}%</div>
                        <div>Comments: {hoveredPolicy.comments_count.toLocaleString()}</div>
                    </div>
                </motion.div>
            )}

            {/* Legend */}
            <div className="absolute bottom-2 right-2 flex items-center gap-2 text-xs">
                <span className="text-gray-500">Low</span>
                <div className="flex h-3 w-24">
                    {[0, 25, 50, 75, 100].map((intensity) => (
                        <div
                            key={intensity}
                            className="flex-1"
                            style={{ backgroundColor: getIntensityColor(intensity) }}
                        />
                    ))}
                </div>
                <span className="text-gray-500">High</span>
            </div>
        </div>
    );
}
