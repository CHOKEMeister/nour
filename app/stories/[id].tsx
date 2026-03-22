import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react-native';
import { PROPHETS } from '../../constants/prophets-stories';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

export default function ProphetDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const prophet = PROPHETS.find(p => p.id === Number(id));
    const [chapterIndex, setChapterIndex] = useState(0);

    if (!prophet) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <ChevronLeft size={24} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Prophète</Text>
                    <View style={{ width: 40 }} />
                </View>
                <Text style={styles.notFound}>Contenu détaillé en cours de développement. Revenez bientôt !</Text>
            </SafeAreaView>
        );
    }

    const chapter = prophet.chapters[chapterIndex];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{prophet.icon} {prophet.name}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Prophet Info */}
                <View style={styles.infoCard}>
                    <Text style={styles.infoEmoji}>{prophet.icon}</Text>
                    <Text style={styles.infoNameAr}>{prophet.nameAr}</Text>
                    <Text style={styles.infoTitle}>{prophet.title}</Text>
                    <Text style={styles.infoSummary}>{prophet.summary}</Text>
                    <View style={styles.surahsRow}>
                        {prophet.surahs.map((s, i) => (
                            <View key={i} style={styles.surahTag}>
                                <Text style={styles.surahTagText}>{s}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Chapter Navigation */}
                <View style={styles.chapterNav}>
                    {prophet.chapters.map((_, i) => (
                        <TouchableOpacity
                            key={i}
                            style={[styles.chapterDot, i === chapterIndex && styles.chapterDotActive]}
                            onPress={() => setChapterIndex(i)}
                        >
                            <Text style={[styles.chapterDotText, i === chapterIndex && styles.chapterDotTextActive]}>
                                {i + 1}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Chapter Content */}
                <View style={styles.chapterCard}>
                    <View style={styles.chapterHeader}>
                        <BookOpen size={18} color={darkTheme.primary} />
                        <Text style={styles.chapterLabel}>Chapitre {chapterIndex + 1}/{prophet.chapters.length}</Text>
                    </View>
                    <Text style={styles.chapterTitle}>{chapter.title}</Text>
                    <Text style={styles.chapterContent}>{chapter.content}</Text>

                    {chapter.verse && (
                        <View style={styles.verseBox}>
                            <Text style={styles.verseArabic}>{chapter.verse.arabic}</Text>
                            <Text style={styles.verseTranslation}>« {chapter.verse.translation} »</Text>
                            <Text style={styles.verseRef}>{chapter.verse.reference}</Text>
                        </View>
                    )}

                    <View style={styles.lessonBox}>
                        <Text style={styles.lessonLabel}>💡 Leçon</Text>
                        <Text style={styles.lessonText}>{chapter.lesson}</Text>
                    </View>
                </View>

                {/* Navigation Buttons */}
                <View style={styles.navRow}>
                    <TouchableOpacity
                        style={[styles.navBtn, chapterIndex === 0 && styles.navBtnDisabled]}
                        onPress={() => setChapterIndex(i => i - 1)}
                        disabled={chapterIndex === 0}
                    >
                        <ChevronLeft size={18} color={chapterIndex === 0 ? darkTheme.textDim : darkTheme.text} />
                        <Text style={[styles.navBtnText, chapterIndex === 0 && { color: darkTheme.textDim }]}>Précédent</Text>
                    </TouchableOpacity>

                    {chapterIndex + 1 < prophet.chapters.length ? (
                        <TouchableOpacity style={styles.nextBtn} onPress={() => setChapterIndex(i => i + 1)}>
                            <Text style={styles.nextBtnText}>Suivant</Text>
                            <ChevronRight size={18} color="#FFF" />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity style={styles.nextBtn} onPress={() => router.back()}>
                            <Text style={styles.nextBtnText}>✅ Terminé</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: darkTheme.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    headerTitle: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text },
    content: { padding: spacing.xl },
    notFound: { color: darkTheme.textMuted, textAlign: 'center', marginTop: 60, fontSize: fs.base, paddingHorizontal: spacing['3xl'] },
    infoCard: { backgroundColor: darkTheme.surface, borderRadius: radius['2xl'], padding: spacing['2xl'], alignItems: 'center', marginBottom: spacing.xl, borderWidth: 1, borderColor: darkTheme.border },
    infoEmoji: { fontSize: 56, marginBottom: spacing.md },
    infoNameAr: { fontSize: 28, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.xs },
    infoTitle: { fontSize: fs.base, color: darkTheme.primary, fontWeight: fw.semibold, marginBottom: spacing.md },
    infoSummary: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: spacing.lg },
    surahsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
    surahTag: { backgroundColor: darkTheme.glass, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full },
    surahTagText: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.medium },
    chapterNav: { flexDirection: 'row', justifyContent: 'center', gap: spacing.md, marginBottom: spacing.xl },
    chapterDot: { width: 36, height: 36, borderRadius: 18, backgroundColor: darkTheme.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    chapterDotActive: { backgroundColor: darkTheme.primary, borderColor: darkTheme.primary },
    chapterDotText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted },
    chapterDotTextActive: { color: '#FFF' },
    chapterCard: { backgroundColor: darkTheme.surface, borderRadius: radius['2xl'], padding: spacing['2xl'], marginBottom: spacing.xl, borderWidth: 1, borderColor: darkTheme.border },
    chapterHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.lg },
    chapterLabel: { fontSize: fs.sm, color: darkTheme.primary, fontWeight: fw.semibold },
    chapterTitle: { fontSize: fs['2xl'], fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.lg },
    chapterContent: { fontSize: fs.base, color: darkTheme.textSecondary, lineHeight: 26 },
    verseBox: { backgroundColor: darkTheme.primaryBg, borderRadius: radius.xl, padding: spacing.xl, marginTop: spacing.xl, borderLeftWidth: 3, borderLeftColor: darkTheme.primary },
    verseArabic: { fontSize: 20, color: darkTheme.text, textAlign: 'right', fontWeight: fw.bold, marginBottom: spacing.md, lineHeight: 36 },
    verseTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, fontStyle: 'italic', marginBottom: spacing.sm, lineHeight: 22 },
    verseRef: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.semibold },
    lessonBox: { backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: radius.xl, padding: spacing.xl, marginTop: spacing.xl, borderLeftWidth: 3, borderLeftColor: '#F59E0B' },
    lessonLabel: { fontSize: fs.sm, fontWeight: fw.bold, color: '#F59E0B', marginBottom: spacing.sm },
    lessonText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },
    navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    navBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.md },
    navBtnDisabled: { opacity: 0.3 },
    navBtnText: { fontSize: fs.sm, color: darkTheme.text, fontWeight: fw.semibold },
    nextBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: darkTheme.primary, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.full },
    nextBtnText: { fontSize: fs.sm, color: '#FFF', fontWeight: fw.bold },
});
