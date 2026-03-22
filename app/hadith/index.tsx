import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Search, Filter, BookOpen, Star, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HADITHS, HADITH_CATEGORIES } from '../../lib/data/hadiths';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

export default function HadithScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Tous');
    const [expandedId, setExpandedId] = useState<number | null>(null);

    // Daily featured hadith (rotation based on day)
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const featuredHadith = HADITHS[dayOfYear % HADITHS.length];

    const filteredHadiths = HADITHS.filter(h =>
        (selectedCategory === 'Tous' || h.category === selectedCategory) &&
        (h.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            h.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
            h.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    );

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Salle des Hadiths</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Featured Hadith */}
                    <LinearGradient colors={['#065F46', '#047857'] as [string, string]} style={styles.featuredCard}>
                        <View style={styles.featuredHeaderRow}>
                            <Star size={18} color="#FCD34D" />
                            <Text style={styles.featuredLabel}>Hadith du jour</Text>
                        </View>
                        <Text style={styles.featuredText}>"{featuredHadith.text}"</Text>
                        <Text style={styles.featuredSource}>— {featuredHadith.source}</Text>
                        <View style={styles.featuredTags}>
                            {featuredHadith.tags.slice(0, 3).map(tag => (
                                <View key={tag} style={styles.tag}>
                                    <Text style={styles.tagText}>{tag}</Text>
                                </View>
                            ))}
                        </View>
                    </LinearGradient>

                    {/* Search */}
                    <View style={styles.searchContainer}>
                        <View style={styles.searchBar}>
                            <Search size={18} color={darkTheme.textMuted} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Rechercher par mot-clé..."
                                placeholderTextColor={darkTheme.textMuted}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>
                    </View>

                    {/* Categories */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
                        {HADITH_CATEGORIES.map(cat => (
                            <TouchableOpacity
                                key={cat}
                                style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                                onPress={() => setSelectedCategory(cat)}
                            >
                                <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>
                                    {cat}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Count */}
                    <Text style={styles.countText}>{filteredHadiths.length} hadith{filteredHadiths.length > 1 ? 's' : ''}</Text>

                    {/* Hadiths List */}
                    {filteredHadiths.map(hadith => {
                        const isExpanded = expandedId === hadith.id;
                        return (
                            <TouchableOpacity
                                key={hadith.id}
                                style={[styles.hadithCard, isExpanded && styles.hadithCardExpanded]}
                                onPress={() => setExpandedId(isExpanded ? null : hadith.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.hadithHeader}>
                                    <View style={styles.hadithNumBadge}>
                                        <Text style={styles.hadithNum}>{hadith.id}</Text>
                                    </View>
                                    <View style={styles.hadithInfo}>
                                        <Text style={styles.hadithCategory}>{hadith.category}</Text>
                                        <Text style={styles.hadithSource}>{hadith.source}</Text>
                                    </View>
                                    <ChevronRight size={16} color={isExpanded ? darkTheme.primary : darkTheme.textMuted} />
                                </View>

                                <Text style={[styles.hadithText, isExpanded && { color: darkTheme.text }]} numberOfLines={isExpanded ? undefined : 3}>
                                    "{hadith.text}"
                                </Text>

                                {isExpanded && (
                                    <View style={styles.hadithTags}>
                                        {hadith.tags.map(tag => (
                                            <View key={tag} style={styles.miniTag}>
                                                <Text style={styles.miniTagText}>{tag}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}

                    {filteredHadiths.length === 0 && (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyEmoji}>📜</Text>
                            <Text style={styles.emptyText}>Aucun hadith trouvé.</Text>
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

    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Featured
    featuredCard: { borderRadius: radius.xl + 4, padding: spacing.xl, marginBottom: spacing.xl },
    featuredHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
    featuredLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: '#6EE7B7', letterSpacing: 1 },
    featuredText: { fontSize: fs.base, color: '#FFF', lineHeight: 26, fontStyle: 'italic', marginBottom: spacing.md },
    featuredSource: { fontSize: fs.sm, color: '#6EE7B7', fontWeight: fw.semibold, marginBottom: spacing.md },
    featuredTags: { flexDirection: 'row', gap: spacing.sm },
    tag: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
    tagText: { fontSize: 10, color: '#FFF', fontWeight: fw.semibold },

    // Search
    searchContainer: { marginBottom: spacing.md },
    searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingHorizontal: spacing.lg, height: 44, gap: spacing.sm },
    searchInput: { flex: 1, color: darkTheme.text, fontSize: fs.sm },

    // Categories
    catScroll: { maxHeight: 40, marginBottom: spacing.md },
    catContent: { gap: spacing.sm },
    catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, backgroundColor: darkTheme.glass },
    catChipActive: { backgroundColor: darkTheme.primary },
    catText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    catTextActive: { color: '#FFF' },

    countText: { fontSize: fs.xs, color: darkTheme.textMuted, marginBottom: spacing.md },

    // Hadith Card
    hadithCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    hadithCardExpanded: { borderColor: 'rgba(16,185,129,0.3)' },
    hadithHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
    hadithNumBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: darkTheme.primaryBg, alignItems: 'center', justifyContent: 'center' },
    hadithNum: { fontSize: fs.xs, fontWeight: fw.extrabold, color: darkTheme.primary },
    hadithInfo: { flex: 1 },
    hadithCategory: { fontSize: fs.xs, fontWeight: fw.bold, color: darkTheme.primary },
    hadithSource: { fontSize: 10, color: darkTheme.textMuted },
    hadithText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, fontStyle: 'italic' },
    hadithTags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
    miniTag: { backgroundColor: darkTheme.primaryBg, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    miniTagText: { fontSize: 10, color: darkTheme.primary, fontWeight: fw.semibold },

    // Empty
    emptyState: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: spacing.md },
    emptyText: { fontSize: fs.sm, color: darkTheme.textMuted, fontStyle: 'italic' },
});
