import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, CheckCircle2, Clock, Sun, Moon, Sunrise, Sunset } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface RoutineItem {
    id: string;
    time: string;
    title: string;
    description: string;
    emoji: string;
    period: 'morning' | 'day' | 'evening' | 'night';
    sunnah?: boolean;
}

const DAILY_ROUTINE: RoutineItem[] = [
    // Morning
    { id: 'wake', time: 'Avant Fajr', title: 'Réveil & Tahajjud', description: 'Se lever avant l\'aube pour prier le tahajjud, même 2 rakat', emoji: '🌌', period: 'morning', sunnah: true },
    { id: 'fajr-adkar', time: 'Après Fajr', title: 'Adhkar du matin', description: 'Réciter les invocations du matin (Ayat al-Kursi, les 3 Qul, adhkar)', emoji: '🤲', period: 'morning' },
    { id: 'quran-morning', time: 'Après Fajr', title: 'Lecture du Coran', description: 'Lire au minimum 1 page du Coran (environ 10 min)', emoji: '📖', period: 'morning' },
    { id: 'duha', time: '~9h-10h', title: 'Prière Duha', description: '2 à 8 rakat, le Prophète ﷺ appelait cela "prière des repentants"', emoji: '☀️', period: 'morning', sunnah: true },

    // Day
    { id: 'dhuhr', time: 'Dhuhr', title: 'Prière + Sunna Dhuhr', description: '4 sunna avant + 2 fard + 2 sunna après', emoji: '🕐', period: 'day' },
    { id: 'dhikr-day', time: 'Journée', title: 'Dhikr continu', description: 'SubhanAllah, Alhamdulillah, Allahu Akbar — en marchant, en attendant...', emoji: '📿', period: 'day' },
    { id: 'sadaqa', time: 'Journée', title: 'Acte de bonté', description: 'Un sourire, aider quelqu\'un, donner en charité — chaque acte compte', emoji: '💚', period: 'day' },
    { id: 'asr', time: 'Asr', title: 'Prière Asr', description: 'Ne pas manquer Asr — le Prophète ﷺ a mis en garde contre cela', emoji: '🌤️', period: 'day' },

    // Evening
    { id: 'maghrib', time: 'Maghrib', title: 'Prière + Sunna Maghrib', description: '3 fard + 2 sunna après', emoji: '🌅', period: 'evening' },
    { id: 'evening-adkar', time: 'Après Maghrib', title: 'Adhkar du soir', description: 'Réciter les invocations du soir, miroir de celles du matin', emoji: '🌆', period: 'evening' },
    { id: 'isha', time: 'Isha', title: 'Prière + Sunna Isha', description: '4 fard + 2 sunna après', emoji: '🌙', period: 'evening' },

    // Night
    { id: 'witr', time: 'Avant dormir', title: 'Prière Witr', description: 'Au minimum 1 rakat, recommandé 3 — dernière prière de la nuit', emoji: '✨', period: 'night', sunnah: true },
    { id: 'sleep-adkar', time: 'Au lit', title: 'Adhkar avant de dormir', description: 'Ayat al-Kursi, les 3 Qul, souffler dans les mains et passer sur le corps', emoji: '😴', period: 'night' },
    { id: 'muhasaba', time: 'Au lit', title: 'Auto-évaluation', description: 'Réfléchir à sa journée : ai-je fait du bien ? Dois-je demander pardon ?', emoji: '💭', period: 'night' },
];

const PERIOD_CONFIG = {
    morning: { label: 'Matin', icon: Sunrise, color: '#F59E0B', gradient: ['rgba(245,158,11,0.15)', 'transparent'] as [string, string] },
    day: { label: 'Journée', icon: Sun, color: '#10B981', gradient: ['rgba(16,185,129,0.15)', 'transparent'] as [string, string] },
    evening: { label: 'Soir', icon: Sunset, color: '#8B5CF6', gradient: ['rgba(139,92,246,0.15)', 'transparent'] as [string, string] },
    night: { label: 'Nuit', icon: Moon, color: '#3B82F6', gradient: ['rgba(59,130,246,0.15)', 'transparent'] as [string, string] },
};

