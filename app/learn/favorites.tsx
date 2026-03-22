import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Heart, Book, Sparkles, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

type FavCategory = 'all' | 'duas' | 'hadiths' | 'names' | 'verses';

interface FavItem {
    id: string;
    type: FavCategory;
    title: string;
    arabic: string;
    translation: string;
    source: string;
    savedAt: string;
}

// Mock saved favorites
const FAVORITES: FavItem[] = [
    { id: 'dua-1', type: 'duas', title: 'Protection du matin', arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ', translation: 'Au nom d\'Allah, rien sur terre ni dans le ciel ne peut nuire avec Son nom.', source: 'Abu Dawud', savedAt: '2 jours' },
    { id: 'hadith-1', type: 'hadiths', title: 'Intention', arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', translation: 'Les actes ne valent que par les intentions.', source: 'Bukhari & Muslim', savedAt: '5 jours' },
    { id: 'name-1', type: 'names', title: 'Ar-Rahman', arabic: 'ٱلرَّحْمَٰنُ', translation: 'Le Tout Miséricordieux — La miséricorde enveloppante qui embrasse toute la création.', source: '99 Noms d\'Allah', savedAt: '1 semaine' },
    { id: 'verse-1', type: 'verses', title: 'Ayat al-Kursi', arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', translation: 'Allah ! Il n\'y a de divinité que Lui, le Vivant, Celui qui subsiste par Lui-même.', source: 'Coran 2:255', savedAt: '3 jours' },
    { id: 'hadith-2', type: 'hadiths', title: 'Sourire', arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ', translation: 'Ton sourire à ton frère est une aumône.', source: 'Tirmidhi', savedAt: '1 semaine' },
    { id: 'dua-2', type: 'duas', title: 'Istikhara', arabic: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ', translation: 'Ô Allah, je Te consulte par Ta science et je Te demande la capacité par Ta puissance.', source: 'Bukhari', savedAt: '2 semaines' },
    { id: 'name-2', type: 'names', title: 'Al-Wadud', arabic: 'ٱلْوَدُودُ', translation: 'Le Tout Aimant — Celui dont l\'amour est actif et qui se manifeste envers Ses créatures.', source: '99 Noms d\'Allah', savedAt: '4 jours' },
    { id: 'verse-2', type: 'verses', title: 'Sourate Al-Ikhlas', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', translation: 'Dis : Il est Allah, l\'Unique.', source: 'Coran 112:1', savedAt: '6 jours' },
];

const TYPE_CONFIG: Record<FavCategory, { label: string; emoji: string; color: string }> = {
    all: { label: 'Tous', emoji: '📚', color: darkTheme.primary },
    duas: { label: 'Duas', emoji: '🤲', color: '#10B981' },
    hadiths: { label: 'Hadiths', emoji: '📖', color: '#F59E0B' },
    names: { label: 'Noms', emoji: '✨', color: '#8B5CF6' },
    verses: { label: 'Versets', emoji: '📜', color: '#3B82F6' },
};

export default function FavoritesScreen() {
    const router = useRouter();
    const [selectedType, setSelectedType] = useState<FavCategory>('all');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const filtered = selectedType === 'all' ? FAVORITES : FAVORITES.filter(f => f.type === selectedType);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Mes Favoris</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Stats */}
                <View style={styles.statsRow}>
                    <Heart size={20} color="#EF4444" />
                    <Text style={styles.statsText}>{FAVORITES.length} éléments sauvegardés</Text>
                </View>

                {/* Type Filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
                    {(Object.keys(TYPE_CONFIG) as FavCategory[]).map(type => {
                        const config = TYPE_CONFIG[type];
                        const isActive = selectedType === type;
                        const count = type === 'all' ? FAVORITES.length : FAVORITES.filter(f => f.type === type).length;
                        return (
                            <TouchableOpacity
                                key={type}
                                style={[styles.filterChip, isActive && { backgroundColor: config.color }]}
                                onPress={() => setSelectedType(type)}
                            >
                                <Text style={styles.filterEmoji}>{config.emoji}</Text>
                                <Text style={[styles.filterLabel, isActive && { color: '#FFF' }]}>{config.label}</Text>
                                <View style={[styles.filterCount, isActive && { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                    <Text style={[styles.filterCountText, isActive && { color: '#FFF' }]}>{count}</Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {filtered.map(item => {
                        const config = TYPE_CONFIG[item.type];
                        const isExpanded = expandedId === item.id;
                        return (
                            <TouchableOpacity
                                key={item.id}
                                style={[styles.favCard, isExpanded && { borderColor: config.color + '40' }]}
                                onPress={() => setExpandedId(isExpanded ? null : item.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.favHeader}>
                                    <View style={[styles.typeBadge, { backgroundColor: config.color + '20' }]}>
                                        <Text style={styles.typeEmoji}>{config.emoji}</Text>
                                    </View>
                                    <View style={styles.favInfo}>
                                        <Text style={styles.favTitle}>{item.title}</Text>
                                        <Text style={styles.favMeta}>{config.label} • Ajouté il y a {item.savedAt}</Text>
                                    </View>
                                    <Heart size={16} color="#EF4444" fill="#EF4444" />
                                </View>

                                <Text style={styles.favArabic} numberOfLines={isExpanded ? undefined : 1}>{item.arabic}</Text>

                                {isExpanded && (
                                    <View style={styles.favExpanded}>
                                        <Text style={styles.favTranslation}>{item.translation}</Text>
                                        <Text style={styles.favSource}>📚 {item.source}</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}

                    {filtered.length === 0 && (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyEmoji}>💫</Text>
                            <Text style={styles.emptyText}>Aucun favori dans cette catégorie.</Text>
                            <Text style={styles.emptyHint}>Ajoutez des favoris depuis les écrans Duas, Hadiths ou Noms d'Allah.</Text>
                        </View>
                    )}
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

    statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    statsText: { fontSize: fs.sm, color: darkTheme.textMuted },

    filterScroll: { maxHeight: 42, marginBottom: spacing.md },
    filterContent: { paddingHorizontal: spacing.xl, gap: spacing.sm },
    filterChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99, backgroundColor: darkTheme.glass },
    filterEmoji: { fontSize: 14 },
    filterLabel: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    filterCount: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 8 },
    filterCountText: { fontSize: 10, fontWeight: fw.bold, color: darkTheme.textMuted },

    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    favCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    favHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
    typeBadge: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    typeEmoji: { fontSize: 18 },
    favInfo: { flex: 1 },
    favTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text },
    favMeta: { fontSize: 10, color: darkTheme.textMuted, marginTop: 2 },
    favArabic: { fontSize: 18, color: darkTheme.text, textAlign: 'right', lineHeight: 32 },
    favExpanded: { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
    favTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
    favSource: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold, textAlign: 'right' },

    emptyState: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: spacing.md },
    emptyText: { fontSize: fs.base, color: darkTheme.text, fontWeight: fw.semibold, marginBottom: spacing.sm },
    emptyHint: { fontSize: fs.xs, color: darkTheme.textMuted, textAlign: 'center', paddingHorizontal: spacing.xl },
});
