import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, BookOpen, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { SURAHS_TAFSIR, type SurahTafsir } from '../../constants/tafsir-mini';

export default function TafsirScreen() {
    const router = useRouter();
    const [selectedSurah, setSelectedSurah] = useState<SurahTafsir>(SURAHS_TAFSIR[0]);
    const [expandedVerse, setExpandedVerse] = useState<number | null>(null);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Tafsir Mini</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Surah Selector */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.surahSelector} contentContainerStyle={styles.surahSelectorContent}>
                    {SURAHS_TAFSIR.map(surah => (
                        <TouchableOpacity
                            key={surah.id}
                            style={[styles.surahChip, selectedSurah.id === surah.id && styles.surahChipActive]}
                            onPress={() => { setSelectedSurah(surah); setExpandedVerse(null); }}
                        >
                            <Text style={styles.surahChipAr}>{surah.nameAr}</Text>
                            <Text style={[styles.surahChipName, selectedSurah.id === surah.id && styles.surahChipNameActive]}>
                                {surah.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {/* Surah Header */}
                    <View style={styles.surahHeader}>
                        <Text style={styles.surahNameAr}>{selectedSurah.nameAr}</Text>
                        <Text style={styles.surahNameFr}>{selectedSurah.name}</Text>
                        <View style={styles.surahMeta}>
                            <View style={styles.metaBadge}>
                                <Text style={styles.metaText}>{selectedSurah.revelation}</Text>
                            </View>
                            <View style={styles.metaBadge}>
                                <Text style={styles.metaText}>{selectedSurah.versesCount} versets</Text>
                            </View>
                        </View>
                    </View>

                    {/* Theme & Context */}
                    <View style={styles.contextCard}>
                        <Text style={styles.contextLabel}>📌 Thème</Text>
                        <Text style={styles.contextTheme}>{selectedSurah.theme}</Text>
                        <Text style={styles.contextLabel}>📜 Contexte de révélation</Text>
                        <Text style={styles.contextText}>{selectedSurah.context}</Text>
                    </View>

                    {/* Verses with Tafsir */}
                    <Text style={styles.sectionTitle}>📖 Explications verset par verset</Text>
                    {selectedSurah.verses.map(verse => {
                        const isExpanded = expandedVerse === verse.number;
                        return (
                            <TouchableOpacity
                                key={verse.number}
                                style={[styles.verseCard, isExpanded && styles.verseCardExpanded]}
                                onPress={() => setExpandedVerse(isExpanded ? null : verse.number)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.verseHeader}>
                                    <View style={styles.verseNumberBadge}>
                                        <Text style={styles.verseNumber}>{verse.number}</Text>
                                    </View>
                                    <View style={styles.verseTextBlock}>
                                        <Text style={styles.verseArabic}>{verse.arabic}</Text>
                                        <Text style={styles.verseTranslation}>{verse.translation}</Text>
                                    </View>
                                    {isExpanded ? (
                                        <ChevronUp size={18} color={darkTheme.textMuted} />
                                    ) : (
                                        <ChevronDown size={18} color={darkTheme.textMuted} />
                                    )}
                                </View>

                                {isExpanded && (
                                    <View style={styles.tafsirBlock}>
                                        <View style={styles.tafsirDivider} />
                                        <View style={styles.tafsirRow}>
                                            <Lightbulb size={14} color="#F59E0B" />
                                            <Text style={styles.tafsirLabel}>Explication</Text>
                                        </View>
                                        <Text style={styles.tafsirText}>{verse.tafsir}</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}

                    {/* Main Lessons */}
                    <View style={styles.lessonsCard}>
                        <Text style={styles.lessonsTitle}>💡 Leçons principales</Text>
                        {selectedSurah.mainLessons.map((lesson, i) => (
                            <View key={i} style={styles.lessonRow}>
                                <View style={styles.lessonDot} />
                                <Text style={styles.lessonText}>{lesson}</Text>
                            </View>
                        ))}
                    </View>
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

    // Surah Selector
    surahSelector: { maxHeight: 70, marginBottom: spacing.md },
    surahSelectorContent: { paddingHorizontal: spacing.xl, gap: spacing.sm },
    surahChip: { alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingHorizontal: 16, paddingVertical: 10, minWidth: 72, borderWidth: 1, borderColor: 'transparent' },
    surahChipActive: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    surahChipAr: { fontSize: 16, color: darkTheme.text, marginBottom: 2 },
    surahChipName: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },
    surahChipNameActive: { color: darkTheme.primary },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Surah Header
    surahHeader: { alignItems: 'center', marginBottom: spacing.lg },
    surahNameAr: { fontSize: 36, color: darkTheme.primary, marginBottom: 4 },
    surahNameFr: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    surahMeta: { flexDirection: 'row', gap: spacing.sm },
    metaBadge: { backgroundColor: darkTheme.glass, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
    metaText: { fontSize: 11, color: darkTheme.textMuted, fontWeight: fw.semibold },

    // Context
    contextCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.xl },
    contextLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: darkTheme.textMuted, marginBottom: 4, marginTop: spacing.sm },
    contextTheme: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.primary, marginBottom: spacing.sm },
    contextText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },

    // Section
    sectionTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md },

    // Verse Card
    verseCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    verseCardExpanded: { borderColor: 'rgba(245,158,11,0.3)' },
    verseHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    verseNumberBadge: { width: 30, height: 30, borderRadius: 15, backgroundColor: darkTheme.primaryBg, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
    verseNumber: { fontSize: fs.sm, fontWeight: fw.extrabold, color: darkTheme.primary },
    verseTextBlock: { flex: 1 },
    verseArabic: { fontSize: 18, color: darkTheme.text, textAlign: 'right', lineHeight: 30, marginBottom: 4 },
    verseTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, fontStyle: 'italic', lineHeight: 20 },

    // Tafsir
    tafsirBlock: { marginTop: spacing.md },
    tafsirDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: spacing.md },
    tafsirRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: spacing.sm },
    tafsirLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: '#F59E0B' },
    tafsirText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },

    // Lessons
    lessonsCard: { backgroundColor: 'rgba(16,185,129,0.06)', borderRadius: radius.xl, padding: spacing.lg, marginTop: spacing.lg, borderWidth: 1, borderColor: 'rgba(16,185,129,0.15)' },
    lessonsTitle: { fontSize: fs.base, fontWeight: fw.bold, color: '#10B981', marginBottom: spacing.md },
    lessonRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginBottom: spacing.sm },
    lessonDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981', marginTop: 6 },
    lessonText: { flex: 1, fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },
});
