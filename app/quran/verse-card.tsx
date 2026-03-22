import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Share, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Share2, Heart, Palette, Type as TypeIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

const { width } = Dimensions.get('window');

interface VersePreset {
    id: string;
    surah: string;
    ayah: number;
    arabic: string;
    translation: string;
    reference: string;
}

const POPULAR_VERSES: VersePreset[] = [
    {
        id: '2-286',
        surah: 'Al-Baqara',
        ayah: 286,
        arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
        translation: 'Allah n\'impose à aucune âme une charge supérieure à sa capacité.',
        reference: 'Sourate Al-Baqara (2:286)',
    },
    {
        id: '94-5',
        surah: 'Ash-Sharh',
        ayah: 5,
        arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
        translation: 'Certes, avec la difficulté vient la facilité.',
        reference: 'Sourate Ash-Sharh (94:5)',
    },
    {
        id: '2-152',
        surah: 'Al-Baqara',
        ayah: 152,
        arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
        translation: 'Souvenez-vous de Moi, Je Me souviendrai de vous.',
        reference: 'Sourate Al-Baqara (2:152)',
    },
    {
        id: '3-139',
        surah: 'Al-Imran',
        ayah: 139,
        arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
        translation: 'Ne vous laissez pas abattre, ne vous affligez pas, car vous êtes les plus élevés si vous êtes croyants.',
        reference: 'Sourate Al-Imran (3:139)',
    },
    {
        id: '65-3',
        surah: 'At-Talaq',
        ayah: 3,
        arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
        translation: 'Et quiconque place sa confiance en Allah, Il lui suffit.',
        reference: 'Sourate At-Talaq (65:3)',
    },
    {
        id: '13-28',
        surah: 'Ar-Ra\'d',
        ayah: 28,
        arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
        translation: 'N\'est-ce pas par le rappel d\'Allah que se tranquillisent les cœurs ?',
        reference: 'Sourate Ar-Ra\'d (13:28)',
    },
];

interface CardTheme {
    id: string;
    name: string;
    gradient: string[];
    textColor: string;
    accentColor: string;
}

const CARD_THEMES: CardTheme[] = [
    { id: 'emerald', name: 'Émeraude', gradient: ['#065F46', '#047857', '#10B981'], textColor: '#FFF', accentColor: '#6EE7B7' },
    { id: 'midnight', name: 'Minuit', gradient: ['#0F172A', '#1E293B', '#334155'], textColor: '#FFF', accentColor: '#94A3B8' },
    { id: 'royal', name: 'Royal', gradient: ['#312E81', '#4338CA', '#6366F1'], textColor: '#FFF', accentColor: '#C7D2FE' },
    { id: 'sunset', name: 'Coucher', gradient: ['#7C2D12', '#C2410C', '#F59E0B'], textColor: '#FFF', accentColor: '#FDE68A' },
    { id: 'ocean', name: 'Océan', gradient: ['#0C4A6E', '#0369A1', '#38BDF8'], textColor: '#FFF', accentColor: '#BAE6FD' },
    { id: 'rose', name: 'Rose', gradient: ['#4C0519', '#BE123C', '#F43F5E'], textColor: '#FFF', accentColor: '#FECDD3' },
];

