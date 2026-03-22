import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { Clock, Compass, Hash, BookOpen, Moon, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

export default function PrayersScreen() {
    const router = useRouter();
    const { currentUser, prayerLogs, prayerTimes, togglePrayer, prayerReadyStates, togglePrayerReady } = useData();
    const [selectedDay, setSelectedDay] = useState(new Date().getDay());

    const today = new Date().toISOString().split('T')[0];
    const todayLog = prayerLogs[currentUser.id]?.find(log => log.date === today);

    const prayers = [
        { name: 'Fajr', time: prayerTimes?.fajr || '05:30', icon: '🌅', sunna: '2 av.' },
        { name: 'Dhuhr', time: prayerTimes?.dhuhr || '13:00', icon: '☀️', sunna: '4 av. + 2 ap.' },
        { name: 'Asr', time: prayerTimes?.asr || '16:30', icon: '🌤️', sunna: '—' },
        { name: 'Maghrib', time: prayerTimes?.maghrib || '19:00', icon: '🌆', sunna: '2 ap.' },
        { name: 'Isha', time: prayerTimes?.isha || '20:30', icon: '🌙', sunna: '2 ap. + Witr' },
    ];

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const nextPrayer = prayers.find(p => p.time > currentTime) || prayers[0];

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
    const todayCompleted = todayLog ? Object.values(todayLog.prayers).filter(Boolean).length : 0;

    return (
        <LinearGradient colors={[darkTheme.background, darkTheme.surface]} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top']}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.headerTitle}>Prières</Text>
                            <Text style={styles.headerSubtitle}>Restez connecté à Allah ﷻ</Text>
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
                                                    <Text style={styles.sunnaHint}>Sunna : {prayer.sunna}</Text>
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

                                        {isNext && !isCompleted && (
                                            <TouchableOpacity
                                                style={[styles.readyButton, isReady && styles.readyButtonActive]}
                                                onPress={() => {
                                                    togglePrayerReady(prayer.name as any);
                                                    if (!isReady) {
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
                    <Text style={styles.sectionTitle}>Outils & Guides</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
                        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/tutorials/salat')}>
                            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(16,185,129,0.15)' }]}>
                                <BookOpen size={22} color="#10B981" />
                            </View>
                            <Text style={styles.actionTitle}>Guide Salat</Text>
                            <Text style={styles.actionSubtitle}>Immersif</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/prayers/sunna' as any)}>
                            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(139,92,246,0.15)' }]}>
                                <Star size={22} color="#8B5CF6" />
                            </View>
                            <Text style={styles.actionTitle}>Prières Sunna</Text>
                            <Text style={styles.actionSubtitle}>Rawatib & Plus</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/learn/jumuah' as any)}>
                            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(245,158,11,0.15)' }]}>
                                <Moon size={22} color="#F59E0B" />
                            </View>
                            <Text style={styles.actionTitle}>Vendredi</Text>
                            <Text style={styles.actionSubtitle}>Guide Jumu'ah</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/qibla')}>
                            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(59,130,246,0.15)' }]}>
                                <Compass size={22} color="#3B82F6" />
                            </View>
                            <Text style={styles.actionTitle}>Qibla</Text>
                            <Text style={styles.actionSubtitle}>Direction</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/tasbih')}>
                            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(236,72,153,0.15)' }]}>
                                <Hash size={22} color="#EC4899" />
                            </View>
                            <Text style={styles.actionTitle}>Tasbih</Text>
                            <Text style={styles.actionSubtitle}>Compteur</Text>
                        </TouchableOpacity>
                    </ScrollView>

                    {/* Statistics */}
                    <View style={styles.statsSection}>
                        <Text style={styles.sectionTitle}>Statistiques</Text>
                        <View style={styles.statsGrid}>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{todayCompleted}/5</Text>
                                <Text style={styles.statLabel}>Aujourd'hui</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{streak}</Text>
                                <Text style={styles.statLabel}>Série 🔥</Text>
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
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },
    scrollContent: { padding: spacing.xl, paddingBottom: 120 },

    // Header
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing['2xl'] },
    headerTitle: { fontSize: 32, fontWeight: fw.extrabold, color: darkTheme.text, marginBottom: 4 },
    headerSubtitle: { fontSize: fs.sm, color: darkTheme.textMuted, fontWeight: fw.medium },
    streakBadge: { backgroundColor: darkTheme.primaryBg, paddingHorizontal: spacing.md, paddingVertical: spacing.md, borderRadius: radius.xl, alignItems: 'center', borderWidth: 2, borderColor: darkTheme.primary },
    streakNumber: { fontSize: 24, fontWeight: fw.extrabold, color: darkTheme.primary },
    streakLabel: { fontSize: 10, color: darkTheme.primary, fontWeight: fw.semibold, textTransform: 'uppercase' },

    // Weekly Tracker
    weeklyTracker: { marginBottom: spacing['2xl'] },
    sectionTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md },
    weekDaysContainer: { flexDirection: 'row', justifyContent: 'space-between' },
    dayCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: darkTheme.glass, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'transparent', position: 'relative', overflow: 'hidden' },
    dayCircleToday: { borderColor: darkTheme.primary, borderWidth: 2 },
    progressRing: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '100%', backgroundColor: 'transparent' },
    progressFill: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(16,185,129,0.2)' },
    dayText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted, zIndex: 1 },
    dayTextToday: { color: darkTheme.primary },

    // Timeline
    timelineSection: { marginBottom: spacing['2xl'] },
    prayerRow: { flexDirection: 'row', marginBottom: spacing.md },
    timelineIndicator: { width: 36, alignItems: 'center', position: 'relative' },
    timelineDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: darkTheme.glass, borderWidth: 2, borderColor: darkTheme.surface, zIndex: 1 },
    timelineDotCompleted: { backgroundColor: darkTheme.primary },
    timelineDotNext: { backgroundColor: darkTheme.primary, width: 18, height: 18, borderRadius: 9, shadowColor: '#10B981', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 8, elevation: 4 },
    timelineLine: { position: 'absolute', top: 14, width: 2, height: 52, backgroundColor: 'rgba(255,255,255,0.1)' },
    timelineLineCompleted: { backgroundColor: darkTheme.primary },

    prayerCard: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkTheme.glass, padding: spacing.md, borderRadius: radius.xl, borderWidth: 1, borderColor: 'transparent' },
    prayerCardNext: { backgroundColor: darkTheme.primaryBg, borderColor: darkTheme.primary, borderWidth: 2 },
    prayerCardCompleted: { opacity: 0.7 },
    prayerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    prayerIcon: { fontSize: 26 },
    prayerName: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    prayerNameNext: { color: darkTheme.primary },
    nextLabel: { fontSize: 10, color: darkTheme.primary, fontWeight: fw.semibold, marginTop: 1 },
    sunnaHint: { fontSize: 10, color: darkTheme.textMuted, marginTop: 2 },
    prayerRight: { alignItems: 'flex-end', gap: 4 },
    prayerTime: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.textMuted },
    prayerTimeNext: { color: darkTheme.primary, fontSize: fs.lg },
    checkmark: { width: 22, height: 22, borderRadius: 11, backgroundColor: darkTheme.primary, justifyContent: 'center', alignItems: 'center' },
    checkmarkText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },

    // Quick Actions
    actionsScroll: { marginBottom: spacing['2xl'] },
    actionCard: { width: 120, backgroundColor: darkTheme.glass, padding: spacing.lg, borderRadius: radius.xl, alignItems: 'center', marginRight: spacing.md },
    actionIconBg: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.sm },
    actionTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, textAlign: 'center', marginBottom: 2 },
    actionSubtitle: { fontSize: 11, color: darkTheme.textMuted, textAlign: 'center' },

    // Stats
    statsSection: { marginBottom: spacing['2xl'] },
    statsGrid: { flexDirection: 'row', gap: spacing.md },
    statCard: { flex: 1, backgroundColor: darkTheme.glass, padding: spacing.lg, borderRadius: radius.xl, alignItems: 'center' },
    statValue: { fontSize: 26, fontWeight: fw.extrabold, color: darkTheme.primary, marginBottom: 4 },
    statLabel: { fontSize: fs.xs, color: darkTheme.textMuted, fontWeight: fw.semibold },

    // Ready button
    readyButton: { width: 52, backgroundColor: darkTheme.glass, borderRadius: radius.xl, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'transparent' },
    readyButtonActive: { backgroundColor: darkTheme.primaryBg, borderColor: darkTheme.primary },
    readyButtonIcon: { fontSize: 24 },
});
