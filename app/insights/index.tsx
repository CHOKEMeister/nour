import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Sparkles, TrendingUp, Brain, Heart } from 'lucide-react-native';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

export default function InsightsScreen() {
    const router = useRouter();
    const [selectedMood, setSelectedMood] = useState<string | null>(null);

    const moods = [
        { id: 'happy', icon: '😊', label: 'Heureux' },
        { id: 'peaceful', icon: '😌', label: 'Apaisé' },
        { id: 'grateful', icon: '🤲', label: 'Reconnaissant' },
        { id: 'anxious', icon: '😰', label: 'Anxieux' },
        { id: 'sad', icon: '😢', label: 'Triste' },
    ];

    const stats = [
        { label: 'Prières', value: '98%', trend: '+2%', color: '#10B981' },
        { label: 'Coran', value: '45min', trend: '+15min', color: '#8B5CF6' },
        { label: 'Dhikr', value: '1.2k', trend: '+200', color: '#F59E0B' },
    ];

    const today = new Date();
    const dateStr = today.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Insights IA</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero Analysis Card */}
                <LinearGradient
                    colors={['#8B5CF6', '#6D28D9']}
                    style={styles.heroCard}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <View style={styles.heroHeader}>
                        <Sparkles size={24} color="#FFFFFF" />
                        <Text style={styles.heroTitle}>Analyse Spirituelle</Text>
                    </View>
                    <Text style={styles.heroText}>
                        "MashaAllah, votre constance dans les prières de Fajr cette semaine a renforcé votre lumière spirituelle. Continuez ainsi !"
                    </Text>
                    <View style={styles.heroFooter}>
                        <Text style={styles.heroDate}>Aujourd'hui, {dateStr}</Text>
                        <View style={styles.aiBadge}>
                            <Text style={styles.aiBadgeText}>Généré par IA</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Mood Tracker */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Comment vous sentez-vous ?</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.moodContainer}>
                        {moods.map((mood) => (
                            <TouchableOpacity
                                key={mood.id}
                                style={[
                                    styles.moodItem,
                                    selectedMood === mood.id && styles.moodSelected
                                ]}
                                onPress={() => setSelectedMood(mood.id)}
                            >
                                <Text style={styles.moodIcon}>{mood.icon}</Text>
                                <Text style={[styles.moodLabel, selectedMood === mood.id && styles.moodLabelSelected]}>
                                    {mood.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Weekly Stats */}
                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <View key={index} style={styles.statCard}>
                            <Text style={styles.statLabel}>{stat.label}</Text>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <View style={[styles.trendBadge, { backgroundColor: `${stat.color}20` }]}>
                                <TrendingUp size={12} color={stat.color} />
                                <Text style={[styles.trendText, { color: stat.color }]}>{stat.trend}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Focus Areas */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Points d'Attention</Text>
                    <View style={styles.focusCard}>
                        <View style={styles.focusItem}>
                            <View style={[styles.focusIcon, { backgroundColor: '#D9770620' }]}>
                                <Brain size={20} color="#D97706" />
                            </View>
                            <View style={styles.focusContent}>
                                <Text style={styles.focusTitle}>Concentration (Khushu)</Text>
                                <Text style={styles.focusDesc}>Essayez de méditer 2min avant la prière.</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.focusItem}>
                            <View style={[styles.focusIcon, { backgroundColor: '#4F46E520' }]}>
                                <Heart size={20} color="#4F46E5" />
                            </View>
                            <View style={styles.focusContent}>
                                <Text style={styles.focusTitle}>Gratitude</Text>
                                <Text style={styles.focusDesc}>N'oubliez pas vos Adhkar du soir.</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Activity Chart */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Activité Spirituelle</Text>
                    <View style={styles.chartCard}>
                        <View style={styles.chartBars}>
                            {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                                <View key={i} style={styles.barContainer}>
                                    <View style={[styles.bar, { height: `${h}%`, backgroundColor: i === 5 ? '#8B5CF6' : darkTheme.glass }]} />
                                    <Text style={styles.barLabel}>{['L', 'M', 'M', 'J', 'V', 'S', 'D'][i]}</Text>
                                </View>
                            ))}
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
        backgroundColor: darkTheme.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: darkTheme.border,
    },
    backButton: {
        padding: spacing.sm,
        borderRadius: radius.lg,
        backgroundColor: darkTheme.glass,
    },
    headerTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    content: {
        padding: spacing.xl,
        paddingBottom: 40,
    },
    heroCard: {
        padding: spacing.xl,
        borderRadius: radius['2xl'],
        marginBottom: spacing.xl,
    },
    heroHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.lg,
        gap: spacing.sm,
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: fs.lg,
        fontWeight: fw.bold,
    },
    heroText: {
        color: '#FFFFFF',
        fontSize: fs.base,
        lineHeight: 24,
        fontStyle: 'italic',
        marginBottom: spacing.lg,
        opacity: 0.9,
    },
    heroFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    heroDate: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: fs.xs,
    },
    aiBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: radius.lg,
    },
    aiBadgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: fw.bold,
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
        marginBottom: spacing.lg,
    },
    moodContainer: {
        gap: spacing.md,
    },
    moodItem: {
        padding: spacing.lg,
        borderRadius: radius.xl,
        alignItems: 'center',
        borderWidth: 1,
        minWidth: 80,
        backgroundColor: darkTheme.glass,
        borderColor: darkTheme.border,
    },
    moodSelected: {
        backgroundColor: 'rgba(139,92,246,0.2)',
        borderColor: '#8B5CF6',
    },
    moodIcon: {
        fontSize: 24,
        marginBottom: spacing.sm,
    },
    moodLabel: {
        fontSize: fs.xs,
        fontWeight: fw.medium,
        color: darkTheme.textMuted,
    },
    moodLabelSelected: {
        color: '#8B5CF6',
        fontWeight: fw.bold,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
        padding: spacing.lg,
        borderRadius: radius.xl,
        borderWidth: 1,
        alignItems: 'center',
        backgroundColor: darkTheme.glass,
        borderColor: darkTheme.border,
    },
    statLabel: {
        fontSize: fs.xs,
        marginBottom: 4,
        color: darkTheme.textMuted,
    },
    statValue: {
        fontSize: fs.xl,
        fontWeight: fw.bold,
        marginBottom: spacing.sm,
        color: darkTheme.text,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: radius.lg,
        gap: 4,
    },
    trendText: {
        fontSize: 10,
        fontWeight: fw.bold,
    },
    focusCard: {
        borderRadius: radius['2xl'],
        borderWidth: 1,
        padding: 4,
        backgroundColor: darkTheme.glass,
        borderColor: darkTheme.border,
    },
    focusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
    },
    focusIcon: {
        width: 40,
        height: 40,
        borderRadius: radius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.lg,
    },
    focusContent: {
        flex: 1,
    },
    focusTitle: {
        fontSize: fs.base,
        fontWeight: fw.semibold,
        marginBottom: 2,
        color: darkTheme.text,
    },
    focusDesc: {
        fontSize: fs.sm,
        color: darkTheme.textMuted,
    },
    divider: {
        height: 1,
        backgroundColor: darkTheme.border,
        marginLeft: 72,
    },
    chartCard: {
        padding: spacing.xl,
        borderRadius: radius['2xl'],
        borderWidth: 1,
        height: 200,
        justifyContent: 'flex-end',
        backgroundColor: darkTheme.glass,
        borderColor: darkTheme.border,
    },
    chartBars: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 150,
    },
    barContainer: {
        alignItems: 'center',
        gap: spacing.sm,
        flex: 1,
    },
    bar: {
        width: 8,
        borderRadius: 4,
    },
    barLabel: {
        fontSize: 10,
        color: darkTheme.textMuted,
    },
});
