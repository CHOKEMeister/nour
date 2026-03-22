import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Clock, Star, BookOpen, Moon, Sun } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { SUNNAH_PRAYERS, RAKAT_COUNT, type SunnahPrayer } from '../../constants/prayer-recitations';

const { width } = Dimensions.get('window');

type Tab = 'rawatib' | 'nafl';

export default function SunnaScreen() {
    const router = useRouter();
    const [tab, setTab] = useState<Tab>('rawatib');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const rawatibPrayers = SUNNAH_PRAYERS.filter(p =>
        ['rawatib-fajr', 'rawatib-dhuhr-before', 'rawatib-dhuhr-after', 'rawatib-maghrib', 'rawatib-isha'].includes(p.id)
    );
    const naflPrayers = SUNNAH_PRAYERS.filter(p =>
        ['witr', 'duha', 'istikhara', 'qiyam'].includes(p.id)
    );

    const displayPrayers = tab === 'rawatib' ? rawatibPrayers : naflPrayers;

    const TOTAL_RAWATIB = rawatibPrayers.reduce((sum, p) => sum + p.rakat, 0);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Prières Sunna</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Hero Card */}
                <View style={styles.heroCard}>
                    <Text style={styles.heroEmoji}>🕌</Text>
                    <View style={styles.heroContent}>
                        <Text style={styles.heroTitle}>12 Rakat Rawatib</Text>
                        <Text style={styles.heroSubtitle}>
                            Une maison au Paradis pour celui qui les accomplit quotidiennement
                        </Text>
                        <Text style={styles.heroSource}>— Muslim</Text>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, tab === 'rawatib' && styles.tabActive]}
                        onPress={() => setTab('rawatib')}
                    >
                        <Sun size={16} color={tab === 'rawatib' ? '#FFF' : darkTheme.textMuted} />
                        <Text style={[styles.tabText, tab === 'rawatib' && styles.tabTextActive]}>
                            Rawatib ({TOTAL_RAWATIB} rakat)
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, tab === 'nafl' && styles.tabActive]}
                        onPress={() => setTab('nafl')}
                    >
                        <Moon size={16} color={tab === 'nafl' ? '#FFF' : darkTheme.textMuted} />
                        <Text style={[styles.tabText, tab === 'nafl' && styles.tabTextActive]}>
                            Nawafil
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Rakat Summary for Rawatib */}
                {tab === 'rawatib' && (
                    <View style={styles.rakatSummary}>
                        {Object.entries(RAKAT_COUNT).map(([name, counts]) => (
                            <View key={name} style={styles.rakatItem}>
                                <Text style={styles.rakatName}>{name}</Text>
                                <View style={styles.rakatBadges}>
                                    {counts.sunna_before > 0 && (
                                        <View style={[styles.rakatBadge, styles.rakatBefore]}>
                                            <Text style={styles.rakatBadgeText}>{counts.sunna_before} av.</Text>
                                        </View>
                                    )}
                                    <View style={[styles.rakatBadge, styles.rakatFard]}>
                                        <Text style={styles.rakatBadgeText}>{counts.fard} fard</Text>
                                    </View>
                                    {counts.sunna_after > 0 && (
                                        <View style={[styles.rakatBadge, styles.rakatAfter]}>
                                            <Text style={styles.rakatBadgeText}>{counts.sunna_after} ap.</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {/* Prayers List */}
                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {displayPrayers.map(prayer => {
                        const isExpanded = expandedId === prayer.id;
                        return (
                            <TouchableOpacity
                                key={prayer.id}
                                style={[styles.prayerCard, isExpanded && styles.prayerCardExpanded]}
                                onPress={() => setExpandedId(isExpanded ? null : prayer.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.prayerHeader}>
                                    <Text style={styles.prayerEmoji}>{prayer.emoji}</Text>
                                    <View style={styles.prayerInfo}>
                                        <Text style={styles.prayerName}>{prayer.name}</Text>
                                        <Text style={styles.prayerArabic}>{prayer.arabicName}</Text>
                                    </View>
                                    <View style={styles.rakatCountBadge}>
                                        <Text style={styles.rakatCountText}>{prayer.rakat}</Text>
                                        <Text style={styles.rakatCountLabel}>rakat</Text>
                                    </View>
                                </View>

                                <View style={styles.timingRow}>
                                    <Clock size={14} color={darkTheme.textMuted} />
                                    <Text style={styles.timingText}>{prayer.timing}</Text>
                                </View>

                                {isExpanded && (
                                    <View style={styles.expandedContent}>
                                        <Text style={styles.descriptionText}>{prayer.description}</Text>

                                        <View style={styles.meritCard}>
                                            <Star size={16} color="#F59E0B" />
                                            <View style={styles.meritContent}>
                                                <Text style={styles.meritTitle}>Mérite</Text>
                                                <Text style={styles.meritText}>{prayer.merit}</Text>
                                                <Text style={styles.hadithSource}>📚 {prayer.hadithSource}</Text>
                                            </View>
                                        </View>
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
    heroCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.primaryBg, borderRadius: radius.xl, marginHorizontal: spacing.xl, padding: spacing.lg, marginBottom: spacing.lg, gap: spacing.md },
    heroEmoji: { fontSize: 40 },
    heroContent: { flex: 1 },
    heroTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.primary },
    heroSubtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20, marginTop: 4 },
    heroSource: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 4, fontStyle: 'italic' },

    // Tabs
    tabsContainer: { flexDirection: 'row', marginHorizontal: spacing.xl, gap: spacing.sm, marginBottom: spacing.lg },
    tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: spacing.md },
    tabActive: { backgroundColor: darkTheme.primary },
    tabText: { fontSize: fs.sm, fontWeight: fw.semibold, color: darkTheme.textMuted },
    tabTextActive: { color: '#FFF' },

    // Rakat Summary
    rakatSummary: { marginHorizontal: spacing.xl, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg, gap: spacing.sm },
    rakatItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    rakatName: { fontSize: fs.sm, fontWeight: fw.semibold, color: darkTheme.text, width: 70 },
    rakatBadges: { flexDirection: 'row', gap: 6 },
    rakatBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99 },
    rakatBefore: { backgroundColor: 'rgba(139,92,246,0.2)' },
    rakatFard: { backgroundColor: darkTheme.primaryBg },
    rakatAfter: { backgroundColor: 'rgba(59,130,246,0.2)' },
    rakatBadgeText: { fontSize: 11, fontWeight: fw.bold, color: darkTheme.textSecondary },

    // Prayers List
    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },
    prayerCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent' },
    prayerCardExpanded: { borderColor: 'rgba(16,185,129,0.3)' },
    prayerHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    prayerEmoji: { fontSize: 32 },
    prayerInfo: { flex: 1 },
    prayerName: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    prayerArabic: { fontSize: fs.sm, color: darkTheme.textMuted, marginTop: 2 },
    rakatCountBadge: { alignItems: 'center', backgroundColor: darkTheme.primaryBg, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.lg },
    rakatCountText: { fontSize: fs.lg, fontWeight: fw.extrabold, color: darkTheme.primary },
    rakatCountLabel: { fontSize: 10, color: darkTheme.primary, fontWeight: fw.semibold },

    timingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
    timingText: { fontSize: fs.sm, color: darkTheme.textMuted },

    expandedContent: { marginTop: spacing.md, gap: spacing.md },
    descriptionText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },
    meritCard: { flexDirection: 'row', gap: spacing.sm, backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: radius.lg, padding: spacing.md },
    meritContent: { flex: 1 },
    meritTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: '#F59E0B', marginBottom: 4 },
    meritText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },
    hadithSource: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 6, fontStyle: 'italic' },
});
