import React from 'react';
import { ScrollView, TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';
import { useData } from '../../context/DataContext';

export default function ProfileScreen() {
    const router = useRouter();
    const user = useAuthStore(state => state.user);
    const signOut = useAuthStore(state => state.signOut);
    const { currentUser, getStreak, theme } = useData();
    const streak = getStreak(currentUser.id);
    const isDark = theme === 'dark';

    const handleSignOut = async () => {
        await signOut();
        router.replace('/(auth)/login');
    };

    const stats = [
        { label: 'Jours Streak', value: streak.currentDays, icon: '🔥', color: '#F59E0B' },
        { label: 'Prières', value: '142', icon: '🕌', color: '#10B981' },
        { label: 'Duas', value: '56', icon: '🤲', color: '#3B82F6' },
        { label: 'Quran', value: '12%', icon: '📖', color: '#8B5CF6' },
    ];

    const badges = [
        { id: 1, icon: '🌅', name: 'Lève-tôt', unlocked: true },
        { id: 2, icon: '📚', name: 'Savant', unlocked: true },
        { id: 3, icon: '🕌', name: 'Fidèle', unlocked: true },
        { id: 4, icon: '🌙', name: 'Veilleur', unlocked: false },
    ];

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const borderStyle = { borderColor: isDark ? '#334155' : '#F1F5F9' };
    const headerStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', shadowColor: isDark ? '#000' : '#000' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Premium Header */}
                <View style={[styles.header, headerStyle]}>
                    <View style={styles.headerTop}>
                        <Text style={[styles.headerTitle, textStyle]}>Mon Profil</Text>
                        <TouchableOpacity onPress={() => router.push('/settings/' as any)} style={[styles.settingsButton, isDark && { backgroundColor: '#334155' }]}>
                            <Text style={[styles.settingsIcon, textStyle]}>⚙️</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.profileCard}>
                        <View style={styles.avatarContainer}>
                            <View style={[styles.avatar, { borderColor: isDark ? '#064E3B' : '#ECFDF5' }]}>
                                <Text style={styles.avatarText}>
                                    {(currentUser.fullName || 'U')[0].toUpperCase()}
                                </Text>
                            </View>
                            <View style={[styles.statusBadge, { borderColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
                                <Text style={styles.statusIcon}>✨</Text>
                            </View>
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={[styles.profileName, textStyle]}>{currentUser.fullName}</Text>
                            <Text style={[styles.profileEmail, subTextStyle]}>{currentUser.email}</Text>
                            <View style={[styles.levelBadge, isDark ? { backgroundColor: '#334155' } : { backgroundColor: '#F1F5F9' }]}>
                                <Text style={[styles.levelText, subTextStyle]}>Niveau 5 • Fidèle Serviteur</Text>
                            </View>
                            {currentUser.partnerId && (
                                <View style={[styles.levelBadge, { marginTop: 8, backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : '#ECFDF5' }]}>
                                    <Text style={[styles.levelText, { color: '#10B981' }]}>❤️ Lié avec Partenaire</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </View>

                {/* Stats Dashboard */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, textStyle]}>Statistiques</Text>
                    <View style={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <View key={index} style={[styles.statCard, cardBgStyle]}>
                                <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                                    <Text style={styles.statIcon}>{stat.icon}</Text>
                                </View>
                                <Text style={[styles.statValue, textStyle]}>{stat.value}</Text>
                                <Text style={[styles.statLabel, subTextStyle]}>{stat.label}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Gamification / Badges */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, textStyle]}>Badges & Succès</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>Voir tout</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesScroll}>
                        {badges.map((badge) => (
                            <View key={badge.id} style={[styles.badgeCard, !badge.unlocked && styles.badgeLocked]}>
                                <View style={[styles.badgeIconContainer, cardBgStyle, borderStyle]}>
                                    <Text style={styles.badgeIcon}>{badge.icon}</Text>
                                    {!badge.unlocked && <View style={[styles.lockOverlay, { borderColor: isDark ? '#1E293B' : '#FFFFFF', backgroundColor: isDark ? '#475569' : '#CBD5E1' }]}><Text>🔒</Text></View>}
                                </View>
                                <Text style={[styles.badgeName, subTextStyle]}>{badge.name}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, textStyle]}>Raccourcis</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={[styles.actionCard, cardBgStyle]}
                            onPress={() => router.push('/coach/' as any)}
                        >
                            <View style={[styles.actionIconBg, { backgroundColor: isDark ? '#312E81' : '#EEF2FF' }]}>
                                <Text style={styles.actionIcon}>🤖</Text>
                            </View>
                            <View style={styles.actionContent}>
                                <Text style={[styles.actionTitle, textStyle]}>Coach AI</Text>
                                <Text style={[styles.actionDesc, subTextStyle]}>Posez vos questions</Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, cardBgStyle]}
                            onPress={() => router.push('/chat/' as any)}
                        >
                            <View style={[styles.actionIconBg, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : '#ECFDF5' }]}>
                                <Text style={styles.actionIcon}>💬</Text>
                            </View>
                            <View style={styles.actionContent}>
                                <Text style={[styles.actionTitle, textStyle]}>Messagerie</Text>
                                <Text style={[styles.actionDesc, subTextStyle]}>Discutez avec vos proches</Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        padding: 24,
        paddingTop: 16,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 24,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
    },
    settingsButton: {
        padding: 8,
        borderRadius: 12,
    },
    settingsIcon: {
        fontSize: 20,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 20,
    },
    avatar: {
        width: 84,
        height: 84,
        borderRadius: 42,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
    },
    avatarText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    statusBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#F59E0B',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    statusIcon: {
        fontSize: 14,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    profileEmail: {
        fontSize: 14,
        marginBottom: 12,
    },
    levelBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    levelText: {
        fontSize: 12,
        fontWeight: '600',
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 28,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#10B981',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    statCard: {
        width: '48%',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    statIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statIcon: {
        fontSize: 24,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        fontWeight: '500',
    },
    badgesScroll: {
        marginHorizontal: -24,
        paddingHorizontal: 24,
    },
    badgeCard: {
        alignItems: 'center',
        marginRight: 20,
        width: 80,
    },
    badgeLocked: {
        opacity: 0.5,
    },
    badgeIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 1,
    },
    badgeIcon: {
        fontSize: 32,
    },
    lockOverlay: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    badgeName: {
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
    actionsGrid: {
        gap: 12,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    actionIconBg: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    actionIcon: {
        fontSize: 24,
    },
    actionContent: {
        flex: 1,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    actionDesc: {
        fontSize: 13,
    },
    chevron: {
        fontSize: 20,
        color: '#CBD5E1',
        fontWeight: 'bold',
    },
});
