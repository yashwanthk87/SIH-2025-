'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Word {
    text: string;
    value: number;
    sentiment: 'positive' | 'negative' | 'neutral';
}

interface WordCloudProps {
    words: Word[];
    summary: string[];
}

export default function WordCloud({ words, summary }: WordCloudProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const getSentimentColor = (sentiment: string) => {
        switch (sentiment) {
            case 'positive':
                return '#00ffaa';
            case 'negative':
                return '#ff0033';
            default:
                return '#00ffff';
        }
    };

    const getFontSize = (value: number) => {
        const min = Math.min(...words.map(w => w.value));
        const max = Math.max(...words.map(w => w.value));
        const normalized = (value - min) / (max - min);
        return 12 + normalized * 40; // 12px to 52px
    };

    if (!mounted) return null;

    return (
        <div className="flex h-full">
            {/* Word Cloud (70%) */}
            <div className="w-[70%] relative flex items-center justify-center p-6 overflow-hidden">
                <div className="relative w-full h-full flex flex-wrap items-center justify-center gap-3">
                    {words.map((word, index) => {
                        const fontSize = getFontSize(word.value);
                        const color = getSentimentColor(word.sentiment);

                        return (
                            <motion.div
                                key={word.text}
                                className="cursor-pointer font-bold"
                                style={{
                                    fontSize: `${fontSize}px`,
                                    color: color,
                                    textShadow: `0 0 10px ${color}`,
                                }}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0.7, 1, 0.7],
                                    scale: 1,
                                    y: [0, -5, 0],
                                }}
                                transition={{
                                    opacity: {
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: index * 0.1,
                                    },
                                    scale: {
                                        duration: 0.5,
                                        delay: index * 0.05,
                                    },
                                    y: {
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.1,
                                        ease: 'easeInOut',
                                    },
                                }}
                                whileHover={{
                                    scale: 1.2,
                                    textShadow: `0 0 20px ${color}`,
                                }}
                            >
                                {word.text}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* AI Summary (30%) */}
            <div className="w-[30%] border-l border-white/10 p-4 flex flex-col justify-center">
                <div className="mb-4">
                    <h3 className="text-sm font-bold text-neon-cyan mb-2 uppercase tracking-wider">
                        AI Summary
                    </h3>
                </div>

                <div className="space-y-4">
                    {summary.map((item, index) => (
                        <motion.div
                            key={index}
                            className="glass-panel p-3 border border-neon-cyan/30"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <p className="text-xs leading-relaxed text-gray-300">{item}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Live indicator */}
                <div className="mt-6 flex items-center gap-2">
                    <motion.div
                        className="w-2 h-2 rounded-full bg-teal-success"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Live Analysis</span>
                </div>
            </div>
        </div>
    );
}
