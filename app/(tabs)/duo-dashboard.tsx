import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
    ChevronLeft,
    Users,
    Heart,
    MessageCircle,
    Target,
    Trophy,
    Sparkles,
    Clock,
    BookOpen,
    Moon,
    ChevronRight,
    Bell,
    Send,
} from 'lucide-react-native';
import { useData } from '../../context/DataContext';

const { width } = Dimensions.get('window');

interface DuoChallenge {
    id: string;
    title: string;
    description: string;
    icon: string;
    progress: number;
    target: number;
    xpReward: number;
    type: 'daily' | 'weekly';
    expiresIn: string;
}

export default function DuoDashboardScreen() {
    const router = useRouter();
    const { currentUser, partner, theme } = useData();
    const isDark = theme === 'dark';

    // Stats partagés (mock data - à connecter à Supabase)
    const [duoStats, setDuoStats] = useState({
        daysConnected: 45,
        prayersTogether: 127,
        quranPagesShared: 23,
        dhikrTogether: 3450,
        messagesExchanged: 234,
        challengesCompleted: 12,
    });

    // Défis Duo
    const [challenges, setChallenges] = useState<DuoChallenge[]>([
        {
            id: '1',
            title: 'Fajr Ensemble',
            description: 'Priez Fajr le même jour',
            icon: '🌅',
            progress: 4,
            target: 7,
            xpReward: 100,
            type: 'weekly',
            expiresIn: '3j',
        },
        {
            id: '2',
            title: 'Lecture Partagée',
            description: 'Lisez la même sourate',
            icon: '📖',
            progress: 1,
            target: 1,
            xpReward: 50,
            type: 'daily',
            expiresIn: '8h',
        },
        {
            id: '3',
            title: 'Dhikr Synchronisé',
            description: '100 dhikr ensemble',
            icon: '📿',
            progress: 67,
            target: 100,
            xpReward: 75,
            type: 'daily',
            expiresIn: '8h',
        },
    ]);

    // Activité récente du partenaire
    const [partnerActivity, setPartnerActivity] = useState([
        { type: 'prayer', text: 'A prié Maghrib', time: 'Il y a 2h', icon: '🤲' },
        { type: 'quran', text: 'A lu Sourate Al-Kahf', time: 'Il y a 5h', icon: '📖' },
        { type: 'dhikr', text: 'A fait 100 Tasbih', time: 'Hier', icon: '📿' },
    ]);

    const sendReminder = () => {
        Alert.alert(
            'Rappel envoyé! 🔔',
            `${partner?.fullName || 'Votre partenaire'} recevra une notification pour la prière.`,
            [{ text: 'OK' }]
        );
    };

    const sendEncouragement = () => {
        Alert.alert(
            'Encouragement envoyé! 💚',
            'Un message d\'encouragement a été envoyé.',
            [{ text: 'OK' }]
        );
    };

    // Si pas de partenaire, afficher l'invitation
    if (!partner) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <ChevronLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>👥 Mode Duo</Text>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.noPartnerContainer}>
                    <LinearGradient colors={['#8B5CF6', '#7C3AED']} style={styles.noPartnerCard}>
                        <Text style={styles.noPartnerEmoji}>💑</Text>
                        <Text style={styles.noPartnerTitle}>Trouvez votre partenaire spirituel</Text>
                        <Text style={styles.noPartnerDesc}>
                            Le Mode Duo vous permet de progresser ensemble dans votre foi avec un proche.
                        </Text>
                        <TouchableOpacity
                            style={styles.inviteButton}
                            onPress={() => router.push('/settings/partner' as any)}
                        >
                            <Text style={styles.inviteButtonText}>Inviter un partenaire</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    <View style={styles.benefitsSection}>
                        <Text style={styles.benefitsTitle}>✨ Avantages du Mode Duo</Text>
                        {[
                            { icon: '🤝', text: 'Priez ensemble et soutenez-vous mutuellement' },
                            { icon: '📊', text: 'Partagez vos statistiques spirituelles' },
                            { icon: '🏆', text: 'Relevez des défis en duo' },
                            { icon: '💬', text: 'Chat privé intégré' },
                            { icon: '🔔', text: 'Rappels de prière partagés' },
                        ].map((item, index) => (
                            <View key={index} style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>{item.icon}</Text>
                                <Text style={styles.benefitText}>{item.text}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <ChevronLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>👥 Mode Duo</Text>
                    <TouchableOpacity
                        style={styles.chatButton}
                        onPress={() => router.push('/chat' as any)}
                    >
                        <MessageCircle size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Partner Card */}
                <LinearGradient colors={['#10B981', '#059669']} style={styles.partnerCard}>
                    <View style={styles.partnerInfo}>
                        <View style={styles.partnerAvatar}>
                            <Text style={styles.partnerInitial}>
                                {partner?.fullName?.[0] || 'P'}
                            </Text>
                        </View>
                        <View style={styles.partnerDetails}>
                            <Text style={styles.partnerName}>{partner?.fullName || 'Partenaire'}</Text>
                            <Text style={styles.partnerSince}>
                                Ensemble depuis {duoStats.daysConnected} jours 💚
                            </Text>
                        </View>
                    </View>

                    <View style={styles.quickActions}>
                        <TouchableOpacity style={styles.quickAction} onPress={sendReminder}>
                            <Bell size={20} color="#FFFFFF" />
                            <Text style={styles.quickActionText}>Rappel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.quickAction} onPress={sendEncouragement}>
                            <Heart size={20} color="#FFFFFF" />
                            <Text style={styles.quickActionText}>Encourager</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.quickAction}
                            onPress={() => router.push('/chat' as any)}
                        >
                            <Send size={20} color="#FFFFFF" />
                            <Text style={styles.quickActionText}>Message</Text>
                        </TouchableOpacity>
                    </View>
                </LinearGradient>

                {/* Stats Grid */}
                <View style={styles.statsSection}>
                    <Text style={styles.sectionTitle}>📊 Notre Parcours</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <Text style={styles.statEmoji}>🤲</Text>
                            <Text style={styles.statValue}>{duoStats.prayersTogether}</Text>
                            <Text style={styles.statLabel}>Prières ensemble</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statEmoji}>📖</Text>
                            <Text style={styles.statValue}>{duoStats.quranPagesShared}</Text>
                            <Text style={styles.statLabel}>Pages Coran</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statEmoji}>📿</Text>
                            <Text style={styles.statValue}>{duoStats.dhikrTogether}</Text>
                            <Text style={styles.statLabel}>Dhikr total</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statEmoji}>🏆</Text>
                            <Text style={styles.statValue}>{duoStats.challengesCompleted}</Text>
                            <Text style={styles.statLabel}>Défis gagnés</Text>
                        </View>
                    </View>
                </View>

                {/* Challenges */}
                <View style={styles.challengesSection}>
                    <Text style={styles.sectionTitle}>🎯 Défis Duo</Text>
                    {challenges.map(challenge => (
                        <View key={challenge.id} style={styles.challengeCard}>
                            <View style={styles.challengeHeader}>
                                <Text style={styles.challengeIcon}>{challenge.icon}</Text>
                                <View style={styles.challengeInfo}>
                                    <Text style={styles.challengeTitle}>{challenge.title}</Text>
                                    <Text style={styles.challengeDesc}>{challenge.description}</Text>
                                </View>
                                <View style={styles.challengeReward}>
                                    <Sparkles size={14} color="#F59E0B" />
                                    <Text style={styles.rewardText}>+{challenge.xpReward}</Text>
                                </View>
                            </View>

                            <View style={styles.challengeProgress}>
                                <View style={styles.progressBarBg}>
                                    <View
                                        style={[
                                            styles.progressBarFill,
                                            { width: `${(challenge.progress / challenge.target) * 100}%` }
                                        ]}
                                    />
                                </View>
                                <Text style={styles.progressText}>
                                    {challenge.progress}/{challenge.target} • {challenge.expiresIn}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Partner Activity */}
                <View style={styles.activitySection}>
                    <Text style={styles.sectionTitle}>⚡ Activité de {partner?.fullName?.split(' ')[0]}</Text>
                    {partnerActivity.map((activity, index) => (
                        <View key={index} style={styles.activityCard}>
                            <Text style={styles.activityIcon}>{activity.icon}</Text>
                            <View style={styles.activityInfo}>
                                <Text style={styles.activityText}>{activity.text}</Text>
                                <Text style={styles.activityTime}>{activity.time}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Quick Actions */}
                <View style={styles.actionsSection}>
                    <Text style={styles.sectionTitle}>🚀 Actions Duo</Text>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => router.push('/tasbih' as any)}
                    >
                        <LinearGradient colors={['#8B5CF6', '#7C3AED']} style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>📿</Text>
                        </LinearGradient>
                        <View style={styles.actionInfo}>
                            <Text style={styles.actionTitle}>Tasbih Ensemble</Text>
                            <Text style={styles.actionDesc}>Faites du dhikr en temps réel</Text>
                        </View>
                        <ChevronRight size={20} color="#64748B" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => router.push('/chat' as any)}
                    >
                        <LinearGradient colors={['#10B981', '#059669']} style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>💬</Text>
                        </LinearGradient>
                        <View style={styles.actionInfo}>
                            <Text style={styles.actionTitle}>Discussion</Text>
                            <Text style={styles.actionDesc}>Échangez avec votre partenaire</Text>
                        </View>
                        <ChevronRight size={20} color="#64748B" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionCard}>
                        <LinearGradient colors={['#F59E0B', '#D97706']} style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>🕌</Text>
                        </LinearGradient>
                        <View style={styles.actionInfo}>
                            <Text style={styles.actionTitle}>Prière Partagée</Text>
                            <Text style={styles.actionDesc}>Signalez quand vous priez</Text>
                        </View>
                        <ChevronRight size={20} color="#64748B" />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    chatButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
    },
    // No Partner State
    noPartnerContainer: {
        flex: 1,
        padding: 24,
    },
    noPartnerCard: {
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        marginBottom: 24,
    },
    noPartnerEmoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    noPartnerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 12,
    },
    noPartnerDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    inviteButton: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
    },
    inviteButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#8B5CF6',
    },
    benefitsSection: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 20,
    },
    benefitsTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    benefitIcon: {
        fontSize: 24,
    },
    benefitText: {
        fontSize: 14,
        color: '#FFFFFF',
        flex: 1,
    },
    // Partner Card
    partnerCard: {
        marginHorizontal: 24,
        borderRadius: 20,
        padding: 20,
        marginBottom: 24,
    },
    partnerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 16,
    },
    partnerAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    partnerInitial: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    partnerDetails: {
        flex: 1,
    },
    partnerName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    partnerSince: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.2)',
        paddingTop: 16,
    },
    quickAction: {
        alignItems: 'center',
        gap: 4,
    },
    quickActionText: {
        fontSize: 12,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    // Stats
    statsSection: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    statCard: {
        width: (width - 60) / 2,
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },
    statEmoji: {
        fontSize: 28,
        marginBottom: 8,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    statLabel: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 4,
        textAlign: 'center',
    },
    // Challenges
    challengesSection: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    challengeCard: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },
    challengeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    challengeIcon: {
        fontSize: 32,
    },
    challengeInfo: {
        flex: 1,
    },
    challengeTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    challengeDesc: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    challengeReward: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    rewardText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#F59E0B',
    },
    challengeProgress: {},
    progressBarBg: {
        height: 8,
        backgroundColor: '#334155',
        borderRadius: 4,
        marginBottom: 6,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'right',
    },
    // Activity
    activitySection: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    activityCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
    },
    activityIcon: {
        fontSize: 24,
    },
    activityInfo: {
        flex: 1,
    },
    activityText: {
        fontSize: 14,
        color: '#FFFFFF',
    },
    activityTime: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 2,
    },
    // Actions
    actionsSection: {
        paddingHorizontal: 24,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionEmoji: {
        fontSize: 24,
    },
    actionInfo: {
        flex: 1,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    actionDesc: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
});
