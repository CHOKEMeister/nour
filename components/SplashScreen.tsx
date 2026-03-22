import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { darkTheme, spacing, fontSize, fontWeight } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
    onFinish?: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.5)).current;
    const titleAnim = useRef(new Animated.Value(0)).current;
    const subtitleAnim = useRef(new Animated.Value(0)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            // Logo entrance
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    tension: 50,
                    friction: 7,
                    useNativeDriver: true,
                }),
            ]),
            // Title fade in
            Animated.timing(titleAnim, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
            // Subtitle
            Animated.timing(subtitleAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        // Shimmer loop
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmerAnim, {
                    toValue: 0,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Auto-dismiss after 2.5s
        const timer = setTimeout(() => {
            onFinish?.();
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    const glowOpacity = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.8],
    });

    return (
        <View style={styles.container}>
            {/* Background decorative elements */}
            <Animated.View style={[styles.bgCircle, styles.bgCircle1, { opacity: glowOpacity }]} />
            <Animated.View style={[styles.bgCircle, styles.bgCircle2, { opacity: glowOpacity }]} />

            {/* Main content */}
            <View style={styles.content}>
                {/* Logo */}
                <Animated.View
                    style={[
                        styles.logoContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ scale: scaleAnim }],
                        },
                    ]}
                >
                    <Animated.View style={[styles.logoGlow, { opacity: glowOpacity }]} />
                    <Text style={styles.logoEmoji}>🕌</Text>
                </Animated.View>

                {/* App Name */}
                <Animated.Text
                    style={[
                        styles.title,
                        {
                            opacity: titleAnim,
                            transform: [
                                {
                                    translateY: titleAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [20, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    Nour
                </Animated.Text>

                {/* Subtitle */}
                <Animated.Text
                    style={[
                        styles.subtitle,
                        {
                            opacity: subtitleAnim,
                            transform: [
                                {
                                    translateY: subtitleAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [10, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    Compagnon Spirituel
                </Animated.Text>

                {/* Decorative verse */}
                <Animated.Text style={[styles.verse, { opacity: subtitleAnim }]}>
                    ﴿ ٱللَّهُ نُورُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ ﴾
                </Animated.Text>
                <Animated.Text style={[styles.verseRef, { opacity: subtitleAnim }]}>
                    An-Nur 24:35
                </Animated.Text>
            </View>

            {/* Bottom */}
            <Animated.View style={[styles.bottom, { opacity: subtitleAnim }]}>
                <View style={styles.loadingDots}>
                    <View style={[styles.dot, styles.dot1]} />
                    <View style={[styles.dot, styles.dot2]} />
                    <View style={[styles.dot, styles.dot3]} />
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bgCircle: {
        position: 'absolute',
        borderRadius: 9999,
    },
    bgCircle1: {
        width: 300,
        height: 300,
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        top: height * 0.1,
        right: -100,
    },
    bgCircle2: {
        width: 250,
        height: 250,
        backgroundColor: 'rgba(99, 102, 241, 0.05)',
        bottom: height * 0.15,
        left: -80,
    },
    content: {
        alignItems: 'center',
    },
    logoContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing['2xl'],
    },
    logoGlow: {
        position: 'absolute',
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
    },
    logoEmoji: {
        fontSize: 56,
    },
    title: {
        fontSize: fontSize['5xl'],
        fontWeight: fontWeight.extrabold,
        color: darkTheme.primary,
        marginBottom: spacing.sm,
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: fontSize.lg,
        color: darkTheme.textSecondary,
        fontWeight: fontWeight.medium,
        marginBottom: spacing['3xl'],
    },
    verse: {
        fontSize: fontSize['2xl'],
        color: darkTheme.textMuted,
        fontWeight: fontWeight.normal,
        textAlign: 'center',
        marginBottom: spacing.sm,
        fontFamily: 'System',
    },
    verseRef: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        fontWeight: fontWeight.medium,
    },
    bottom: {
        position: 'absolute',
        bottom: 60,
        alignItems: 'center',
    },
    loadingDots: {
        flexDirection: 'row',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: darkTheme.primary,
    },
    dot1: { opacity: 0.3 },
    dot2: { opacity: 0.6 },
    dot3: { opacity: 1 },
});
