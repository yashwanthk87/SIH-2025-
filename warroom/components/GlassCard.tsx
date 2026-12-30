'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    neonColor?: 'cyan' | 'magenta' | 'red' | 'teal' | 'none';
    hover?: boolean;
}

export default function GlassCard({
    children,
    className = '',
    neonColor = 'cyan',
    hover = false
}: GlassCardProps) {
    const neonClasses = {
        cyan: 'neon-border-cyan',
        magenta: 'neon-border-magenta',
        red: 'neon-border-red',
        teal: 'neon-border-teal',
        none: 'border border-white/10',
    };

    const Component = hover ? motion.div : 'div';
    const hoverProps = hover ? {
        whileHover: { scale: 1.02 },
        transition: { duration: 0.2 }
    } : {};

    return (
        <Component
            className={`glass-panel ${neonClasses[neonColor]} ${className}`}
            {...hoverProps}
        >
            {children}
        </Component>
    );
}
