'use client';

import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from './GlassCard';

interface Comment {
    id: string;
    stakeholder: string;
    text: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    timestamp: string;
    rage_score: number;
}

interface LiveFeedProps {
    comments: Comment[];
    maxItems?: number;
}

const SENTIMENT_COLORS = {
    positive: '#00ffaa',
    negative: '#ff0033',
    neutral: '#00ffff',
};

const STAKEHOLDER_BACKGROUNDS = {
    PM: 'from-cyan-500/20 to-cyan-500/5',
    FM: 'from-teal-500/20 to-teal-500/5',
    HM: 'from-magenta-500/20 to-magenta-500/5',
    Farmers: 'from-yellow-500/20 to-yellow-500/5',
    Workers: 'from-orange-500/20 to-orange-500/5',
    Tech: 'from-blue-500/20 to-blue-500/5',
    Youth: 'from-pink-500/20 to-pink-500/5',
};

export default function LiveFeed({ comments, maxItems = 10 }: LiveFeedProps) {
    const displayComments = comments.slice(0, maxItems);

    return (
        <div className="h-full overflow-y-auto custom-scrollbar p-4 space-y-3">
            <AnimatePresence initial={false}>
                {displayComments.map((comment, index) => {
                    const sentimentColor = SENTIMENT_COLORS[comment.sentiment];
                    const bgGradient = STAKEHOLDER_BACKGROUNDS[comment.stakeholder as keyof typeof STAKEHOLDER_BACKGROUNDS] || 'from-gray-500/20 to-gray-500/5';

                    return (
                        <motion.div
                            key={comment.id}
                            initial={{ opacity: 0, y: -20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                            <GlassCard className="p-3 hover:scale-[102%] transition-transform cursor-pointer" neonColor="none">
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-50 rounded-lg`} />

                                <div className="relative">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-2">
                                        {/* Stakeholder tag */}
                                        <div
                                            className="px-2 py-1 rounded text-xs font-bold"
                                            style={{
                                                borderColor: sentimentColor,
                                                borderWidth: 1,
                                                color: sentimentColor,
                                            }}
                                        >
                                            {comment.stakeholder}
                                        </div>

                                        {/* Sentiment badge */}
                                        <div className="flex items-center gap-2">
                                            {/* Rage score */}
                                            {comment.rage_score > 70 && (
                                                <div className="text-xs text-blood-red font-mono">
                                                    🔥 {comment.rage_score}
                                                </div>
                                            )}

                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{
                                                    backgroundColor: sentimentColor,
                                                    boxShadow: `0 0 10px ${sentimentColor}`,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Comment text */}
                                    <p className="text-sm text-gray-300 leading-relaxed mb-2">
                                        {comment.text}
                                    </p>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                        <span>{new Date(comment.timestamp).toLocaleTimeString()}</span>
                                        <span className="uppercase tracking-wider">Live</span>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {/* Loading indicator (shown when no comments) */}
            {displayComments.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full mb-2"
                    />
                    <p className="text-sm">Waiting for live commentary...</p>
                </div>
            )}
        </div>
    );
}