export default function DailyRoutineScreen() {
    const router = useRouter();
    const [completedItems, setCompletedItems] = useState<string[]>([]);

    const toggleItem = (id: string) => {
        setCompletedItems(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const progress = completedItems.length / DAILY_ROUTINE.length;
    const periods: Array<'morning' | 'day' | 'evening' | 'night'> = ['morning', 'day', 'evening', 'night'];

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Routine Quotidienne</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Progress */}
                <View style={styles.progressCard}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressTitle}>Progression du jour</Text>
                        <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                    </View>
                    <Text style={styles.progressCount}>{completedItems.length}/{DAILY_ROUTINE.length} actions accomplies</Text>
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {periods.map(period => {
                        const config = PERIOD_CONFIG[period];
                        const items = DAILY_ROUTINE.filter(i => i.period === period);
                        const PeriodIcon = config.icon;

                        return (
                            <View key={period} style={styles.periodSection}>
                                <LinearGradient colors={config.gradient} style={styles.periodHeader}>
                                    <PeriodIcon size={20} color={config.color} />
                                    <Text style={[styles.periodTitle, { color: config.color }]}>{config.label}</Text>
                                </LinearGradient>

                                {items.map(item => {
                                    const isDone = completedItems.includes(item.id);
                                    return (
                                        <TouchableOpacity
                                            key={item.id}
                                            style={[styles.routineItem, isDone && styles.routineItemDone]}
                                            onPress={() => toggleItem(item.id)}
                                            activeOpacity={0.8}
                                        >
                                            <View style={styles.itemLeft}>
                                                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                                                <View style={styles.itemInfo}>
                                                    <View style={styles.itemTitleRow}>
                                                        <Text style={[styles.itemTitle, isDone && styles.itemTitleDone]}>
                                                            {item.title}
                                                        </Text>
                                                        {item.sunnah && (
                                                            <View style={styles.sunnahBadge}>
                                                                <Text style={styles.sunnahText}>Sunna</Text>
                                                            </View>
                                                        )}
                                                    </View>
                                                    <Text style={styles.itemTime}>
                                                        <Clock size={10} color={darkTheme.textMuted} /> {item.time}
                                                    </Text>
                                                    <Text style={styles.itemDesc}>{item.description}</Text>
                                                </View>
                                            </View>
                                            <View style={[styles.checkCircle, isDone && styles.checkCircleDone]}>
                                                {isDone ? (
                                                    <CheckCircle2 size={24} color="#10B981" />
                                                ) : (
                                                    <View style={styles.emptyCircle} />
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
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

    // Progress
    progressCard: { marginHorizontal: spacing.xl, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    progressTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    progressPercent: { fontSize: fs.lg, fontWeight: fw.extrabold, color: darkTheme.primary },
    progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden', marginBottom: spacing.sm },
    progressFill: { height: 6, backgroundColor: darkTheme.primary, borderRadius: 3 },
    progressCount: { fontSize: fs.xs, color: darkTheme.textMuted },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Period
    periodSection: { marginBottom: spacing.xl },
    periodHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.lg, marginBottom: spacing.md },
    periodTitle: { fontSize: fs.base, fontWeight: fw.bold },

    // Items
    routineItem: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    routineItemDone: { borderColor: 'rgba(16,185,129,0.2)', backgroundColor: 'rgba(16,185,129,0.05)' },
    itemLeft: { flex: 1, flexDirection: 'row', gap: spacing.md },
    itemEmoji: { fontSize: 24, marginTop: 2 },
    itemInfo: { flex: 1 },
    itemTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 2 },
    itemTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text },
    itemTitleDone: { color: darkTheme.primary, textDecorationLine: 'line-through' },
    sunnahBadge: { backgroundColor: 'rgba(139,92,246,0.2)', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
    sunnahText: { fontSize: 9, fontWeight: fw.bold, color: '#8B5CF6' },
    itemTime: { fontSize: 11, color: darkTheme.textMuted, marginBottom: 4 },
    itemDesc: { fontSize: fs.xs, color: darkTheme.textSecondary, lineHeight: 18 },
    checkCircle: { marginLeft: spacing.sm, marginTop: 4 },
    checkCircleDone: {},
    emptyCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: darkTheme.textMuted },
});