export default function VerseCardScreen() {
    const router = useRouter();
    const [selectedVerse, setSelectedVerse] = useState<VersePreset>(POPULAR_VERSES[0]);
    const [selectedTheme, setSelectedTheme] = useState<CardTheme>(CARD_THEMES[0]);
    const [favorites, setFavorites] = useState<string[]>([]);

    const toggleFavorite = (id: string) => {
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    };

    const shareVerse = async () => {
        try {
            await Share.share({
                message: `${selectedVerse.arabic}\n\n${selectedVerse.translation}\n\n— ${selectedVerse.reference}\n\n📱 Partagé via Nour`,
            });
        } catch (error) {
            console.error('Share error:', error);
        }
    };

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Cartes de Versets</Text>
                    <TouchableOpacity onPress={shareVerse} style={styles.shareBtn}>
                        <Share2 size={20} color={darkTheme.text} />
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {/* Card Preview */}
                    <LinearGradient colors={selectedTheme.gradient as [string, string, ...string[]]} style={styles.cardPreview}>
                        <View style={styles.cardDecoTop}>
                            <Text style={[styles.cardDecor, { color: selectedTheme.accentColor }]}>﷽</Text>
                        </View>

                        <Text style={[styles.cardArabic, { color: selectedTheme.textColor }]}>
                            {selectedVerse.arabic}
                        </Text>

                        <View style={[styles.cardDivider, { backgroundColor: selectedTheme.accentColor }]} />

                        <Text style={[styles.cardTranslation, { color: selectedTheme.accentColor }]}>
                            {selectedVerse.translation}
                        </Text>

                        <Text style={[styles.cardReference, { color: selectedTheme.accentColor }]}>
                            — {selectedVerse.reference}
                        </Text>

                        <View style={styles.cardBrand}>
                            <Text style={[styles.cardBrandText, { color: selectedTheme.accentColor }]}>☪ Nour</Text>
                        </View>
                    </LinearGradient>

                    {/* Action Buttons */}
                    <View style={styles.actionsRow}>
                        <TouchableOpacity style={styles.actionBtn} onPress={shareVerse}>
                            <Share2 size={18} color={darkTheme.primary} />
                            <Text style={styles.actionBtnText}>Partager</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.actionBtn, favorites.includes(selectedVerse.id) && styles.actionBtnFav]}
                            onPress={() => toggleFavorite(selectedVerse.id)}
                        >
                            <Heart size={18} color={favorites.includes(selectedVerse.id) ? '#EF4444' : darkTheme.textMuted} fill={favorites.includes(selectedVerse.id) ? '#EF4444' : 'none'} />
                            <Text style={[styles.actionBtnText, favorites.includes(selectedVerse.id) && { color: '#EF4444' }]}>Favori</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Theme Selector */}
                    <View style={styles.sectionHeader}>
                        <Palette size={18} color={darkTheme.primary} />
                        <Text style={styles.sectionTitle}>Thème</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.themesScroll}>
                        {CARD_THEMES.map(theme => (
                            <TouchableOpacity
                                key={theme.id}
                                onPress={() => setSelectedTheme(theme)}
                                style={[styles.themeBtn, selectedTheme.id === theme.id && styles.themeBtnActive]}
                            >
                                <LinearGradient colors={theme.gradient as [string, string, ...string[]]} style={styles.themePreview} />
                                <Text style={[styles.themeName, selectedTheme.id === theme.id && styles.themeNameActive]}>
                                    {theme.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Verse Selector */}
                    <View style={styles.sectionHeader}>
                        <TypeIcon size={18} color={darkTheme.primary} />
                        <Text style={styles.sectionTitle}>Verset</Text>
                    </View>
                    {POPULAR_VERSES.map(verse => {
                        const isSelected = selectedVerse.id === verse.id;
                        return (
                            <TouchableOpacity
                                key={verse.id}
                                style={[styles.verseChoice, isSelected && styles.verseChoiceSelected]}
                                onPress={() => setSelectedVerse(verse)}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.verseChoiceArabic}>{verse.arabic}</Text>
                                <Text style={styles.verseChoiceTranslation}>{verse.translation}</Text>
                                <Text style={styles.verseChoiceRef}>{verse.reference}</Text>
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
    shareBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Card Preview
    cardPreview: { borderRadius: radius.xl + 4, padding: spacing.xl, marginBottom: spacing.lg, minHeight: 280, justifyContent: 'center', alignItems: 'center' },
    cardDecoTop: { marginBottom: spacing.lg },
    cardDecor: { fontSize: 28, opacity: 0.6 },
    cardArabic: { fontSize: 26, textAlign: 'center', lineHeight: 44, marginBottom: spacing.lg, fontFamily: 'System' },
    cardDivider: { width: 60, height: 2, borderRadius: 1, opacity: 0.4, marginBottom: spacing.lg },
    cardTranslation: { fontSize: fs.base, textAlign: 'center', lineHeight: 24, fontStyle: 'italic', opacity: 0.85, marginBottom: spacing.md },
    cardReference: { fontSize: fs.sm, opacity: 0.6, marginBottom: spacing.lg },
    cardBrand: { position: 'absolute', bottom: 12, right: 16 },
    cardBrandText: { fontSize: 10, opacity: 0.4, fontWeight: fw.bold },

    // Actions
    actionsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
    actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingVertical: spacing.md },
    actionBtnFav: { backgroundColor: 'rgba(239,68,68,0.1)' },
    actionBtnText: { fontSize: fs.sm, fontWeight: fw.semibold, color: darkTheme.textMuted },

    // Theme Selector
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
    sectionTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    themesScroll: { marginBottom: spacing.xl },
    themeBtn: { alignItems: 'center', marginRight: spacing.md, borderWidth: 2, borderColor: 'transparent', borderRadius: radius.lg + 4, padding: 3 },
    themeBtnActive: { borderColor: darkTheme.primary },
    themePreview: { width: 56, height: 56, borderRadius: radius.lg },
    themeName: { fontSize: 10, color: darkTheme.textMuted, marginTop: 4, fontWeight: fw.semibold },
    themeNameActive: { color: darkTheme.primary },

    // Verse Selector
    verseChoice: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent' },
    verseChoiceSelected: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    verseChoiceArabic: { fontSize: 18, color: darkTheme.text, textAlign: 'right', lineHeight: 32, marginBottom: spacing.sm },
    verseChoiceTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, fontStyle: 'italic', lineHeight: 20, marginBottom: spacing.sm },
    verseChoiceRef: { fontSize: fs.xs, color: darkTheme.textMuted },
});
