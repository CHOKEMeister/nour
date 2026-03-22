import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Lock, Trophy, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

const { width } = Dimensions.get('window');

interface Badge {
    id: string;
    title: string;
    description: string;
    emoji: string;
    category: string;
    requirement: string;
    unlocked: boolean;
    progress?: number; // 0-1
    rarity: 'bronze' | 'argent' | 'or' | 'diamant';
}

const BADGES: Badge[] = [
    // ─── Prière ────────────────────────
    { id: 'first-prayer', title: 'Premier Pas', description: 'Enregistrer votre première prière', emoji: '🕌', category: 'Prière', requirement: '1 prière', unlocked: true, progress: 1, rarity: 'bronze' },
    { id: 'prayer-7', title: 'Gardien de la Prière', description: '7 jours consécutifs de 5 prières', emoji: '🛡️', category: 'Prière', requirement: '7 jours de suite', unlocked: true, progress: 1, rarity: 'argent' },
    { id: 'prayer-30', title: 'Pilier de la Foi', description: '30 jours de prière complète', emoji: '🏛️', category: 'Prière', requirement: '30 jours', unlocked: false, progress: 0.6, rarity: 'or' },
    { id: 'fajr-warrior', title: 'Guerrier du Fajr', description: 'Prier Fajr 14 jours d\'affilée', emoji: '🌅', category: 'Prière', requirement: '14 Fajr de suite', unlocked: false, progress: 0.35, rarity: 'or' },
    { id: 'prayer-365', title: 'Étoile de la Prière', description: '365 jours de prière sans interruption', emoji: '⭐', category: 'Prière', requirement: '1 an', unlocked: false, progress: 0.05, rarity: 'diamant' },

    // ─── Coran ────────────────────────
    { id: 'first-surah', title: 'Lecteur du Coran', description: 'Lire votre première sourate', emoji: '📖', category: 'Coran', requirement: '1 sourate', unlocked: true, progress: 1, rarity: 'bronze' },
    { id: 'quran-7', title: 'Ami du Coran', description: 'Lire du Coran 7 jours de suite', emoji: '📚', category: 'Coran', requirement: '7 jours', unlocked: false, progress: 0.7, rarity: 'argent' },
    { id: 'memorize-5', title: 'Hafidh en Herbe', description: 'Mémoriser 5 sourates courtes', emoji: '🧠', category: 'Coran', requirement: '5 sourates', unlocked: false, progress: 0.4, rarity: 'argent' },
    { id: 'tafsir-master', title: 'Érudit du Tafsir', description: 'Étudier le tafsir de 5 sourates', emoji: '🎓', category: 'Coran', requirement: '5 sourates complètes', unlocked: false, progress: 0.2, rarity: 'or' },

    // ─── Dhikr ────────────────────────
    { id: 'dhikr-100', title: 'Cœur Serein', description: 'Faire 100 dhikr en une session', emoji: '📿', category: 'Dhikr', requirement: '100 dhikr', unlocked: true, progress: 1, rarity: 'bronze' },
    { id: 'dhikr-1000', title: 'Langue Humide', description: 'Accumuler 1000 dhikr', emoji: '💧', category: 'Dhikr', requirement: '1000 total', unlocked: false, progress: 0.5, rarity: 'argent' },
    { id: 'adhkar-complete', title: 'Forteresse du Musulman', description: 'Terminer adhkar matin ET soir le même jour', emoji: '🏰', category: 'Dhikr', requirement: 'Matin + Soir', unlocked: false, progress: 0, rarity: 'argent' },

    // ─── Connaissance ────────────────────────
    { id: 'names-10', title: 'Connaisseur', description: 'Apprendre 10 noms d\'Allah', emoji: '✨', category: 'Savoir', requirement: '10 noms favoris', unlocked: false, progress: 0.3, rarity: 'argent' },
    { id: 'names-99', title: 'Al-Asma Al-Husna', description: 'Étudier les 99 noms d\'Allah', emoji: '🌟', category: 'Savoir', requirement: '99 noms', unlocked: false, progress: 0.1, rarity: 'diamant' },
    { id: 'vocab-20', title: 'Étudiant en Arabe', description: 'Apprendre les 20 termes du vocabulaire', emoji: '📝', category: 'Savoir', requirement: '20 mots', unlocked: false, progress: 0.25, rarity: 'or' },
    { id: 'quiz-perfect', title: 'Quiz Parfait', description: 'Score parfait dans un quiz', emoji: '💯', category: 'Savoir', requirement: '100% dans 1 quiz', unlocked: false, progress: 0, rarity: 'or' },

    // ─── Communauté ────────────────────────
    { id: 'challenge-1', title: 'Challenger', description: 'Rejoindre votre premier défi', emoji: '🎯', category: 'Communauté', requirement: '1 défi', unlocked: false, progress: 0, rarity: 'bronze' },
    { id: 'challenge-3', title: 'Persévérant', description: 'Terminer 3 défis communautaires', emoji: '🏆', category: 'Communauté', requirement: '3 défis', unlocked: false, progress: 0, rarity: 'or' },

    // ─── Spéciaux ────────────────────────
    { id: 'streak-40', title: 'Les 40 Jours', description: 'Streak de 40 jours — une tradition prophétique', emoji: '🔥', category: 'Spécial', requirement: '40 jours', unlocked: false, progress: 0.15, rarity: 'diamant' },
    { id: 'ramadan', title: 'Ramadan Complet', description: 'Compléter toutes les prières du Ramadan', emoji: '🌙', category: 'Spécial', requirement: '30 jours Ramadan', unlocked: false, progress: 0, rarity: 'diamant' },
];

