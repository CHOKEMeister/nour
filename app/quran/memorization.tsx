import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Target, BookOpen, Brain, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { MEMORIZATION_GOALS, MEMORIZATION_TIPS, getReviewInterval, type MemorizationGoal } from '../../lib/utils/memorization-planner';

const { width } = Dimensions.get('window');

type Tab = 'goals' | 'plan' | 'tips';

export default function MemorizationScreen() {
    const router = useRouter();
    const [tab, setTab] = useState<Tab>('goals');
    const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
    const [versesPerDay, setVersesPerDay] = useState(5);

    const goal = MEMORIZATION_GOALS.find(g => g.id === selectedGoal);

    const estimatedDays = goal ? Math.ceil((goal.totalPages * 15) / versesPerDay) : 0;
    const estimatedMonths = Math.ceil(estimatedDays / 30);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Plan de Mémorisation</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    {[
                        { key: 'goals' as Tab, label: 'Objectifs', icon: Target },
                        { key: 'plan' as Tab, label: 'Mon Plan', icon: TrendingUp },
                        { key: 'tips' as Tab, label: 'Conseils', icon: Lightbulb },
                    ].map(t => (
                        <TouchableOpacity
                            key={t.key}
                            style={[styles.tab, tab === t.key && styles.tabActive]}
                            onPress={() => setTab(t.key)}
                        >
                            <t.icon size={16} color={tab === t.key ? '#FFF' : darkTheme.textMuted} />
                            <Text style={[styles.tabText, tab === t.key && styles.tabTextActive]}>{t.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {tab === 'goals' && (
                        <>
                            <Text style={styles.introText}>
                                Choisissez votre objectif de mémorisation. Nour créera un plan personnalisé avec un système de révision espacée.
                            </Text>

                            {MEMORIZATION_GOALS.map(g => {
                                const isSelected = selectedGoal === g.id;
                                return (
                                    <TouchableOpacity
                                        key={g.id}
                                        style={[styles.goalCard, isSelected && styles.goalCardSelected]}
                                        onPress={() => setSelectedGoal(g.id)}
                                        activeOpacity={0.8}
                                    >
                                        <View style={styles.goalHeader}>
                                            <Text style={styles.goalEmoji}>{g.emoji}</Text>
                                            <View style={styles.goalInfo}>
                                                <Text style={[styles.goalLabel, isSelected && styles.goalLabelSelected]}>{g.label}</Text>
                                                <Text style={styles.goalPages}>{g.totalPages} pages</Text>
                                            </View>
                                            {isSelected && <CheckCircle2 size={24} color={darkTheme.primary} />}
                                        </View>
                                        <Text style={styles.goalDesc}>{g.description}</Text>
                                    </TouchableOpacity>
                                );
                            })}

                            {selectedGoal && (
                                <View style={styles.paceSection}>
                                    <Text style={styles.paceTitle}>Rythme quotidien</Text>
                                    <View style={styles.paceOptions}>
                                        {[3, 5, 7, 10].map(n => (
                                            <TouchableOpacity
                                                key={n}
                                                style={[styles.paceBtn, versesPerDay === n && styles.paceBtnActive]}
                                                onPress={() => setVersesPerDay(n)}
                                            >
                                                <Text style={[styles.paceBtnText, versesPerDay === n && styles.paceBtnTextActive]}>
                                                    {n} v/j
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>

                                    <View style={styles.estimateCard}>
                                        <Text style={styles.estimateLabel}>Durée estimée</Text>
                                        <Text style={styles.estimateValue}>
                                            {estimatedMonths <= 1 ? `${estimatedDays} jours` : `~${estimatedMonths} mois`}
                                        </Text>
                                        <Text style={styles.estimateHint}>
                                            à raison de {versesPerDay} versets par jour
                                        </Text>
                                    </View>

                                    <TouchableOpacity style={styles.startBtn} onPress={() => setTab('plan')}>
                                        <Text style={styles.startBtnText}>🚀 Commencer ce plan</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </>
                    )}

                    {tab === 'plan' && (
                        <>
                            {selectedGoal && goal ? (
                                <>
                                    {/* Today's Plan */}
                                    <View style={styles.todayCard}>
                                        <Text style={styles.todayBadge}>📅 AUJOURD'HUI</Text>
                                        <Text style={styles.todayTitle}>Plan du jour</Text>

                                        <View style={styles.planItem}>
                                            <View style={[styles.planDot, { backgroundColor: '#10B981' }]} />
                                            <View style={styles.planContent}>
                                                <Text style={styles.planLabel}>🆕 Nouveaux versets</Text>
                                                <Text style={styles.planDetail}>
                                                    Sourate {goal.surahs?.[0] || 1} — Versets 1 à {versesPerDay}
                                                </Text>
                                            </View>
                                        </View>

                                        <View style={styles.planItem}>
                                            <View style={[styles.planDot, { backgroundColor: '#8B5CF6' }]} />
                                            <View style={styles.planContent}>
                                                <Text style={styles.planLabel}>🔄 Révision (Boîte 1)</Text>
                                                <Text style={styles.planDetail}>
                                                    Versets d'hier — Révision quotidienne
                                                </Text>
                                            </View>
                                        </View>

                                        <View style={styles.planItem}>
                                            <View style={[styles.planDot, { backgroundColor: '#F59E0B' }]} />
                                            <View style={styles.planContent}>
                                                <Text style={styles.planLabel}>📖 Récitation en prière</Text>
                                                <Text style={styles.planDetail}>
                                                    Récitez vos nouveaux versets dans vos prières sunna
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* Leitner System */}
                                    <View style={styles.leitnerSection}>
                                        <Text style={styles.leitnerTitle}>📦 Système de révision Leitner</Text>
                                        <Text style={styles.leitnerDesc}>
                                            Chaque verset commence dans la Boîte 1. Si vous le récitez correctement, il monte.
                                            Si vous faites une erreur, il redescend à la Boîte 1.
                                        </Text>

                                        {[1, 2, 3, 4, 5].map(box => (
                                            <View key={box} style={styles.boxRow}>
                                                <View style={[styles.boxIcon, { backgroundColor: BOX_COLORS[box - 1] }]}>
                                                    <Text style={styles.boxNumber}>{box}</Text>
                                                </View>
                                                <View style={styles.boxInfo}>
                                                    <Text style={styles.boxLabel}>Boîte {box}</Text>
                                                    <Text style={styles.boxInterval}>
                                                        Révision tous les {getReviewInterval(box)} jour{getReviewInterval(box) > 1 ? 's' : ''}
                                                    </Text>
                                                </View>
                                                <Text style={styles.boxCount}>0</Text>
                                            </View>
                                        ))}
                                    </View>

                                    {/* Stats */}
                                    <View style={styles.statsGrid}>
                                        <View style={styles.statCard}>
                                            <Text style={styles.statValue}>0</Text>
                                            <Text style={styles.statLabel}>Versets mémorisés</Text>
                                        </View>
                                        <View style={styles.statCard}>
                                            <Text style={styles.statValue}>0</Text>
                                            <Text style={styles.statLabel}>Jours de série</Text>
                                        </View>
                                        <View style={styles.statCard}>
                                            <Text style={styles.statValue}>0%</Text>
                                            <Text style={styles.statLabel}>Progression</Text>
                                        </View>
                                    </View>
                                </>
                            ) : (
                                <View style={styles.emptyPlan}>
                                    <Text style={styles.emptyEmoji}>📚</Text>
                                    <Text style={styles.emptyText}>Choisissez d'abord un objectif dans l'onglet "Objectifs"</Text>
                                    <TouchableOpacity style={styles.goToGoalsBtn} onPress={() => setTab('goals')}>
                                        <Text style={styles.goToGoalsBtnText}>Voir les objectifs</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </>
                    )}

                    {tab === 'tips' && (
                        <>
                            <View style={styles.tipsHero}>
                                <Text style={styles.tipsHeroEmoji}>💡</Text>
                                <Text style={styles.tipsHeroTitle}>Conseils de mémorisation</Text>
                                <Text style={styles.tipsHeroDesc}>
                                    Des techniques éprouvées par les huffadh du monde entier
                                </Text>
                            </View>

                            {MEMORIZATION_TIPS.map((tip, index) => (
                                <View key={tip.id} style={styles.tipCard}>
                                    <View style={styles.tipHeader}>
                                        <Text style={styles.tipEmoji}>{tip.emoji}</Text>
                                        <Text style={styles.tipTitle}>{tip.title}</Text>
                                    </View>
                                    <Text style={styles.tipText}>{tip.tip}</Text>
                                </View>
                            ))}
                        </>
                    )}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const BOX_COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'];

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },

    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text },

    // Tabs
    tabsContainer: { flexDirection: 'row', marginHorizontal: spacing.xl, gap: spacing.sm, marginBottom: spacing.lg },
    tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: spacing.sm },
    tabActive: { backgroundColor: darkTheme.primary },
    tabText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    tabTextActive: { color: '#FFF' },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Goals
    introText: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: spacing.xl },
    goalCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 2, borderColor: 'transparent' },
    goalCardSelected: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    goalHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
    goalEmoji: { fontSize: 36 },
    goalInfo: { flex: 1 },
    goalLabel: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    goalLabelSelected: { color: darkTheme.primary },
    goalPages: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 2 },
    goalDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },

    // Pace
    paceSection: { marginTop: spacing.xl },
    paceTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md },
    paceOptions: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
    paceBtn: { flex: 1, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
    paceBtnActive: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    paceBtnText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted },
    paceBtnTextActive: { color: darkTheme.primary },

    estimateCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, alignItems: 'center', marginBottom: spacing.lg },
    estimateLabel: { fontSize: fs.sm, color: darkTheme.textMuted, marginBottom: 4 },
    estimateValue: { fontSize: 28, fontWeight: fw.extrabold, color: darkTheme.primary },
    estimateHint: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 4 },

    startBtn: { backgroundColor: darkTheme.primary, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center' },
    startBtnText: { color: '#FFF', fontSize: fs.base, fontWeight: fw.bold },

    // Plan
    todayCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.xl },
    todayBadge: { fontSize: 11, fontWeight: fw.extrabold, color: darkTheme.primary, letterSpacing: 1.5, marginBottom: spacing.sm },
    todayTitle: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.lg },
    planItem: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, marginBottom: spacing.md },
    planDot: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
    planContent: { flex: 1 },
    planLabel: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 2 },
    planDetail: { fontSize: fs.sm, color: darkTheme.textMuted },

    // Leitner
    leitnerSection: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.xl },
    leitnerTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    leitnerDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20, marginBottom: spacing.lg },
    boxRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
    boxIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    boxNumber: { fontSize: fs.sm, fontWeight: fw.extrabold, color: '#FFF' },
    boxInfo: { flex: 1 },
    boxLabel: { fontSize: fs.sm, fontWeight: fw.semibold, color: darkTheme.text },
    boxInterval: { fontSize: fs.xs, color: darkTheme.textMuted },
    boxCount: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.textMuted },

    // Stats
    statsGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
    statCard: { flex: 1, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, alignItems: 'center' },
    statValue: { fontSize: 24, fontWeight: fw.extrabold, color: darkTheme.primary, marginBottom: 4 },
    statLabel: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold, textAlign: 'center' },

    // Empty
    emptyPlan: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 64, marginBottom: spacing.lg },
    emptyText: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', marginBottom: spacing.lg },
    goToGoalsBtn: { backgroundColor: darkTheme.primary, borderRadius: radius.xl, paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
    goToGoalsBtnText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.sm },

    // Tips
    tipsHero: { alignItems: 'center', marginBottom: spacing.xl },
    tipsHeroEmoji: { fontSize: 56, marginBottom: spacing.md },
    tipsHeroTitle: { fontSize: 22, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    tipsHeroDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center' },
    tipCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md },
    tipHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
    tipEmoji: { fontSize: 24 },
    tipTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    tipText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },
});
