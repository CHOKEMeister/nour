import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Dimensions,
    TouchableOpacity,
    Modal,
} from 'react-native';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../constants/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface StreakCelebrationProps {
    visible: boolean;
    streakCount: number;
    onClose: () => void;
}

// Milestone messages
function getMilestoneMessage(streak: number): { title: string; subtitle: string; emoji: string } {
    if (streak >= 365) return { title: 'Un An de Dévotion ! 🏆', subtitle: 'Votre constance est inspirante. Allah récompense les actes réguliers.', emoji: '🏆' };
    if (streak >= 100) return { title: '100 Jours ! 💎', subtitle: 'Votre persévérance est exceptionnelle. Continuez sur cette voie bénie.', emoji: '💎' };
    if (streak >= 40) return { title: '40 Jours Consécutifs ! ⭐', subtitle: 'Le Prophète ﷺ a dit : "Quiconque accomplit une chose pendant 40 jours..."', emoji: '⭐' };
    if (streak >= 30) return { title: '1 Mois de Streak ! 🌟', subtitle: 'Une habitude s\'est formée. Allah aime les actes réguliers.', emoji: '🌟' };
    if (streak >= 14) return { title: '2 Semaines ! 🔥', subtitle: 'Votre engagement grandit chaque jour. Bravo !', emoji: '🔥' };
    if (streak >= 7) return { title: '1 Semaine ! 🎉', subtitle: 'Vous avez maintenu votre streak pendant 7 jours. MashaAllah !', emoji: '🎉' };
    if (streak >= 3) return { title: '3 Jours ! 🌱', subtitle: 'Le début d\'une belle habitude. Continuez !', emoji: '🌱' };
    return { title: `${streak} jours de streak !`, subtitle: 'Chaque jour compte dans votre parcours spirituel.', emoji: '🔥' };
}

// Floating particle component
function Particle({ delay, xStart }: { delay: number; xStart: number }) {
    const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        const floatUp = Animated.parallel([
            Animated.timing(translateY, {
                toValue: -100,
                duration: 3000 + Math.random() * 2000,
                delay,
                useNativeDriver: true,
            }),
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 500,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 1000,
                    delay: delay + 2000,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(scale, {
                toValue: 1.5,
                duration: 3500,
                delay,
                useNativeDriver: true,
            }),
        ]);

        floatUp.start();

        return () => floatUp.stop();
    }, []);

    const particles = ['✨', '⭐', '🌟', '💫', '🔥'];
    const particle = particles[Math.floor(Math.random() * particles.length)];

    return (
        <Animated.Text
            style={[
                styles.particle,
                {
                    transform: [{ translateY }, { scale }],
                    opacity,
                    left: xStart,
                },
            ]}
        >
            {particle}
        </Animated.Text>
    );
}

export default function StreakCelebration({ visible, streakCount, onClose }: StreakCelebrationProps) {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;
    const bounceAnim = useRef(new Animated.Value(0)).current;

    const milestone = getMilestoneMessage(streakCount);

    useEffect(() => {
        if (visible) {
            Animated.sequence([
                Animated.parallel([
                    Animated.spring(scaleAnim, {
                        toValue: 1,
                        friction: 4,
                        tension: 80,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 1,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                ]),
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(bounceAnim, {
                            toValue: -10,
                            duration: 800,
                            useNativeDriver: true,
                        }),
                        Animated.timing(bounceAnim, {
                            toValue: 0,
                            duration: 800,
                            useNativeDriver: true,
                        }),
                    ])
                ),
            ]).start();
        } else {
            scaleAnim.setValue(0);
            opacityAnim.setValue(0);
            bounceAnim.setValue(0);
        }
    }, [visible]);

    if (!visible) return null;

    return (
        <Modal
            transparent
            animationType="none"
            visible={visible}
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                {/* Floating particles */}
                {Array.from({ length: 12 }).map((_, i) => (
                    <Particle
                        key={i}
                        delay={i * 200}
                        xStart={Math.random() * SCREEN_WIDTH}
                    />
                ))}

                <Animated.View
                    style={[
                        styles.card,
                        {
                            opacity: opacityAnim,
                            transform: [
                                { scale: scaleAnim },
                                { translateY: bounceAnim },
                            ],
                        },
                    ]}
                >
                    {/* Streak Count Circle */}
                    <View style={styles.streakCircle}>
                        <Text style={styles.streakEmoji}>{milestone.emoji}</Text>
                        <Text style={styles.streakNumber}>{streakCount}</Text>
                        <Text style={styles.streakDays}>jours</Text>
                    </View>

                    <Text style={styles.title}>{milestone.title}</Text>
                    <Text style={styles.subtitle}>{milestone.subtitle}</Text>

                    {/* Progress to next milestone */}
                    {streakCount < 365 && (
                        <View style={styles.nextMilestone}>
                            <Text style={styles.nextLabel}>
                                Prochain palier : {getNextMilestone(streakCount)} jours
                            </Text>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${getProgress(streakCount)}%` },
                                    ]}
                                />
                            </View>
                        </View>
                    )}

                    <TouchableOpacity style={styles.button} onPress={onClose} activeOpacity={0.8}>
                        <Text style={styles.buttonText}>Al Hamdoulilah ! 🤲</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
}

function getNextMilestone(current: number): number {
    const milestones = [3, 7, 14, 30, 40, 100, 365];
    return milestones.find(m => m > current) || 365;
}

function getProgress(current: number): number {
    const milestones = [0, 3, 7, 14, 30, 40, 100, 365];
    for (let i = 1; i < milestones.length; i++) {
        if (current < milestones[i]) {
            const prev = milestones[i - 1];
            const next = milestones[i];
            return ((current - prev) / (next - prev)) * 100;
        }
    }
    return 100;
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    particle: {
        position: 'absolute',
        fontSize: 24,
    },
    card: {
        width: SCREEN_WIDTH * 0.85,
        backgroundColor: darkTheme.surface,
        borderRadius: radius['3xl'],
        padding: spacing['3xl'],
        alignItems: 'center',
        borderWidth: 2,
        borderColor: darkTheme.primaryBorder,
        ...shadows.xl,
    },
    streakCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: darkTheme.primaryBg,
        borderWidth: 3,
        borderColor: darkTheme.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xl,
        ...shadows.glow('#10B981'),
    },
    streakEmoji: {
        fontSize: 28,
        position: 'absolute',
        top: -5,
    },
    streakNumber: {
        fontSize: fontSize['5xl'],
        fontWeight: fontWeight.extrabold,
        color: darkTheme.primary,
        marginTop: 8,
    },
    streakDays: {
        fontSize: fontSize.xs,
        color: darkTheme.textMuted,
        fontWeight: fontWeight.semibold,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    title: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: spacing.xl,
        paddingHorizontal: spacing.sm,
    },
    nextMilestone: {
        width: '100%',
        marginBottom: spacing.xl,
    },
    nextLabel: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    progressBar: {
        width: '100%',
        height: 6,
        backgroundColor: darkTheme.glass,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: darkTheme.primary,
        borderRadius: 3,
    },
    button: {
        width: '100%',
        backgroundColor: darkTheme.primary,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        ...shadows.glow('#10B981'),
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
    },
});
