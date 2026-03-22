import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    TouchableOpacity,
} from 'react-native';
import { getRamadanInfo, getFastingMessage, ramadanTheme, RAMADAN_CHALLENGES } from '../lib/ramadan/detector';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../constants/theme';

interface RamadanBannerProps {
    onPress?: () => void;
}

export default function RamadanBanner({ onPress }: RamadanBannerProps) {
    const info = getRamadanInfo();
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmerAnim, {
                    toValue: 0,
                    duration: 2000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const opacity = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.7, 1],
    });

    // If Ramadan is far away, show countdown
    if (!info.isRamadan && info.daysRemaining > 60) {
        return null; // Don't show banner if Ramadan is far away
    }

    // Find today's challenge if it's Ramadan
    const todayChallenge = info.isRamadan
        ? RAMADAN_CHALLENGES.find(c => c.day === info.currentDay) || RAMADAN_CHALLENGES.find(c => c.day <= info.currentDay)
        : null;

    if (info.isRamadan) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.9}
                style={styles.ramadanCard}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Animated.Text style={[styles.moonEmoji, { opacity }]}>
                        🌙
                    </Animated.Text>
                    <View style={styles.headerText}>
                        <Text style={styles.ramadanTitle}>Ramadan Mubarak</Text>
                        <Text style={styles.dayCounter}>
                            Jour {info.currentDay}/{info.totalDays}
                        </Text>
                    </View>
                    <View style={styles.progressCircle}>
                        <Text style={styles.progressText}>
                            {Math.round((info.currentDay / info.totalDays) * 100)}%
                        </Text>
                    </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBar}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${(info.currentDay / info.totalDays) * 100}%` },
                        ]}
                    />
                </View>

                {/* Fasting Message */}
                <Text style={styles.fastingMessage}>{getFastingMessage()}</Text>

                {/* Today's Challenge */}
                {todayChallenge && (
                    <View style={styles.challengeCard}>
                        <Text style={styles.challengeIcon}>{todayChallenge.icon}</Text>
                        <View style={styles.challengeContent}>
                            <Text style={styles.challengeTitle}>{todayChallenge.title}</Text>
                            <Text style={styles.challengeDesc}>{todayChallenge.description}</Text>
                        </View>
                    </View>
                )}
            </TouchableOpacity>
        );
    }

    // Countdown mode
    return (
        <View style={styles.countdownCard}>
            <Animated.Text style={[styles.moonEmoji, { opacity }]}>🌙</Animated.Text>
            <View style={styles.countdownContent}>
                <Text style={styles.countdownTitle}>Ramadan approche</Text>
                <Text style={styles.countdownNumber}>{info.daysRemaining}</Text>
                <Text style={styles.countdownLabel}>jours restants</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    ramadanCard: {
        backgroundColor: ramadanTheme.primaryBg,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1.5,
        borderColor: ramadanTheme.primaryBorder,
        marginBottom: spacing.lg,
        ...shadows.md,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    moonEmoji: {
        fontSize: 32,
        marginRight: spacing.md,
    },
    headerText: {
        flex: 1,
    },
    ramadanTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        color: ramadanTheme.primaryLight,
    },
    dayCounter: {
        fontSize: fontSize.sm,
        color: darkTheme.textMuted,
        marginTop: 2,
    },
    progressCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: ramadanTheme.primaryBg,
        borderWidth: 2,
        borderColor: ramadanTheme.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressText: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
        color: ramadanTheme.primaryLight,
    },
    progressBar: {
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        marginBottom: spacing.md,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: ramadanTheme.primary,
        borderRadius: 2,
    },
    fastingMessage: {
        fontSize: fontSize.sm,
        color: darkTheme.textSecondary,
        lineHeight: 20,
        marginBottom: spacing.md,
    },
    challengeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        borderRadius: radius.lg,
        padding: spacing.md,
        gap: spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.15)',
    },
    challengeIcon: {
        fontSize: 28,
    },
    challengeContent: {
        flex: 1,
    },
    challengeTitle: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.semibold,
        color: ramadanTheme.accent,
    },
    challengeDesc: {
        fontSize: fontSize.xs,
        color: darkTheme.textMuted,
        marginTop: 2,
    },

    // Countdown
    countdownCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ramadanTheme.primaryBg,
        borderRadius: radius.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: ramadanTheme.primaryBorder,
        marginBottom: spacing.lg,
        gap: spacing.md,
    },
    countdownContent: {
        flex: 1,
        alignItems: 'center',
    },
    countdownTitle: {
        fontSize: fontSize.sm,
        color: darkTheme.textMuted,
    },
    countdownNumber: {
        fontSize: fontSize['4xl'],
        fontWeight: fontWeight.extrabold,
        color: ramadanTheme.primaryLight,
    },
    countdownLabel: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});