const RARITY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
    bronze: { bg: '#92400E20', text: '#D97706', border: '#92400E40' },
    argent: { bg: '#47556920', text: '#94A3B8', border: '#47556940' },
    or: { bg: '#92400E15', text: '#FCD34D', border: '#92400E30' },
    diamant: { bg: '#8B5CF620', text: '#C4B5FD', border: '#8B5CF640' },
};

const CATEGORIES = ['Tous', 'Prière', 'Coran', 'Dhikr', 'Savoir', 'Communauté', 'Spécial'];

export default function BadgesScreen() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('Tous');

    const filteredBadges = BADGES.filter(b =>
        selectedCategory === 'Tous' || b.category === selectedCategory
    );

    const unlockedCount = BADGES.filter(b => b.unlocked).length;

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Badges & Succès</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Stats Hero */}
                <View style={styles.heroCard}>
                    <Trophy size={36} color="#FCD34D" />
                    <View style={styles.heroContent}>
                        <Text style={styles.heroValue}>{unlockedCount}/{BADGES.length}</Text>
                        <Text style={styles.heroLabel}>badges débloqués</Text>
                    </View>
                    <View style={styles.heroProgress}>
                        <View style={[styles.heroProgressFill, { width: `${(unlockedCount / BADGES.length) * 100}%` }]} />
                    </View>
                </View>

                {/* Categories */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    <View style={styles.badgeGrid}>
                        {filteredBadges.map(badge => {
                            const rarity = RARITY_COLORS[badge.rarity];
                            return (
                                <View
                                    key={badge.id}
                                    style={[
                                        styles.badgeCard,
                                        { borderColor: badge.unlocked ? rarity.border : 'transparent' }
                                    ]}
                                >
                                    {/* Emoji / Lock */}
                                    <View style={[styles.badgeEmojiBox, { backgroundColor: badge.unlocked ? rarity.bg : darkTheme.glass }]}>
                                        {badge.unlocked ? (
                                            <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                                        ) : (
                                            <Lock size={24} color={darkTheme.textMuted} />
                                        )}
                                    </View>

                                    <Text style={[styles.badgeTitle, !badge.unlocked && { opacity: 0.5 }]}>{badge.title}</Text>
                                    <Text style={styles.badgeDesc} numberOfLines={2}>{badge.description}</Text>

                                    {/* Rarity */}
                                    <View style={[styles.rarityBadge, { backgroundColor: rarity.bg }]}>
                                        <Text style={[styles.rarityText, { color: rarity.text }]}>
                                            {badge.rarity === 'diamant' ? '💎' : badge.rarity === 'or' ? '🥇' : badge.rarity === 'argent' ? '🥈' : '🥉'} {badge.rarity}
                                        </Text>
                                    </View>

                                    {/* Progress Bar */}
                                    {!badge.unlocked && badge.progress !== undefined && (
                                        <View style={styles.progressBox}>
                                            <View style={styles.progressBar}>
                                                <View style={[styles.progressFill, { width: `${badge.progress * 100}%`, backgroundColor: rarity.text }]} />
                                            </View>
                                            <Text style={styles.progressText}>{Math.round(badge.progress * 100)}%</Text>
                                        </View>
                                    )}
                                </View>
                            );
                        })}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const cardWidth = (width - spacing.xl * 2 - spacing.md) / 2;

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },

    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text },

    // Hero
    heroCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, marginHorizontal: spacing.xl, padding: spacing.lg, marginBottom: spacing.lg, gap: spacing.md },
    heroContent: { flex: 1 },
    heroValue: { fontSize: 24, fontWeight: fw.extrabold, color: '#FCD34D' },
    heroLabel: { fontSize: fs.xs, color: darkTheme.textMuted },
    heroProgress: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: 'rgba(255,255,255,0.05)', borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl, overflow: 'hidden' },
    heroProgressFill: { height: 3, backgroundColor: '#FCD34D', borderRadius: 2 },

    // Categories
    catScroll: { maxHeight: 42, marginBottom: spacing.md },
    catContent: { paddingHorizontal: spacing.xl, gap: spacing.sm },
    catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, backgroundColor: darkTheme.glass },
    catChipActive: { backgroundColor: darkTheme.primary },
    catText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    catTextActive: { color: '#FFF' },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Badge Grid
    badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    badgeCard: { width: cardWidth, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, alignItems: 'center', borderWidth: 1 },
    badgeEmojiBox: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
    badgeEmoji: { fontSize: 28 },
    badgeTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, textAlign: 'center', marginBottom: 4 },
    badgeDesc: { fontSize: 10, color: darkTheme.textMuted, textAlign: 'center', lineHeight: 14, minHeight: 28, marginBottom: spacing.sm },
    rarityBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginBottom: spacing.sm },
    rarityText: { fontSize: 10, fontWeight: fw.bold },
    progressBox: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 4 },
    progressBar: { flex: 1, height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' },
    progressFill: { height: 4, borderRadius: 2 },
    progressText: { fontSize: 9, color: darkTheme.textMuted, fontWeight: fw.bold, minWidth: 28, textAlign: 'right' },
});
