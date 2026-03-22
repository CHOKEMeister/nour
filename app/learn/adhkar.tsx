import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Sun, Moon, CheckCircle2, RotateCcw, Gift } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { MORNING_ADHKAR, EVENING_ADHKAR, type Dhikr } from '../../constants/morning-evening-adhkar';

type Period = 'morning' | 'evening';

export default function AdhkarScreen() {
    const router = useRouter();
    const [period, setPeriod] = useState<Period>('morning');
    const [completedIds, setCompletedIds] = useState<number[]>([]);
    const [counters, setCounters] = useState<Record<number, number>>({});

    const adhkar = period === 'morning' ? MORNING_ADHKAR : EVENING_ADHKAR;
    const progress = completedIds.filter(id => adhkar.some(d => d.id === id)).length / adhkar.length;

    const incrementCounter = (dhikr: Dhikr) => {
        const current = counters[dhikr.id] || 0;
        const next = current + 1;

        if (next >= dhikr.repetitions) {
            setCompletedIds(prev => [...prev, dhikr.id]);
            setCounters(prev => ({ ...prev, [dhikr.id]: dhikr.repetitions }));
            Vibration.vibrate(50);
        } else {
            setCounters(prev => ({ ...prev, [dhikr.id]: next }));
        }
    };

    const resetAll = () => {
        setCompletedIds([]);
        setCounters({});
    };

    return (
        <LinearGradient
            colors={period === 'morning'
                ? ['#0F172A', '#1E3A5F', '#0F172A']
                : ['#0F172A', '#1A1040', '#0F172A']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Adhkar</Text>
                    <TouchableOpacity onPress={resetAll} style={styles.resetBtn}>
                        <RotateCcw size={18} color={darkTheme.textMuted} />
                    </TouchableOpacity>
                </View>

                {/* Period Toggle */}
                <View style={styles.periodToggle}>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === 'morning' && styles.periodBtnActive]}
                        onPress={() => setPeriod('morning')}
                    >
                        <Sun size={18} color={period === 'morning' ? '#FFF' : darkTheme.textMuted} />
                        <Text style={[styles.periodText, period === 'morning' && styles.periodTextActive]}>Matin</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === 'evening' && styles.periodBtnEvening]}
                        onPress={() => setPeriod('evening')}
                    >
                        <Moon size={18} color={period === 'evening' ? '#FFF' : darkTheme.textMuted} />
                        <Text style={[styles.periodText, period === 'evening' && styles.periodTextActive]}>Soir</Text>
                    </TouchableOpacity>
                </View>

                {/* Progress */}
                <View style={styles.progressBox}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>
                            {period === 'morning' ? '☀️ Adhkar du Matin' : '🌙 Adhkar du Soir'}
                        </Text>
                        <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, {
                            width: `${progress * 100}%`,
                            backgroundColor: period === 'morning' ? '#F59E0B' : '#8B5CF6'
                        }]} />
                    </View>
                    <Text style={styles.progressCount}>
                        {completedIds.filter(id => adhkar.some(d => d.id === id)).length}/{adhkar.length} complétés
                    </Text>
                </View>

                {/* Adhkar List */}
                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {adhkar.map(dhikr => {
                        const isDone = completedIds.includes(dhikr.id);
                        const count = counters[dhikr.id] || 0;
                        const accentColor = period === 'morning' ? '#F59E0B' : '#8B5CF6';

                        return (
                            <TouchableOpacity
                                key={dhikr.id}
                                style={[styles.dhikrCard, isDone && { borderColor: accentColor + '30' }]}
                                onPress={() => !isDone && incrementCounter(dhikr)}
                                activeOpacity={isDone ? 1 : 0.8}
                            >
                                {/* Status */}
                                <View style={styles.dhikrStatus}>
                                    {isDone ? (
                                        <CheckCircle2 size={22} color={accentColor} />
                                    ) : (
                                        <View style={styles.counterCircle}>
                                            <Text style={[styles.counterText, { color: accentColor }]}>
                                                {count}/{dhikr.repetitions}
                                            </Text>
                                        </View>
                                    )}
                                </View>

                                {/* Content */}
                                <View style={styles.dhikrContent}>
                                    <Text style={[styles.dhikrArabic, isDone && { opacity: 0.5 }]}>{dhikr.arabic}</Text>
                                    <Text style={styles.dhikrTranslit}>{dhikr.transliteration}</Text>
                                    <Text style={styles.dhikrTranslation}>{dhikr.translation}</Text>

                                    <View style={styles.dhikrMeta}>
                                        {dhikr.repetitions > 1 && (
                                            <View style={[styles.repBadge, { backgroundColor: accentColor + '15' }]}>
                                                <Text style={[styles.repText, { color: accentColor }]}>×{dhikr.repetitions}</Text>
                                            </View>
                                        )}
                                        {dhikr.source && (
                                            <Text style={styles.sourceText}>📜 {dhikr.source}</Text>
                                        )}
                                    </View>

                                    {dhikr.reward && (
                                        <View style={styles.rewardRow}>
                                            <Gift size={12} color="#10B981" />
                                            <Text style={styles.rewardText}>{dhikr.reward}</Text>
                                        </View>
                                    )}
                                </View>
                            </TouchableOpacity>
                        );
                    })}

                    {progress === 1 && (
                        <View style={styles.completionCard}>
                            <Text style={styles.completionEmoji}>🎉</Text>
                            <Text style={styles.completionTitle}>MashaAllah !</Text>
                            <Text style={styles.completionText}>
                                Vous avez terminé vos adhkar du {period === 'morning' ? 'matin' : 'soir'} !
                            </Text>
                        </View>
                    )}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },

    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text },
    resetBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },

    // Period toggle
    periodToggle: { flexDirection: 'row', marginHorizontal: spacing.xl, gap: spacing.md, marginBottom: spacing.lg },
    periodBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: 12 },
    periodBtnActive: { backgroundColor: '#92400E' },
    periodBtnEvening: { backgroundColor: '#4C1D95' },
    periodText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted },
    periodTextActive: { color: '#FFF' },

    // Progress
    progressBox: { marginHorizontal: spacing.xl, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    progressLabel: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    progressPercent: { fontSize: fs.lg, fontWeight: fw.extrabold, color: darkTheme.primary },
    progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden', marginBottom: spacing.sm },
    progressFill: { height: 6, borderRadius: 3 },
    progressCount: { fontSize: fs.xs, color: darkTheme.textMuted },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Dhikr Card
    dhikrCard: { flexDirection: 'row', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent', gap: spacing.md },
    dhikrStatus: { paddingTop: 4 },
    counterCircle: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
    counterText: { fontSize: 11, fontWeight: fw.extrabold },
    dhikrContent: { flex: 1 },
    dhikrArabic: { fontSize: 18, color: darkTheme.text, textAlign: 'right', lineHeight: 30, marginBottom: spacing.sm },
    dhikrTranslit: { fontSize: 11, color: darkTheme.textMuted, fontStyle: 'italic', marginBottom: 4 },
    dhikrTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20, marginBottom: spacing.sm },
    dhikrMeta: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    repBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    repText: { fontSize: 11, fontWeight: fw.bold },
    sourceText: { fontSize: 10, color: darkTheme.textMuted },
    rewardRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.sm, backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: radius.lg, paddingHorizontal: 8, paddingVertical: 4 },
    rewardText: { fontSize: 11, color: '#10B981', flex: 1, lineHeight: 16 },

    // Completion
    completionCard: { alignItems: 'center', backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: radius.xl, padding: spacing.xl, marginTop: spacing.lg, borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)' },
    completionEmoji: { fontSize: 56, marginBottom: spacing.md },
    completionTitle: { fontSize: fs.xl, fontWeight: fw.extrabold, color: '#10B981', marginBottom: spacing.sm },
    completionText: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center' },
});
