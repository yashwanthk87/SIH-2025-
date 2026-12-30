'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface ConsensusMeterProps {
    consensus: number; // 0-100
    size?: number;
}

export default function ConsensusMeter({ consensus, size = 180 }: ConsensusMeterProps) {
    const [displayValue, setDisplayValue] = useState(consensus);

    // Smooth transition to new consensus value
    useEffect(() => {
        const duration = 500; // ms
        const startValue = displayValue;
        const endValue = consensus;
        const startTime = Date.now();

        const animate = () => {
            const now = Date.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out function
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = startValue + (endValue - startValue) * eased;

            setDisplayValue(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [consensus]);

    // Color based on consensus level
    const getColor = (value: number) => {
        if (value < 40) return '#ff0033'; // blood-red
        if (value < 70) return '#ffff00'; // yellow
        return '#00ffaa'; // teal
    };

    const color = getColor(displayValue);
    const rotation = (displayValue / 100) * 180 - 90; // Map 0-100 to -90 to 90 degrees

    return (
        <div className="relative" style={{ width: size, height: size }}>
            {/* Background arc */}
            <svg className="absolute inset-0" viewBox="0 0 200 200">
                <defs>
                    <linearGradient id="meter-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff0033" />
                        <stop offset="50%" stopColor="#ffff00" />
                        <stop offset="100%" stopColor="#00ffaa" />
                    </linearGradient>
                </defs>

                {/* Background circle */}
                <circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="12"
                    strokeDasharray="267 267"
                    strokeDashoffset="133.5"
                    transform="rotate(-180 100 100)"
                />

                {/* Progress arc */}
                <motion.circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="url(#meter-gradient)"
                    strokeWidth="12"
                    strokeDasharray="267 267"
                    strokeDashoffset={267 - (267 * displayValue) / 100}
                    transform="rotate(-180 100 100)"
                    strokeLinecap="round"
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </svg>

            {/* Center display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                    className="text-5xl font-bold"
                    style={{ color }}
                    animate={{ color }}
                    transition={{ duration: 0.5 }}
                >
                    {Math.round(displayValue)}
                    <span className="text-2xl">%</span>
                </motion.div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Consensus</div>
            </div>

            {/* Needle (optional visual element) */}
            <motion.div
                className="absolute bottom-0 left-1/2 origin-bottom"
                style={{
                    width: 3,
                    height: size / 2 - 20,
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`,
                }}
                animate={{ rotate: rotation, backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            />
        </div>
    );
}
