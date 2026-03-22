import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Trophy, Users, Flame, CheckCircle2, Clock, TrendingUp } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

const { width } = Dimensions.get('window');

interface Challenge {
    id: string;
    title: string;
    description: string;
    emoji: string;
    duration: string;
    tasks: string[];
    reward: string;
    difficulty: 'facile' | 'moyen' | 'difficile';
    category: string;
    participants?: number;
}

const CHALLENGES: Challenge[] = [
    {
        id: '7-days-prayer',
        title: '7 jours de prière complète',
        description: 'Accomplissez les 5 prières obligatoires chaque jour pendant 7 jours consécutifs.',
        emoji: '🕌',
        duration: '7 jours',
        tasks: ['Fajr à l\'heure', 'Dhuhr à l\'heure', 'Asr à l\'heure', 'Maghrib à l\'heure', 'Isha à l\'heure'],
        reward: 'Badge "Gardien de la Prière" 🏅',
        difficulty: 'moyen',
        category: 'Prière',
        participants: 234,
    },
    {
        id: 'quran-30',
        title: '30 jours de Coran',
        description: 'Lisez au moins 1 page du Coran chaque jour pendant un mois entier.',
        emoji: '📖',
        duration: '30 jours',
        tasks: ['Lire 1 page/jour minimum', 'Écouter la récitation', 'Méditer sur le sens'],
        reward: 'Badge "Ami du Coran" 📚',
        difficulty: 'moyen',
        category: 'Coran',
        participants: 567,
    },
    {
        id: 'dhikr-1000',
        title: '1000 dhikr en 7 jours',
        description: 'Accumulez 1000 dhikr en une semaine avec le compteur Tasbih.',
        emoji: '📿',
        duration: '7 jours',
        tasks: ['~143 dhikr/jour', 'SubhanAllah 33x', 'Alhamdulillah 33x', 'Allahu Akbar 34x'],
        reward: 'Badge "Cœur Serein" ✨',
        difficulty: 'facile',
        category: 'Dhikr',
        participants: 891,
    },
    {
        id: 'fasting-3',
        title: '3 jours blancs',
        description: 'Jeûnez les 3 jours blancs (13, 14, 15 du mois lunaire).',
        emoji: '🌙',
        duration: '3 jours',
        tasks: ['Jeûner le 13 du mois', 'Jeûner le 14 du mois', 'Jeûner le 15 du mois'],
        reward: 'Badge "Sunna vivante" 🌟',
        difficulty: 'moyen',
        category: 'Jeûne',
        participants: 156,
    },
    {
        id: 'charity-7',
        title: '7 jours de bonté',
        description: 'Faites un acte de charité (sadaqa) chaque jour pendant une semaine.',
        emoji: '💚',
        duration: '7 jours',
        tasks: ['Sourire à quelqu\'un', 'Aider un voisin', 'Donner en charité', 'Nourrir quelqu\'un', 'Rendre visite à un malade', 'Inviter une dua', 'Enseigner quelque chose'],
        reward: 'Badge "Main Ouverte" 🤲',
        difficulty: 'facile',
        category: 'Charité',
        participants: 345,
    },
    {
        id: 'memorize-10',
        title: 'Mémoriser 10 versets',
        description: 'Apprenez 10 nouveaux versets du Coran par cœur en 2 semaines.',
        emoji: '🧠',
        duration: '14 jours',
        tasks: ['Choisir la sourate', 'Écouter 20x', 'Réciter de mémoire', 'Réviser quotidiennement'],
        reward: 'Badge "Hafidh en herbe" 🏆',
        difficulty: 'difficile',
        category: 'Mémorisation',
        participants: 123,
    },
    {
        id: 'tahajjud-5',
        title: '5 nuits de Tahajjud',
        description: 'Réveillez-vous pour le Tahajjud 5 nuits cette semaine.',
        emoji: '🌌',
        duration: '7 jours',
        tasks: ['Se lever avant Fajr', 'Prier 2+ rakat', 'Faire dua dans le sujud'],
        reward: 'Badge "Veilleur de la Nuit" 🌟',
        difficulty: 'difficile',
        category: 'Prière',
        participants: 89,
    },
];

const DIFFICULTY_COLORS: Record<string, string> = {
    facile: '#10B981',
    moyen: '#F59E0B',
    difficile: '#EF4444',
};

type Tab = 'available' | 'active' | 'completed';

