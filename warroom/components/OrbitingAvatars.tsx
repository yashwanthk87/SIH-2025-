'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Avatar {
    id: string;
    label: string;
    color: string;
}

const AVATARS: Avatar[] = [
    { id: 'pm', label: 'PM', color: '#00ffff' },
    { id: 'fm', label: 'FM', color: '#00ffaa' },
    { id: 'hm', label: 'HM', color: '#ff00ff' },
    { id: 'farmers', label: 'Farmers', color: '#ffff00' },
    { id: 'workers', label: 'Workers', color: '#ff6600' },
    { id: 'tech', label: 'Tech', color: '#00aaff' },
    { id: 'youth', label: 'Youth', color: '#ff0099' },
];

interface OrbitingAvatarsProps {
    size?: number;
}

export default function OrbitingAvatars({ size = 300 }: OrbitingAvatarsProps) {
    const radius = size / 2 - 40;
    const angleStep = (2 * Math.PI) / AVATARS.length;
    const [rotation, setRotation] = useState(0);

    // Smooth continuous rotation
    useEffect(() => {
        let animationFrameId: number;
        let lastTime = Date.now();

        const animate = () => {
            const now = Date.now();
            const delta = (now - lastTime) / 1000; // seconds
            lastTime = now;

            setRotation((prev) => (prev + delta * 18) % 360); // 18 degrees per second = 20s full rotation

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return (
        <div className="relative" style={{ width: size, height: size }}>
            {/* Center glow */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    className="w-24 h-24 rounded-full bg-gradient-radial from-neon-cyan/20 to-transparent"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                />
            </div>

            {/* Orbiting avatars */}
            {AVATARS.map((avatar, index) => {
                const angle = (angleStep * index) + (rotation * Math.PI / 180);
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                    <motion.div
                        key={avatar.id}
                        className="absolute"
                        style={{
                            left: '50%',
                            top: '50%',
                            x,
                            y,
                            translateX: '-50%',
                            translateY: '-50%',
                        }}
                    >
                        <motion.div
                            className="relative w-16 h-16 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer group"
                            style={{
                                backgroundColor: 'rgba(15, 23, 42, 0.8)',
                                borderColor: avatar.color,
                                borderWidth: 2,
                                boxShadow: `0 0 20px ${avatar.color}50`,
                                color: avatar.color,
                            }}
                            whileHover={{ scale: 1.3, zIndex: 10 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            {avatar.label}

                            {/* Tooltip */}
                            <div className="absolute bottom-full mb-2 hidden group-hover:block z-20">
                                <div
                                    className="px-3 py-1 rounded text-xs whitespace-nowrap"
                                    style={{
                                        backgroundColor: avatar.color,
                                        color: '#0a0e1a',
                                    }}
                                >
                                    {avatar.label}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Rotating circle path */}
            <svg
                className="absolute inset-0"
                style={{ width: size, height: size }}
            >
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="rgba(0, 255, 255, 0.15)"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    style={{ transform: `rotate(${rotation}deg)`, transformOrigin: 'center' }}
                />
            </svg>
        </div>
    );
}
