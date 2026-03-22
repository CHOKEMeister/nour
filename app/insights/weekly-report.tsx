import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, TrendingUp, TrendingDown, Minus, Award, Flame, BookOpen } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

const { width } = Dimensions.get('window');
const BAR_WIDTH = (width - spacing.xl * 2 - spacing.lg * 2 - 7 * 4) / 7;

interface DayStat {
    day: string;
    prayers: number; // 0-5
    quran: boolean;
    dhikr: boolean;
}

// Mock weekly data
const WEEKLY_DATA: DayStat[] = [
    { day: 'Lun', prayers: 5, quran: true, dhikr: true },
    { day: 'Mar', prayers: 4, quran: true, dhikr: false },
    { day: 'Mer', prayers: 5, quran: false, dhikr: true },
    { day: 'Jeu', prayers: 3, quran: true, dhikr: true },
    { day: 'Ven', prayers: 5, quran: true, dhikr: true },
    { day: 'Sam', prayers: 5, quran: true, dhikr: true },
    { day: 'Dim', prayers: 4, quran: false, dhikr: false },
];

export default function WeeklyReportScreen() {
    const router = useRouter();

    const totalPrayers = WEEKLY_DATA.reduce((s, d) => s + d.prayers, 0);
    const maxPrayers = 35;
    const prayerPercent = Math.round((totalPrayers / maxPrayers) * 100);
    const quranDays = WEEKLY_DATA.filter(d => d.quran).length;
    const dhikrDays = WEEKLY_DATA.filter(d => d.dhikr).length;
    const perfectDays = WEEKLY_DATA.filter(d => d.prayers === 5 && d.quran && d.dhikr).length;

    const prevPrayerPercent = 85; // mock previous week
    const trend = prayerPercent - prevPrayerPercent;

    const highlights = [
        { emoji: '🕌', label: 'Prières', value: `${totalPrayers}/${maxPrayers}`, percent: prayerPercent, color: '#10B981' },
        { emoji: '📖', label: 'Coran', value: `${quranDays}/7 jours`, percent: Math.round((quranDays / 7) * 100), color: '#8B5CF6' },
        { emoji: '📿', label: 'Dhikr', value: `${dhikrDays}/7 jours`, percent: Math.round((dhikrDays / 7) * 100), color: '#F59E0B' },
    ];

    const tips = [
        quranDays < 5 && '📖 Essayez de lire au moins 1 page de Coran par jour.',
        dhikrDays < 5 && '📿 Les adhkar du matin/soir prennent seulement 5 minutes.',
        perfectDays < 3 && '⭐ Visez 3 journées parfaites par semaine pour progresser.',
        prayerPercent < 90 && '🕌 Mettez des rappels pour les prières que vous manquez souvent.',
    ].filter(Boolean);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Rapport Hebdomadaire</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {/* Score Hero */}
                    <LinearGradient colors={['#065F46', '#047857'] as [string, string]} style={styles.scoreCard}>
                        <View style={styles.scoreRow}>
                            <View>
                                <Text style={styles.scoreLabel}>Score Spirituel</Text>
                                <Text style={styles.scoreValue}>{prayerPercent}%</Text>
                            </View>
                            <View style={styles.trendBadge}>
                                {trend > 0 ? <TrendingUp size={16} color="#10B981" /> :
                                    trend < 0 ? <TrendingDown size={16} color="#EF4444" /> :
                                        <Minus size={16} color="#F59E0B" />}
                                <Text style={[styles.trendText, { color: trend > 0 ? '#10B981' : trend < 0 ? '#EF4444' : '#F59E0B' }]}>
                                    {trend > 0 ? '+' : ''}{trend}% vs sem. précédente
                                </Text>
                            </View>
                        </View>

                        {/* Perfect Days */}
                        <View style={styles.perfectRow}>
                            <Award size={18} color="#FCD34D" />
                            <Text style={styles.perfectText}>{perfectDays} journée{perfectDays > 1 ? 's' : ''} parfaite{perfectDays > 1 ? 's' : ''}</Text>
                        </View>
                    </LinearGradient>

                    {/* Weekly Chart */}
                    <View style={styles.chartCard}>
                        <Text style={styles.sectionTitle}>📊 Prières de la semaine</Text>
                        <View style={styles.chartBars}>
                            {WEEKLY_DATA.map((day, i) => (
                                <View key={i} style={styles.barCol}>
                                    <View style={styles.barBg}>
                                        <View style={[styles.barFill, {
                                            height: `${(day.prayers / 5) * 100}%`,
                                            backgroundColor: day.prayers === 5 ? '#10B981' : day.prayers >= 3 ? '#F59E0B' : '#EF4444'
                                        }]} />
                                    </View>
                                    <Text style={styles.barValue}>{day.prayers}</Text>
                                    <Text style={styles.barDay}>{day.day}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Highlights */}
                    <Text style={styles.sectionTitle}>📈 Résumé</Text>
                    <View style={styles.highlightsRow}>
                        {highlights.map(h => (
                            <View key={h.label} style={styles.highlightCard}>
                                <Text style={styles.highlightEmoji}>{h.emoji}</Text>
                                <Text style={styles.highlightValue}>{h.value}</Text>
                                <View style={styles.miniBar}>
                                    <View style={[styles.miniBarFill, { width: `${h.percent}%`, backgroundColor: h.color }]} />
                                </View>
                                <Text style={styles.highlightLabel}>{h.label}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Daily Breakdown */}
                    <Text style={styles.sectionTitle}>📋 Détail par jour</Text>
                    {WEEKLY_DATA.map((day, i) => (
                        <View key={i} style={styles.dayRow}>
                            <Text style={styles.dayName}>{day.day}</Text>
                            <View style={styles.dayIcons}>
                                {[1, 2, 3, 4, 5].map(n => (
                                    <View key={n} style={[styles.prayerDot, { backgroundColor: n <= day.prayers ? '#10B981' : 'rgba(255,255,255,0.1)' }]} />
                                ))}
                            </View>
                            <Text style={[styles.dayCheck, { opacity: day.quran ? 1 : 0.3 }]}>📖</Text>
                            <Text style={[styles.dayCheck, { opacity: day.dhikr ? 1 : 0.3 }]}>📿</Text>
                            {day.prayers === 5 && day.quran && day.dhikr && (
                                <Text style={styles.dayStar}>⭐</Text>
                            )}
                        </View>
                    ))}

                    {/* Tips */}
                    {tips.length > 0 && (
                        <View style={styles.tipsCard}>
                            <Text style={styles.tipsTitle}>💡 Conseils pour la semaine prochaine</Text>
                            {tips.map((tip, i) => (
                                <Text key={i} style={styles.tipText}>{tip}</Text>
                            ))}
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

    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Score Hero
    scoreCard: { borderRadius: radius.xl + 4, padding: spacing.xl, marginBottom: spacing.xl },
    scoreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
    scoreLabel: { fontSize: fs.xs, color: '#6EE7B7', fontWeight: fw.bold, letterSpacing: 1 },
    scoreValue: { fontSize: 42, fontWeight: fw.extrabold, color: '#FFF' },
    trendBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
    trendText: { fontSize: 10, fontWeight: fw.bold },
    perfectRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
    perfectText: { fontSize: fs.sm, color: '#FCD34D', fontWeight: fw.semibold },

    sectionTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md, marginTop: spacing.sm },

    // Chart
    chartCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    chartBars: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, gap: 4 },
    barCol: { alignItems: 'center', flex: 1 },
    barBg: { width: '80%', height: 80, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 4, justifyContent: 'flex-end', overflow: 'hidden', marginBottom: 4 },
    barFill: { width: '100%', borderRadius: 4 },
    barValue: { fontSize: 10, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 2 },
    barDay: { fontSize: 10, color: darkTheme.textMuted },

    // Highlights
    highlightsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
    highlightCard: { flex: 1, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.md, alignItems: 'center' },
    highlightEmoji: { fontSize: 24, marginBottom: 4 },
    highlightValue: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 4 },
    miniBar: { width: '100%', height: 3, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden', marginBottom: 4 },
    miniBarFill: { height: 3, borderRadius: 2 },
    highlightLabel: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },

    // Day breakdown
    dayRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.lg, paddingVertical: 10, paddingHorizontal: spacing.md, marginBottom: 4, gap: spacing.md },
    dayName: { width: 32, fontSize: fs.xs, fontWeight: fw.bold, color: darkTheme.textMuted },
    dayIcons: { flexDirection: 'row', gap: 3, flex: 1 },
    prayerDot: { width: 10, height: 10, borderRadius: 5 },
    dayCheck: { fontSize: 14 },
    dayStar: { fontSize: 14 },

    // Tips
    tipsCard: { backgroundColor: 'rgba(245,158,11,0.06)', borderRadius: radius.xl, padding: spacing.lg, marginTop: spacing.lg, borderWidth: 1, borderColor: 'rgba(245,158,11,0.15)' },
    tipsTitle: { fontSize: fs.base, fontWeight: fw.bold, color: '#F59E0B', marginBottom: spacing.md },
    tipText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
});
