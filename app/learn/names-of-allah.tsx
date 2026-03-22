import React, { useState, useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, TextInput, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Search, Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { NAMES_OF_ALLAH, CATEGORIES, type NameOfAllah } from '../../constants/names-of-allah';

const { width } = Dimensions.get('window');

const CATEGORY_COLORS: Record<string, string> = {
    mercy: '#10B981',
    power: '#EF4444',
    knowledge: '#3B82F6',
    beauty: '#8B5CF6',
    provision: '#F59E0B',
    justice: '#EC4899',
    protection: '#06B6D4',
};

export default function NamesOfAllahScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [favorites, setFavorites] = useState<number[]>([]);

    const filteredNames = NAMES_OF_ALLAH.filter(n => {
        const matchesSearch = search === '' ||
            n.transliteration.toLowerCase().includes(search.toLowerCase()) ||
            n.meaning.toLowerCase().includes(search.toLowerCase()) ||
            n.arabic.includes(search);
        const matchesCategory = selectedCategory === 'all' || n.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleFavorite = (id: number) => {
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    };

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>99 Noms d'Allah</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Hero */}
                <View style={styles.hero}>
                    <Text style={styles.heroArabic}>ٱلْأَسْمَاءُ ٱلْحُسْنَىٰ</Text>
                    <Text style={styles.heroSubtitle}>Al-Asma Al-Husna</Text>
                </View>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <Search size={18} color={darkTheme.textMuted} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher un nom..."
                        placeholderTextColor={darkTheme.textMuted}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                {/* Categories */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll} contentContainerStyle={styles.categoriesContent}>
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat.id}
                            style={[styles.categoryChip, selectedCategory === cat.id && styles.categoryChipActive]}
                            onPress={() => setSelectedCategory(cat.id)}
                        >
                            <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                            <Text style={[styles.categoryText, selectedCategory === cat.id && styles.categoryTextActive]}>
                                {cat.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Count */}
                <Text style={styles.countText}>{filteredNames.length} nom{filteredNames.length > 1 ? 's' : ''}</Text>

                {/* Names Grid */}
                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {filteredNames.map(name => {
                        const isExpanded = expandedId === name.id;
                        const isFav = favorites.includes(name.id);
                        const catColor = CATEGORY_COLORS[name.category] || darkTheme.primary;

                        return (
                            <TouchableOpacity
                                key={name.id}
                                style={[styles.nameCard, isExpanded && { borderColor: catColor + '40' }]}
                                onPress={() => setExpandedId(isExpanded ? null : name.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.nameHeader}>
                                    <View style={[styles.numberBadge, { backgroundColor: catColor + '20' }]}>
                                        <Text style={[styles.numberText, { color: catColor }]}>{name.id}</Text>
                                    </View>
                                    <View style={styles.nameInfo}>
                                        <Text style={styles.nameArabic}>{name.arabic}</Text>
                                        <Text style={styles.nameTranslit}>{name.transliteration}</Text>
                                    </View>
                                    <TouchableOpacity onPress={() => toggleFavorite(name.id)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                                        <Heart size={18} color={isFav ? '#EF4444' : darkTheme.textMuted} fill={isFav ? '#EF4444' : 'none'} />
                                    </TouchableOpacity>
                                </View>

                                <Text style={[styles.nameMeaning, { color: catColor }]}>{name.meaning}</Text>

                                {isExpanded && (
                                    <View style={styles.expandedContent}>
                                        <View style={styles.descDivider} />
                                        <Text style={styles.nameDescription}>{name.description}</Text>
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
    hero: { alignItems: 'center', paddingVertical: spacing.md },
    heroArabic: { fontSize: 32, color: darkTheme.primary, marginBottom: 4 },
    heroSubtitle: { fontSize: fs.sm, color: darkTheme.textMuted, fontStyle: 'italic' },

    // Search
    searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, paddingHorizontal: spacing.lg, marginHorizontal: spacing.xl, marginBottom: spacing.md, gap: spacing.sm },
    searchInput: { flex: 1, height: 44, fontSize: fs.sm, color: darkTheme.text },

    // Categories
    categoriesScroll: { maxHeight: 46, marginBottom: spacing.md },
    categoriesContent: { paddingHorizontal: spacing.xl, gap: spacing.sm },
    categoryChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
    categoryChipActive: { backgroundColor: darkTheme.primaryBg, borderWidth: 1, borderColor: darkTheme.primary },
    categoryEmoji: { fontSize: 14 },
    categoryText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    categoryTextActive: { color: darkTheme.primary },

    countText: { fontSize: fs.xs, color: darkTheme.textMuted, textAlign: 'center', marginBottom: spacing.sm },

    // Scroll
    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Name Card
    nameCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    nameHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    numberBadge: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
    numberText: { fontSize: fs.sm, fontWeight: fw.extrabold },
    nameInfo: { flex: 1 },
    nameArabic: { fontSize: 20, color: darkTheme.text, lineHeight: 28 },
    nameTranslit: { fontSize: fs.sm, color: darkTheme.textMuted, fontStyle: 'italic' },
    nameMeaning: { fontSize: fs.sm, fontWeight: fw.semibold, marginTop: spacing.sm },

    // Expanded
    expandedContent: { marginTop: spacing.md },
    descDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: spacing.md },
    nameDescription: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },
});
