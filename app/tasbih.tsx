import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, RotateCcw, Users, User } from 'lucide-react-native';
import { useData } from '../context/DataContext';
import { usePartnerMode } from '../hooks/usePartnerMode';
import { DHIKRS } from '../lib/data/dhikrs';
import Svg, { Circle } from 'react-native-svg';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../constants/theme';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.7;
const STROKE_WIDTH = 15;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TasbihScreen() {
    const router = useRouter();
    const {
        incrementTasbih,
        getTasbihCountForDate,
        getTasbihCountForWeek,
        getLifetimeTasbihCount,
        resetLifetimeTasbih,
        currentUser,
    } = useData();

    const {
        partnership,
        sharedDhikr,
        incrementSharedDhikr,
        changeSharedDhikrPhrase,
        resetSharedDhikr
    } = usePartnerMode();

    const [mode, setMode] = useState<'solo' | 'duo'>('solo');
    const [currentDhikrIndex, setCurrentDhikrIndex] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (mode === 'duo' && sharedDhikr) {
            setCount(sharedDhikr.count);
            const safeIndex = (sharedDhikr.phraseIndex || 0) % DHIKRS.length;
            setCurrentDhikrIndex(safeIndex);
        }
    }, [mode, sharedDhikr]);

    const currentDhikr = DHIKRS[currentDhikrIndex];
    const target = currentDhikr.target;

    const progressAnimation = useRef(new Animated.Value(0)).current;
    const scaleAnimation = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        animateProgress();
    }, [count, target]);

    const animateProgress = () => {
        Animated.timing(progressAnimation, {
            toValue: count / target,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const animateTap = () => {
        Animated.sequence([
            Animated.timing(scaleAnimation, { toValue: 0.95, duration: 50, useNativeDriver: true }),
            Animated.timing(scaleAnimation, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start();
    };

    const handleTap = () => {
        Vibration.vibrate(10);
        animateTap();

        if (mode === 'solo') {
            if (count < target) {
                setCount(c => c + 1);
                incrementTasbih();
                if (count + 1 === target) {
                    Vibration.vibrate([0, 50, 50, 50]);
                }
            } else {
                setCount(c => c + 1);
                incrementTasbih();
            }
        } else {
            incrementSharedDhikr();
            if ((count + 1) % target === 0) {
                Vibration.vibrate([0, 50, 50, 50]);
            }
        }
    };

    const handleResetCycle = () => {
        Vibration.vibrate(20);
        if (mode === 'solo') {
            setCount(0);
        } else {
            resetSharedDhikr();
        }
    };

    const handleNextDhikr = () => {
        if (mode === 'solo') {
            setCurrentDhikrIndex((prev) => (prev + 1) % DHIKRS.length);
            setCount(0);
        } else {
            changeSharedDhikrPhrase('next');
        }
    };

    const handlePrevDhikr = () => {
        if (mode === 'solo') {
            setCurrentDhikrIndex((prev) => (prev - 1 + DHIKRS.length) % DHIKRS.length);
            setCount(0);
        } else {
            changeSharedDhikrPhrase('prev');
        }
    };

    const strokeDashoffset = progressAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [CIRCUMFERENCE, 0],
    });

    const todayCount = getTasbihCountForDate(currentUser.id, new Date().toISOString().split('T')[0]);
    const weekCount = getTasbihCountForWeek(currentUser.id);
    const totalCount = getLifetimeTasbihCount(currentUser.id);

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    {mode === 'duo' ? 'Réciter Ensemble' : 'Mon Dhikr Quotidien'}
                </Text>
                <View style={styles.modeToggle}>
                    <TouchableOpacity
                        style={[styles.modeButton, mode === 'solo' && styles.modeButtonActive]}
                        onPress={() => setMode('solo')}
                    >
                        <User size={16} color={mode === 'solo' ? '#FFFFFF' : darkTheme.textMuted} />
                        <Text style={[styles.modeText, mode === 'solo' && styles.modeTextActive]}>Solo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.modeButton, mode === 'duo' && styles.modeButtonActive]}
                        onPress={() => setMode('duo')}
                    >
                        <Users size={16} color={mode === 'duo' ? '#FFFFFF' : darkTheme.textMuted} />
                        <Text style={[styles.modeText, mode === 'duo' && styles.modeTextActive]}>Duo</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Dhikr Navigation */}
            <View style={styles.dhikrContainer}>
                <TouchableOpacity onPress={handlePrevDhikr} style={styles.navButton}>
                    <ChevronLeft size={32} color={darkTheme.text} />
                </TouchableOpacity>
                <View style={styles.dhikrContent}>
                    <Text style={styles.arabicText}>{currentDhikr.arabic}</Text>
                    <Text style={styles.phoneticText}>{currentDhikr.phonetic}</Text>
                    <Text style={styles.translationText}>{currentDhikr.translation}</Text>
                </View>
                <TouchableOpacity onPress={handleNextDhikr} style={styles.navButton}>
                    <ChevronRight size={32} color={darkTheme.text} />
                </TouchableOpacity>
            </View>

            {/* Circular Progress */}
            <TouchableOpacity activeOpacity={1} onPress={handleTap} style={styles.progressContainer}>
                <Animated.View style={{ transform: [{ scale: scaleAnimation }] }}>
                    <View style={styles.circleWrapper}>
                        <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
                            <Circle
                                cx={CIRCLE_SIZE / 2}
                                origin={`${CIRCLE_SIZE / 2}, ${CIRCLE_SIZE / 2}`}
                            />
                        </Svg>
                        <View style={styles.counterContent}>
                            <Text style={styles.countText}>{count}</Text>
                            <Text style={styles.targetText}>/ {target}</Text>
                        </View>
                    </View>
                </Animated.View>
            </TouchableOpacity>

            {/* Reset */}
            <TouchableOpacity onPress={handleResetCycle} style={styles.resetCycleButton}>
                <RotateCcw size={16} color={darkTheme.textMuted} />
                <Text style={styles.resetCycleText}>Réinitialiser cycle</Text>
            </TouchableOpacity>

            {/* Stats */}
            {mode === 'solo' && (
                <View style={styles.statsContainer}>
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{todayCount}</Text>
                            <Text style={styles.statLabel}>AUJOURD'HUI</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{weekCount}</Text>
                            <Text style={styles.statLabel}>CETTE SEMAINE</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{totalCount}</Text>
                            <Text style={styles.statLabel}>TOTAL ABSOLU</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={resetLifetimeTasbih} style={styles.resetTotalButton}>
                        <Text style={styles.resetTotalText}>Réinitialiser le total absolu</Text>
                    </TouchableOpacity>
                </View>
            )}

            {mode === 'duo' && (
                <View style={[styles.statsContainer, { alignItems: 'center' }]}>
                    <Text style={styles.duoSyncText}>Synchronisé avec votre partenaire</Text>
                </View>
            )}
        </SafeAreaView>
    );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.lg,
        marginBottom: spacing.xl,
    },
    headerTitle: {
        fontSize: fs.xl,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    modeToggle: {
        flexDirection: 'row',
        backgroundColor: darkTheme.glass,
        borderRadius: 100,
        padding: 4,
    },
    modeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 100,
        gap: 6,
    },
    modeButtonActive: {
        backgroundColor: '#10B981',
    },
    modeText: {
        fontSize: fs.xs,
        fontWeight: fw.semibold,
        color: darkTheme.textMuted,
    },
    modeTextActive: {
        color: '#FFFFFF',
    },
    dhikrContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.lg,
        marginBottom: 40,
    },
    navButton: {
        padding: spacing.sm,
    },
    dhikrContent: {
        alignItems: 'center',
        flex: 1,
    },
    arabicText: {
        fontSize: 32,
        fontWeight: fw.bold,
        marginBottom: spacing.sm,
        color: '#34D399',
    },
    phoneticText: {
        fontSize: fs.base,
        marginBottom: 4,
        color: darkTheme.textMuted,
    },
    translationText: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    progressContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    circleWrapper: {
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    counterContent: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    countText: {
        fontSize: 80,
        fontWeight: fw.bold,
        lineHeight: 80,
        color: darkTheme.text,
    },
    targetText: {
        fontSize: 24,
        fontWeight: fw.medium,
        marginTop: spacing.sm,
        color: darkTheme.textMuted,
    },
    resetCycleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        marginBottom: 40,
        padding: spacing.md,
    },
    resetCycleText: {
        fontSize: fs.base,
        fontWeight: fw.medium,
        color: darkTheme.textMuted,
    },
    statsContainer: {
        paddingTop: spacing.xl,
        paddingBottom: spacing.xl,
        borderTopWidth: 1,
        borderTopColor: darkTheme.border,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: spacing.xl,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: fw.bold,
        marginBottom: 4,
        color: darkTheme.text,
    },
    statLabel: {
        fontSize: fs.xs,
        fontWeight: fw.semibold,
        letterSpacing: 0.5,
        color: darkTheme.textMuted,
    },
    resetTotalButton: {
        alignItems: 'center',
    },
    resetTotalText: {
        color: '#EF4444',
        fontSize: fs.sm,
        fontWeight: fw.medium,
    },
    duoSyncText: {
        color: darkTheme.textMuted,
        fontStyle: 'italic',
    },
});