export default function ChallengesScreen() {
    const router = useRouter();
    const [tab, setTab] = useState<Tab>('available');
    const [activeChallenges, setActiveChallenges] = useState<string[]>([]);
    const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const joinChallenge = (id: string) => {
        setActiveChallenges(prev => [...prev, id]);
    };

    const displayChallenges = CHALLENGES.filter(c => {
        if (tab === 'active') return activeChallenges.includes(c.id);
        if (tab === 'completed') return completedChallenges.includes(c.id);
        return !activeChallenges.includes(c.id) && !completedChallenges.includes(c.id);
    });

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Défis Spirituels</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Hero */}
                <View style={styles.heroCard}>
                    <Trophy size={32} color="#F59E0B" />
                    <View style={styles.heroStats}>
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatValue}>{activeChallenges.length}</Text>
                            <Text style={styles.heroStatLabel}>En cours</Text>
                        </View>
                        <View style={styles.heroDivider} />
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatValue}>{completedChallenges.length}</Text>
                            <Text style={styles.heroStatLabel}>Terminés</Text>
                        </View>
                        <View style={styles.heroDivider} />
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatValue}>{CHALLENGES.length}</Text>
                            <Text style={styles.heroStatLabel}>Disponibles</Text>
                        </View>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    {[
                        { key: 'available' as Tab, label: 'Disponibles', icon: TrendingUp },
                        { key: 'active' as Tab, label: 'En cours', icon: Flame },
                        { key: 'completed' as Tab, label: 'Terminés', icon: Trophy },
                    ].map(t => (
                        <TouchableOpacity
                            key={t.key}
                            style={[styles.tab, tab === t.key && styles.tabActive]}
                            onPress={() => setTab(t.key)}
                        >
                            <t.icon size={14} color={tab === t.key ? '#FFF' : darkTheme.textMuted} />
                            <Text style={[styles.tabText, tab === t.key && styles.tabTextActive]}>{t.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {displayChallenges.length === 0 && (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyEmoji}>{tab === 'active' ? '🏃' : tab === 'completed' ? '🏆' : '🎯'}</Text>
                            <Text style={styles.emptyText}>
                                {tab === 'active' ? 'Aucun défi en cours. Rejoignez un défi !' :
                                    tab === 'completed' ? 'Aucun défi terminé pour l\'instant.' : 'Tous les défis sont en cours !'}
                            </Text>
                        </View>
                    )}

                    {displayChallenges.map(challenge => {
                        const isExpanded = expandedId === challenge.id;
                        const isActive = activeChallenges.includes(challenge.id);
                        const diffColor = DIFFICULTY_COLORS[challenge.difficulty];

                        return (
                            <TouchableOpacity
                                key={challenge.id}
                                style={[styles.challengeCard, isExpanded && styles.challengeCardExpanded]}
                                onPress={() => setExpandedId(isExpanded ? null : challenge.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.challengeHeader}>
                                    <Text style={styles.challengeEmoji}>{challenge.emoji}</Text>
                                    <View style={styles.challengeInfo}>
                                        <Text style={styles.challengeTitle}>{challenge.title}</Text>
                                        <View style={styles.challengeMeta}>
                                            <View style={[styles.diffBadge, { backgroundColor: diffColor + '20' }]}>
                                                <Text style={[styles.diffText, { color: diffColor }]}>{challenge.difficulty}</Text>
                                            </View>
                                            <Text style={styles.durationText}>⏱ {challenge.duration}</Text>
                                        </View>
                                    </View>
                                </View>

                                <Text style={styles.challengeDesc}>{challenge.description}</Text>

                                {challenge.participants && (
                                    <View style={styles.participantsRow}>
                                        <Users size={14} color={darkTheme.textMuted} />
                                        <Text style={styles.participantsText}>{challenge.participants} participants</Text>
                                    </View>
                                )}

                                {isExpanded && (
                                    <View style={styles.expandedContent}>
                                        <Text style={styles.tasksTitle}>📋 Objectifs :</Text>
                                        {challenge.tasks.map((task, i) => (
                                            <View key={i} style={styles.taskRow}>
                                                <View style={styles.taskDot} />
                                                <Text style={styles.taskText}>{task}</Text>
                                            </View>
                                        ))}

                                        <View style={styles.rewardBox}>
                                            <Text style={styles.rewardLabel}>🎁 Récompense</Text>
                                            <Text style={styles.rewardText}>{challenge.reward}</Text>
                                        </View>

                                        {!isActive && (
                                            <TouchableOpacity style={styles.joinBtn} onPress={() => joinChallenge(challenge.id)}>
                                                <Text style={styles.joinBtnText}>🚀 Rejoindre ce défi</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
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

    // Hero
    heroCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, marginHorizontal: spacing.xl, padding: spacing.lg, marginBottom: spacing.lg, gap: spacing.lg },
    heroStats: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
    heroStat: { alignItems: 'center' },
    heroStatValue: { fontSize: 22, fontWeight: fw.extrabold, color: darkTheme.primary },
    heroStatLabel: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },
    heroDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.1)' },

    // Tabs
    tabsContainer: { flexDirection: 'row', marginHorizontal: spacing.xl, gap: spacing.sm, marginBottom: spacing.lg },
    tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: spacing.sm },
    tabActive: { backgroundColor: darkTheme.primary },
    tabText: { fontSize: 11, fontWeight: fw.semibold, color: darkTheme.textMuted },
    tabTextActive: { color: '#FFF' },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Empty
    emptyState: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 56, marginBottom: spacing.md },
    emptyText: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center' },

    // Challenge Card
    challengeCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent' },
    challengeCardExpanded: { borderColor: 'rgba(16,185,129,0.3)' },
    challengeHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
    challengeEmoji: { fontSize: 32 },
    challengeInfo: { flex: 1 },
    challengeTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    challengeMeta: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: 4 },
    diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    diffText: { fontSize: 10, fontWeight: fw.bold },
    durationText: { fontSize: 11, color: darkTheme.textMuted },
    challengeDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },
    participantsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
    participantsText: { fontSize: fs.xs, color: darkTheme.textMuted },

    // Expanded
    expandedContent: { marginTop: spacing.md, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingTop: spacing.md },
    tasksTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    taskRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 6 },
    taskDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: darkTheme.primary },
    taskText: { fontSize: fs.sm, color: darkTheme.textSecondary },
    rewardBox: { backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.md },
    rewardLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: '#F59E0B', marginBottom: 4 },
    rewardText: { fontSize: fs.sm, color: darkTheme.textSecondary },
    joinBtn: { backgroundColor: darkTheme.primary, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.md },
    joinBtnText: { color: '#FFF', fontSize: fs.base, fontWeight: fw.bold },
});
