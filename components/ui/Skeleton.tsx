/**
 * 🦴 Loading Skeleton Component
 * Animated placeholder for content loading states
 */
import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { darkTheme, radius, spacing } from '../../constants/theme';

interface SkeletonProps {
    width?: number | string;
    height?: number;
    borderRadius?: number;
    style?: ViewStyle;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = radius.sm, style }: SkeletonProps) {
    const shimmer = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmer, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmer, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const opacity = shimmer.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.7],
    });

    return (
        <Animated.View
            style={[
                {
                    width: width as any,
                    height,
                    borderRadius,
                    backgroundColor: darkTheme.surfaceAlt,
                    opacity,
                },
                style,
            ]}
        />
    );
}

/** Card-level skeleton with multiple lines */
export function SkeletonCard({ lines = 3, style }: { lines?: number; style?: ViewStyle }) {
    return (
        <View style={[styles.card, style]}>
            <Skeleton width="60%" height={20} borderRadius={radius.md} />
            <View style={styles.spacer} />
            {Array.from({ length: lines }).map((_, i) => (
                <Skeleton
                    key={i}
                    width={i === lines - 1 ? '40%' : '100%'}
                    height={14}
                    style={styles.line}
                />
            ))}
        </View>
    );
}

/** Prayer card skeleton */
export function PrayerSkeleton() {
    return (
        <View style={styles.prayerCard}>
            <Skeleton width={48} height={48} borderRadius={24} />
            <View style={styles.prayerContent}>
                <Skeleton width="50%" height={16} />
                <Skeleton width="30%" height={12} style={styles.line} />
            </View>
            <Skeleton width={40} height={24} borderRadius={12} />
        </View>
    );
}

/** List of prayer skeletons */
export function PrayerListSkeleton() {
    return (
        <View>
            {[1, 2, 3, 4, 5].map(i => (
                <PrayerSkeleton key={i} />
            ))}
        </View>
    );
}

/** Dashboard skeleton */
export function DashboardSkeleton() {
    return (
        <View style={styles.dashboard}>
            {/* Header */}
            <View style={styles.dashboardHeader}>
                <Skeleton width={200} height={28} />
                <Skeleton width={40} height={40} borderRadius={20} />
            </View>
            {/* Stats row */}
            <View style={styles.statsRow}>
                <SkeletonCard lines={1} style={styles.statCard} />
                <SkeletonCard lines={1} style={styles.statCard} />
            </View>
            {/* Prayer list */}
            <PrayerListSkeleton />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: darkTheme.border,
        marginBottom: spacing.md,
    },
    spacer: {
        height: spacing.md,
    },
    line: {
        marginTop: spacing.sm,
    },
    prayerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.lg,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: darkTheme.border,
        gap: spacing.md,
    },
    prayerContent: {
        flex: 1,
    },
    dashboard: {
        padding: spacing.xl,
    },
    dashboardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing['2xl'],
    },
    statsRow: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
    },
});
