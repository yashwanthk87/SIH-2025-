'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface TranscriptMessage {
    stakeholder: string;
    message: string;
    timestamp: string;
}

interface LiveTranscriptProps {
    messages: TranscriptMessage[];
    maxMessages?: number;
}

const STAKEHOLDER_COLORS: Record<string, string> = {
    PM: '#00ffff',
    FM: '#00ffaa',
    HM: '#ff00ff',
    Farmers: '#ffff00',
    Workers: '#ff6600',
    Tech: '#00aaff',
    Youth: '#ff0099',
};

export default function LiveTranscript({ messages, maxMessages = 8 }: LiveTranscriptProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const displayMessages = messages.slice(0, maxMessages);

    useEffect(() => {
        // Auto-scroll to bottom when new message arrives
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div
            ref={containerRef}
            className="h-full overflow-y-auto custom-scrollbar space-y-2 p-4"
        >
            <AnimatePresence initial={false}>
                {displayMessages.map((msg, index) => {
                    const color = STAKEHOLDER_COLORS[msg.stakeholder] || '#ffffff';

                    return (
                        <motion.div
                            key={`${msg.timestamp}-${index}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-start gap-3"
                        >
                            {/* Stakeholder badge */}
                            <div
                                className="px-2 py-1 rounded text-xs font-bold whitespace-nowrap flex-shrink-0"
                                style={{
                                    borderColor: color,
                                    borderWidth: 1,
                                    color: color,
                                    boxShadow: `0 0 10px ${color}40`,
                                }}
                            >
                                {msg.stakeholder}
                            </div>

                            {/* Message */}
                            <div className="flex-1">
                                <p className="text-sm text-gray-300 leading-relaxed">{msg.message}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {/* Typing indicator (optional) */}
            <motion.div
                className="flex items-center gap-2 mt-4 opacity-50"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                <div className="w-2 h-2 rounded-full bg-neon-cyan" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 rounded-full bg-neon-cyan" style={{ animationDelay: '0.4s' }} />
                <span className="text-xs text-gray-500 ml-2">Analyzing...</span>
            </motion.div>
        </div>
    );
}
