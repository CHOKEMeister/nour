import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Star, Lock, Play } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { useData } from '../../context/DataContext';

export default function AcademyScreen() {
    const router = useRouter();
    const { theme } = useData();
    const isDark = theme === 'dark';

    const levels = [
        {
            id: 1,
            title: 'Niveau 1: Les Bases',
            description: 'Alif, Ba, Ta - Les premières lettres',
            letters: ['ا', 'ب', 'ت', 'ث'],
            locked: false,
            stars: 3,
            progress: 100
        },
        {
            id: 2,
            title: 'Niveau 2: Lettres Solaires',
            description: 'Jim, Ha, Kha - La gorge',
            letters: ['ج', 'ح', 'خ'],
            locked: false,
            stars: 2,
            progress: 60
        },
        {
            id: 3,
            title: 'Niveau 3: Lettres Emphatiques',
            description: 'Sad, Dad, Ta, Za',
            letters: ['ص', 'ض', 'ط', 'ظ'],
            locked: true,
            stars: 0,
            progress: 0
        },
        {
            id: 4,
            title: 'Niveau 4: Les Voyelles',
            description: 'Fatha, Kasra, Damma',
            letters: ['َ', 'ِ', 'ُ'],
            locked: true,
            stars: 0,
            progress: 0
        }
    ];

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#F1F5F9' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const iconColor = isDark ? '#F1F5F9' : '#1E293B';

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B', borderColor: '#334155' }]}>
                    <ChevronLeft size={24} color={iconColor} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Académie Arabe</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <View style={styles.heroCard}>
                    <LinearGradient
                        colors={['#10B981', '#059669']}
                        style={styles.heroGradient}
                    >
                        <View>
                            <Text style={styles.heroTitle}>Apprenez l'Arabe</Text>
                            <Text style={styles.heroSubtitle}>Maîtrisez la langue du Coran étape par étape.</Text>
                        </View>
                        <View style={styles.heroStats}>
                            <View style={styles.statBadge}>
                                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                                <Text style={styles.statText}>5/12 Étoiles</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Levels Grid */}
                <Text style={[styles.sectionTitle, textStyle]}>Votre Parcours</Text>
                <View style={styles.levelsContainer}>
                    {levels.map((level, index) => (
                        <TouchableOpacity
                            key={level.id}
                            style={[
                                styles.levelCard,
                                cardBgStyle,
                                level.locked && (isDark ? { backgroundColor: '#0F172A', borderColor: '#334155' } : styles.levelCardLocked)
                            ]}
                            activeOpacity={level.locked ? 1 : 0.8}
                            onPress={() => !level.locked && router.push(`/academy/lesson/${level.id}`)}
                        >
                            <View style={styles.levelHeader}>
                                <View style={[
                                    styles.levelIcon,
                                    level.locked ? (isDark ? { backgroundColor: '#334155' } : styles.levelIconLocked) : (isDark ? { backgroundColor: 'rgba(16, 185, 129, 0.2)' } : styles.levelIconUnlocked)
                                ]}>
                                    {level.locked ? (
                                        <Lock size={20} color="#94A3B8" />
                                    ) : (
                                        <Text style={styles.levelNumber}>{level.id}</Text>
                                    )}
                                </View>
                                <View style={styles.starsContainer}>
                                    {[1, 2, 3].map((star) => (
                                        <Star
                                            key={star}
                                            size={16}
                                            color={star <= level.stars ? "#F59E0B" : (isDark ? "#334155" : "#E2E8F0")}
                                            fill={star <= level.stars ? "#F59E0B" : "transparent"}
                                        />
                                    ))}
                                </View>
                            </View>

                            <Text style={[styles.levelTitle, textStyle, level.locked && styles.textLocked]}>{level.title}</Text>
                            <Text style={[styles.levelDescription, subTextStyle]}>{level.description}</Text>

                            <View style={styles.lettersPreview}>
                                {level.letters.map((letter, idx) => (
                                    <View key={idx} style={[
                                        styles.letterBadge,
                                        isDark ? { backgroundColor: '#0F172A', borderColor: '#334155' } : {},
                                        level.locked && (isDark ? { backgroundColor: '#1E293B' } : styles.letterBadgeLocked)
                                    ]}>
                                        <Text style={[styles.letterText, textStyle, level.locked && styles.textLocked]}>{letter}</Text>
                                    </View>
                                ))}
                            </View>

                            {!level.locked && (
                                <View style={[styles.progressBar, isDark && { backgroundColor: '#334155' }]}>
                                    <View style={[styles.progressFill, { width: `${level.progress}%` }]} />
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        fontFamily: 'Outfit',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    heroCard: {
        height: 160,
        borderRadius: 24,
        marginBottom: 32,
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    heroGradient: {
        flex: 1,
        borderRadius: 24,
        padding: 24,
        justifyContent: 'space-between',
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    heroSubtitle: {
        fontSize: 14,
        color: '#ECFDF5',
        maxWidth: '80%',
    },
    heroStats: {
        flexDirection: 'row',
    },
    statBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        gap: 6,
    },
    statText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 20,
        fontFamily: 'Outfit',
    },
    levelsContainer: {
        gap: 20,
    },
    levelCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    levelCardLocked: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
    },
    levelHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    levelIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    levelIconUnlocked: {
        backgroundColor: '#F0FDF4',
    },
    levelIconLocked: {
        backgroundColor: '#E2E8F0',
    },
    levelNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#10B981',
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    levelTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 4,
        fontFamily: 'Plus Jakarta Sans',
    },
    levelDescription: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 16,
    },
    textLocked: {
        color: '#94A3B8',
    },
    lettersPreview: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    letterBadge: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F8FAFC',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    letterBadgeLocked: {
        backgroundColor: '#F1F5F9',
        borderColor: '#E2E8F0',
    },
    letterText: {
        fontSize: 20,
        color: '#1E293B',
        fontFamily: 'Amiri',
    },
    progressBar: {
        height: 6,
        backgroundColor: '#F1F5F9',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 3,
    },
});
