import React from 'react';
import { ScrollView, TouchableOpacity, View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';
import { useData } from '../../context/DataContext';
import { Settings, ChevronRight, Flame, BookOpen, MessageCircle, Sparkles, PenLine } from 'lucide-react-native';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';
import { useAnimatedMount, useStaggeredMount } from '../../lib/utils/animations';

export default function ProfileScreen() {
    const router = useRouter();
    const user = useAuthStore(state => state.user);
    const signOut = useAuthStore(state => state.signOut);
    const {
        currentUser,
        getStreak,
        quranCompletion,
        prayerLogs,
        duaUserData,
        journalEntries,
    } = useData();

    const streak = getStreak(currentUser.id);
    const headerAnim = useAnimatedMount(500, 0, 20);
    const staggeredItems = useStaggeredMount(4, 100);

    // ─── Stats dynamiques ─────────────────────────────────────
    const today = new Date().toISOString().split('T')[0];
    const userLog = prayerLogs[currentUser.id]?.find(l => l.date === today);
    const prayersToday = userLog ? Object.values(userLog.prayers).filter(Boolean).length : 0;

    // Total prières sur 30 jours
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentLogs = prayerLogs[currentUser.id]?.filter(l => new Date(l.date) >= thirtyDaysAgo) || [];
    const totalPrayers = recentLogs.reduce((acc, log) => acc + Object.values(log.prayers).filter(Boolean).length, 0);

    const quranPercent = Math.round(quranCompletion(currentUser.id));
    const favDuasCount = Object.values(duaUserData[currentUser.id] || {}).filter((d: any) => d?.isFavorite).length;

    const stats = [
        { label: 'Streak', value: streak.currentDays, icon: '🔥', color: '#F59E0B' },
        { label: 'Prières (30j)', value: totalPrayers, icon: '🕌', color: '#10B981' },
        { label: 'Duas favoris', value: favDuasCount, icon: '🤲', color: '#3B82F6' },
        { label: 'Quran', value: `${quranPercent}%`, icon: '📖', color: '#8B5CF6' },
    ];

    // ─── Badges dynamiques ────────────────────────────────────
    const badges = [
        { id: 1, icon: '🌅', name: 'Lève-tôt', unlocked: streak.currentDays >= 7 },
        { id: 2, icon: '📚', name: 'Lecteur', unlocked: quranPercent > 0 },
        { id: 3, icon: '🕌', name: 'Fidèle', unlocked: prayersToday === 5 },
        { id: 4, icon: '🔥', name: 'En Feu', unlocked: streak.currentDays >= 30 },
        { id: 5, icon: '✍️', name: 'Écrivain', unlocked: journalEntries.length >= 7 },
        { id: 6, icon: '💎', name: 'Diamant', unlocked: streak.currentDays >= 100 },
    ];

    const unlockedCount = badges.filter(b => b.unlocked).length;

    const handleSignOut = async () => {
        await signOut();
        router.replace('/(auth)/login');
    };

    const quickActions = [
        { id: 'coach', icon: Sparkles, label: 'Coach AI', desc: 'Posez vos questions', color: '#6366F1', route: '/coach/' },
        { id: 'journal', icon: PenLine, label: 'Journal', desc: 'Vos réflexions', color: '#EC4899', route: '/(tabs)/journal' },
        { id: 'messages', icon: MessageCircle, label: 'Messages', desc: 'Discussions', color: '#10B981', route: '/chat/' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header + Profile Card */}
                <Animated.View style={[styles.header, headerAnim.style]}>
                    <View style={styles.headerTop}>
                        <Text style={styles.headerTitle}>Mon Profil</Text>
                        <TouchableOpacity
                            onPress={() => router.push('/settings/' as any)}
                            style={styles.settingsButton}
                        >
                            <Settings size={22} color={darkTheme.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.profileCard}>
                        <View style={styles.avatarContainer}>
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>
                                    {(currentUser.fullName || 'U')[0].toUpperCase()}
                                </Text>
                            </View>
                            {streak.currentDays >= 7 && (
                                <View style={styles.statusBadge}>
                                    <Flame size={14} color="#FFFFFF" />
                                </View>
                            )}
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>{currentUser.fullName}</Text>
                            <Text style={styles.profileEmail}>{currentUser.email}</Text>
                            <View style={styles.levelBadge}>
                                <Text style={styles.levelText}>
                                    {unlockedCount}/{badges.length} badges • Streak {streak.currentDays}j
                                </Text>
                            </View>
                            {currentUser.partnerId && (
                                <View style={styles.partnerBadge}>
                                    <Text style={styles.partnerBadgeText}>❤️ Lié avec Partenaire</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </Animated.View>

                {/* Stats */}
                <Animated.View style={[styles.section, staggeredItems[0]?.style]}>
                    <Text style={styles.sectionTitle}>📊 Statistiques</Text>
                    <View style={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <View key={index} style={styles.statCard}>
                                <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                                    <Text style={styles.statIcon}>{stat.icon}</Text>
                                </View>
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statLabel}>{stat.label}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* Badges */}
                <Animated.View style={[styles.section, staggeredItems[1]?.style]}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>🏅 Badges & Succès</Text>
                        <Text style={styles.badgeCount}>{unlockedCount}/{badges.length}</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesScroll}>
                        {badges.map((badge) => (
                            <View key={badge.id} style={[styles.badgeCard, !badge.unlocked && styles.badgeLocked]}>
                                <View style={styles.badgeIconContainer}>
                                    <Text style={styles.badgeIcon}>{badge.icon}</Text>
                                    {!badge.unlocked && (
                                        <View style={styles.lockOverlay}>
                                            <Text style={{ fontSize: 10 }}>🔒</Text>
                                        </View>
                                    )}
                                </View>
                                <Text style={styles.badgeName}>{badge.name}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </Animated.View>

                {/* Quick Actions */}
                <Animated.View style={[styles.section, staggeredItems[2]?.style]}>
                    <Text style={styles.sectionTitle}>⚡ Raccourcis</Text>
                    <View style={styles.actionsGrid}>
                        {quickActions.map((action) => (
                            <TouchableOpacity
                                key={action.id}
                                style={styles.actionCard}
                                onPress={() => router.push(action.route as any)}
                                activeOpacity={0.8}
                            >
                                <View style={[styles.actionIconBg, { backgroundColor: `${action.color}15` }]}>
                                    <action.icon size={22} color={action.color} />
                                </View>
                                <View style={styles.actionContent}>
                                    <Text style={styles.actionTitle}>{action.label}</Text>
                                    <Text style={styles.actionDesc}>{action.desc}</Text>
                                </View>
                                <ChevronRight size={18} color={darkTheme.textDim} />
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                {/* Best Streak */}
                <Animated.View style={[styles.section, staggeredItems[3]?.style]}>
                    <View style={styles.bestStreakCard}>
                        <Text style={styles.bestStreakEmoji}>🏆</Text>
                        <View>
                            <Text style={styles.bestStreakLabel}>Meilleur Streak</Text>
                            <Text style={styles.bestStreakValue}>{streak.bestDays} jours</Text>
                        </View>
                    </View>
                </Animated.View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
    },
    scrollContent: {
        paddingBottom: 40,
    },

    // Header
    header: {
        padding: spacing.xl,
        paddingTop: spacing.lg,
        backgroundColor: darkTheme.surface,
        borderBottomLeftRadius: radius['3xl'],
        borderBottomRightRadius: radius['3xl'],
        marginBottom: spacing.xl,
        ...shadows.md,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    headerTitle: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.extrabold,
        color: darkTheme.text,
    },
    settingsButton: {
        width: 42,
        height: 42,
        borderRadius: radius.lg,
        backgroundColor: darkTheme.glass,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Profile Card
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: spacing.xl,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: darkTheme.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: darkTheme.primaryBorder,
    },
    avatarText: {
        fontSize: fontSize['4xl'],
        fontWeight: fontWeight.bold,
        color: '#FFFFFF',
    },
    statusBadge: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        backgroundColor: '#F59E0B',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: darkTheme.surface,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: fontSize.xl,
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: 2,
    },
    profileEmail: {
        fontSize: fontSize.sm,
        color: darkTheme.textMuted,
        marginBottom: spacing.sm,
    },
    levelBadge: {
        backgroundColor: darkTheme.glass,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        alignSelf: 'flex-start',
    },
    levelText: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textSecondary,
    },
    partnerBadge: {
        backgroundColor: darkTheme.primaryBg,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        alignSelf: 'flex-start',
        marginTop: spacing.xs,
    },
    partnerBadgeText: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        color: darkTheme.primary,
    },

    // Section
    section: {
        paddingHorizontal: spacing.xl,
        marginBottom: spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    sectionTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: spacing.lg,
    },
    badgeCount: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        color: darkTheme.primary,
    },

    // Stats
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    statCard: {
        width: '47%',
        padding: spacing.lg,
        borderRadius: radius.xl,
        alignItems: 'center',
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    statIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    statIcon: {
        fontSize: 24,
    },
    statValue: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.extrabold,
        color: darkTheme.text,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.medium,
        color: darkTheme.textMuted,
    },

    // Badges
    badgesScroll: {
        marginHorizontal: -spacing.xl,
        paddingHorizontal: spacing.xl,
    },
    badgeCard: {
        alignItems: 'center',
        marginRight: spacing.lg,
        width: 80,
    },
    badgeLocked: {
        opacity: 0.4,
    },
    badgeIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.sm,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    badgeIcon: {
        fontSize: 30,
    },
    lockOverlay: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 22,
        height: 22,
        borderRadius: 11,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: darkTheme.glass,
        borderWidth: 2,
        borderColor: darkTheme.surface,
    },
    badgeName: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textMuted,
        textAlign: 'center',
    },

    // Actions
    actionsGrid: {
        gap: spacing.md,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: radius.xl,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    actionIconBg: {
        width: 46,
        height: 46,
        borderRadius: radius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.lg,
    },
    actionContent: {
        flex: 1,
    },
    actionTitle: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: 2,
    },
    actionDesc: {
        fontSize: fontSize.xs,
        color: darkTheme.textMuted,
    },

    // Best Streak
    bestStreakCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        padding: spacing.xl,
        borderRadius: radius.xl,
        gap: spacing.lg,
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.15)',
    },
    bestStreakEmoji: {
        fontSize: 36,
    },
    bestStreakLabel: {
        fontSize: fontSize.sm,
        color: darkTheme.textMuted,
        marginBottom: 2,
    },
    bestStreakValue: {
        fontSize: fontSize.xl,
        fontWeight: fontWeight.extrabold,
        color: '#F59E0B',
    },
});
