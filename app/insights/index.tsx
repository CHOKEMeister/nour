import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import { ChevronLeft, Sparkles, TrendingUp, Brain, Heart, Activity, Calendar } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
    const router = useRouter();
    const { theme } = useData();
    const isDark = theme === 'dark';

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

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <ChevronLeft size={24} color={isDark ? '#F1F5F9' : '#1E293B'} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Insights IA</Text>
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
                        <Text style={styles.heroDate}>Aujourd'hui, 27 Nov</Text>
                        <View style={styles.aiBadge}>
                            <Text style={styles.aiBadgeText}>Généré par IA</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Mood Tracker */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, textStyle]}>Comment vous sentez-vous ?</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.moodContainer}>
                        {moods.map((mood) => (
                            <TouchableOpacity
                                key={mood.id}
                                style={[
                                    styles.moodItem,
                                    cardBgStyle,
                                    selectedMood === mood.id && { backgroundColor: isDark ? 'rgba(139, 92, 246, 0.2)' : '#F3E8FF', borderColor: '#8B5CF6' }
                                ]}
                                onPress={() => setSelectedMood(mood.id)}
                            >
                                <Text style={styles.moodIcon}>{mood.icon}</Text>
                                <Text style={[styles.moodLabel, subTextStyle, selectedMood === mood.id && { color: '#8B5CF6', fontWeight: 'bold' }]}>
                                    {mood.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Weekly Stats Grid */}
                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <View key={index} style={[styles.statCard, cardBgStyle]}>
                            <Text style={[styles.statLabel, subTextStyle]}>{stat.label}</Text>
                            <Text style={[styles.statValue, textStyle]}>{stat.value}</Text>
                            <View style={[styles.trendBadge, { backgroundColor: `${stat.color}20` }]}>
                                <TrendingUp size={12} color={stat.color} />
                                <Text style={[styles.trendText, { color: stat.color }]}>{stat.trend}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Focus Areas */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, textStyle]}>Points d'Attention</Text>
                    <View style={[styles.focusCard, cardBgStyle]}>
                        <View style={styles.focusItem}>
                            <View style={[styles.focusIcon, { backgroundColor: '#FEF3C7' }]}>
                                <Brain size={20} color="#D97706" />
                            </View>
                            <View style={styles.focusContent}>
                                <Text style={[styles.focusTitle, textStyle]}>Concentration (Khushu)</Text>
                                <Text style={[styles.focusDesc, subTextStyle]}>Essayez de méditer 2min avant la prière.</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, isDark && { backgroundColor: '#334155' }]} />
                        <View style={styles.focusItem}>
                            <View style={[styles.focusIcon, { backgroundColor: '#E0E7FF' }]}>
                                <Heart size={20} color="#4F46E5" />
                            </View>
                            <View style={styles.focusContent}>
                                <Text style={[styles.focusTitle, textStyle]}>Gratitude</Text>
                                <Text style={[styles.focusDesc, subTextStyle]}>N'oubliez pas vos Adhkar du soir.</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Activity Chart Placeholder */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, textStyle]}>Activité Spirituelle</Text>
                    <View style={[styles.chartCard, cardBgStyle]}>
                        <View style={styles.chartBars}>
                            {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                                <View key={i} style={styles.barContainer}>
                                    <View style={[styles.bar, { height: `${h}%`, backgroundColor: i === 5 ? '#8B5CF6' : isDark ? '#334155' : '#E2E8F0' }]} />
                                    <Text style={[styles.barLabel, subTextStyle]}>{['L', 'M', 'M', 'J', 'V', 'S', 'D'][i]}</Text>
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
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    heroCard: {
        padding: 24,
        borderRadius: 24,
        marginBottom: 24,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    heroHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 8,
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    heroText: {
        color: '#FFFFFF',
        fontSize: 16,
        lineHeight: 24,
        fontStyle: 'italic',
        marginBottom: 20,
        opacity: 0.9,
    },
    heroFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    heroDate: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
    },
    aiBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    aiBadgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    moodContainer: {
        gap: 12,
    },
    moodItem: {
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        minWidth: 80,
    },
    moodIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    moodLabel: {
        fontSize: 12,
        fontWeight: '500',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    trendText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    focusCard: {
        borderRadius: 20,
        borderWidth: 1,
        padding: 4,
    },
    focusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    focusIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    focusContent: {
        flex: 1,
    },
    focusTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    focusDesc: {
        fontSize: 13,
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginLeft: 72,
    },
    chartCard: {
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        height: 200,
        justifyContent: 'flex-end',
    },
    chartBars: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 150,
    },
    barContainer: {
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    bar: {
        width: 8,
        borderRadius: 4,
    },
    barLabel: {
        fontSize: 10,
    },
});
