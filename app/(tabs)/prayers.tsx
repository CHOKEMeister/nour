import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { Clock, MapPin, Compass, Hash } from 'lucide-react-native';

export default function PrayersScreen() {
    const router = useRouter();
    const { currentUser, prayerLogs, prayerTimes, togglePrayer, prayerReadyStates, togglePrayerReady } = useData();
    const [selectedDay, setSelectedDay] = useState(new Date().getDay());

    const today = new Date().toISOString().split('T')[0];
    const todayLog = prayerLogs[currentUser.id]?.find(log => log.date === today);

    // Get current prayer times
    const prayers = [
        { name: 'Fajr', time: prayerTimes?.fajr || '05:30', icon: '🌅' },
        { name: 'Dhuhr', time: prayerTimes?.dhuhr || '13:00', icon: '☀️' },
        { name: 'Asr', time: prayerTimes?.asr || '16:30', icon: '🌤️' },
        { name: 'Maghrib', time: prayerTimes?.maghrib || '19:00', icon: '🌆' },
        { name: 'Isha', time: prayerTimes?.isha || '20:30', icon: '🌙' },
    ];

    // Get next prayer
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const nextPrayer = prayers.find(p => p.time > currentTime) || prayers[0];

    // Weekly tracker data
    const weekDays = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    const getWeekProgress = (dayIndex: number) => {
        const date = new Date();
        date.setDate(date.getDate() - (date.getDay() - dayIndex));
        const dateStr = date.toISOString().split('T')[0];
        const log = prayerLogs[currentUser.id]?.find(l => l.date === dateStr);
        if (!log) return 0;
        const completed = Object.values(log.prayers).filter(Boolean).length;
        return (completed / 5) * 100;
    };

    // Calculate streak
    const calculateStreak = () => {
        const logs = prayerLogs[currentUser.id] || [];
        let streak = 0;
        let currentDate = new Date();

        while (true) {
            const dateStr = currentDate.toISOString().split('T')[0];
            const log = logs.find(l => l.date === dateStr);
            if (!log || Object.values(log.prayers).filter(Boolean).length < 5) break;
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        }
        return streak;
    };

    const streak = calculateStreak();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>Prières</Text>
                        <Text style={styles.headerSubtitle}>Restez connecté à Allah</Text>
                    </View>
                    <View style={styles.streakBadge}>
                        <Text style={styles.streakNumber}>{streak}</Text>
                        <Text style={styles.streakLabel}>jours</Text>
                    </View>
                </View>

                {/* Weekly Tracker */}
                <View style={styles.weeklyTracker}>
                    <Text style={styles.sectionTitle}>Cette Semaine</Text>
                    <View style={styles.weekDaysContainer}>
                        {weekDays.map((day, index) => {
                            const progress = getWeekProgress(index);
                            const isToday = index === new Date().getDay();
                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.dayCircle, isToday && styles.dayCircleToday]}
                                    onPress={() => setSelectedDay(index)}
                                >
                                    <View style={styles.progressRing}>
                                        <View style={[styles.progressFill, { height: `${progress}%` }]} />
                                    </View>
                                    <Text style={[styles.dayText, isToday && styles.dayTextToday]}>{day}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Prayer Times Timeline */}
                <View style={styles.timelineSection}>
                    <Text style={styles.sectionTitle}>Horaires du Jour</Text>
                    {prayers.map((prayer, index) => {
                        const isNext = prayer.name === nextPrayer.name;
                        const isCompleted = todayLog?.prayers[prayer.name as keyof typeof todayLog.prayers];
                        const isReady = prayerReadyStates[currentUser.id] === prayer.name;

                        return (
                            <View key={prayer.name} style={styles.prayerRow}>
                                {/* Timeline indicator */}
                                <View style={styles.timelineIndicator}>
                                    <View style={[
                                        styles.timelineDot,
                                        isCompleted && styles.timelineDotCompleted,
                                        isNext && styles.timelineDotNext
                                    ]} />
                                    {index < prayers.length - 1 && (
                                        <View style={[
                                            styles.timelineLine,
                                            isCompleted && styles.timelineLineCompleted
                                        ]} />
                                    )}
                                </View>

                                {/* Prayer Card */}
                                <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                                    <TouchableOpacity
                                        style={[
                                            styles.prayerCard,
                                            isNext && styles.prayerCardNext,
                                            isCompleted && styles.prayerCardCompleted
                                        ]}
                                        onPress={() => togglePrayer(prayer.name as any)}
                                    >
                                        <View style={styles.prayerLeft}>
                                            <Text style={styles.prayerIcon}>{prayer.icon}</Text>
                                            <View>
                                                <Text style={[styles.prayerName, isNext && styles.prayerNameNext]}>
                                                    {prayer.name}
                                                </Text>
                                                {isNext && (
                                                    <Text style={styles.nextLabel}>Prochaine prière</Text>
                                                )}
                                            </View>
                                        </View>
                                        <View style={styles.prayerRight}>
                                            <Text style={[styles.prayerTime, isNext && styles.prayerTimeNext]}>
                                                {prayer.time}
                                            </Text>
                                            {isCompleted && (
                                                <View style={styles.checkmark}>
                                                    <Text style={styles.checkmarkText}>✓</Text>
                                                </View>
                                            )}
                                        </View>
                                    </TouchableOpacity>

                                    {/* Ready to Pray Button (Only for next prayer or if not completed) */}
                                    {isNext && !isCompleted && (
                                        <TouchableOpacity
                                            style={[
                                                styles.readyButton,
                                                isReady && styles.readyButtonActive
                                            ]}
                                            onPress={() => {
                                                togglePrayerReady(prayer.name as any);
                                                if (!isReady) {
                                                    // Send notification to partner
                                                    // In a real app, this would be handled by the backend trigger or explicit API call
                                                    // For now, we simulate the local state update which would trigger the realtime event
                                                    alert("Notification envoyée à votre partenaire !");
                                                }
                                            }}
                                        >
                                            <Text style={styles.readyButtonIcon}>👋</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        );
                    })}
                </View>

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => router.push('/qibla')}
                    >
                        <View style={styles.actionIconContainer}>
                            <Compass size={24} color="#10B981" />
                        </View>
                        <Text style={styles.actionTitle}>Qibla</Text>
                        <Text style={styles.actionSubtitle}>Direction</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => router.push('/tasbih')}
                    >
                        <View style={styles.actionIconContainer}>
                            <Hash size={24} color="#10B981" />
                        </View>
                        <Text style={styles.actionTitle}>Tasbih</Text>
                        <Text style={styles.actionSubtitle}>Compteur</Text>
                    </TouchableOpacity>
                </View>

                {/* Statistics */}
                <View style={styles.statsSection}>
                    <Text style={styles.sectionTitle}>Statistiques</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>
                                {todayLog ? Object.values(todayLog.prayers).filter(Boolean).length : 0}/5
                            </Text>
                            <Text style={styles.statLabel}>Aujourd'hui</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{streak}</Text>
                            <Text style={styles.statLabel}>Série</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>
                                {Math.round((prayerLogs[currentUser.id]?.length || 0) * 0.85)}%
                            </Text>
                            <Text style={styles.statLabel}>Ce mois</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 32,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '500',
    },
    streakBadge: {
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#10B981',
    },
    streakNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: '#10B981',
    },
    streakLabel: {
        fontSize: 10,
        color: '#059669',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    weeklyTracker: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 16,
    },
    weekDaysContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#F1F5F9',
        position: 'relative',
        overflow: 'hidden',
    },
    dayCircleToday: {
        borderColor: '#10B981',
        borderWidth: 3,
    },
    progressRing: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '100%',
        backgroundColor: 'transparent',
    },
    progressFill: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#DCFCE7',
    },
    dayText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
        zIndex: 1,
    },
    dayTextToday: {
        color: '#10B981',
    },
    timelineSection: {
        marginBottom: 32,
    },
    prayerRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    timelineIndicator: {
        width: 40,
        alignItems: 'center',
        position: 'relative',
    },
    timelineDot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#E2E8F0',
        borderWidth: 3,
        borderColor: '#FFFFFF',
        zIndex: 1,
    },
    timelineDotCompleted: {
        backgroundColor: '#10B981',
    },
    timelineDotNext: {
        backgroundColor: '#10B981',
        width: 20,
        height: 20,
        borderRadius: 10,
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
    },
    timelineLine: {
        position: 'absolute',
        top: 16,
        width: 2,
        height: 60,
        backgroundColor: '#E2E8F0',
    },
    timelineLineCompleted: {
        backgroundColor: '#10B981',
    },
    prayerCard: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    prayerCardNext: {
        backgroundColor: '#F0FDF4',
        borderColor: '#10B981',
        borderWidth: 2,
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    prayerCardCompleted: {
        backgroundColor: '#F8FAFC',
    },
    prayerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    prayerIcon: {
        fontSize: 28,
    },
    prayerName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    prayerNameNext: {
        color: '#10B981',
    },
    nextLabel: {
        fontSize: 11,
        color: '#059669',
        fontWeight: '600',
        marginTop: 2,
    },
    prayerRight: {
        alignItems: 'flex-end',
        gap: 4,
    },
    prayerTime: {
        fontSize: 16,
        fontWeight: '700',
        color: '#64748B',
    },
    prayerTimeNext: {
        color: '#10B981',
        fontSize: 18,
    },
    checkmark: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmarkText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    quickActions: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 32,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    actionIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#F0FDF4',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 4,
    },
    actionSubtitle: {
        fontSize: 12,
        color: '#64748B',
    },
    statsSection: {
        marginBottom: 32,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    statValue: {
        fontSize: 28,
        fontWeight: '800',
        color: '#10B981',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
    },
    readyButton: {
        width: 56,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    readyButtonActive: {
        backgroundColor: '#DCFCE7',
        borderColor: '#10B981',
        borderWidth: 2,
    },
    readyButtonIcon: {
        fontSize: 24,
    },
});
