import React, { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
    children: ReactNode;
    className?: string;
}

export default function GlassCard({ children, className = '', ...props }: GlassCardProps) {
    return (
        <View
            className={`glass-panel rounded-2xl border border-white/40 dark:border-white/10 shadow-xl ${className}`}
            {...props}
        >
            {children}
        </View>
    );
}
