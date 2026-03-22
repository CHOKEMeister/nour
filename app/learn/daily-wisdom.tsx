import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Share2, RefreshCw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface Wisdom {
    id: string;
    arabic: string;
    translation: string;
    source: string;
    category: string;
    emoji: string;
}

const WISDOMS: Wisdom[] = [
    { id: '1', arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', translation: 'Certes, avec la difficulté vient la facilité.', source: 'Coran 94:6', category: 'Espoir', emoji: '🌅' },
    { id: '2', arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', translation: 'Et quiconque s\'en remet à Allah, Il lui suffit.', source: 'Coran 65:3', category: 'Confiance', emoji: '🤲' },
    { id: '3', arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', translation: 'Le meilleur d\'entre vous est celui qui apprend le Coran et l\'enseigne.', source: 'Bukhari', category: 'Savoir', emoji: '📖' },
    { id: '4', arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ', translation: 'Le croyant fort est meilleur et plus aimé d\'Allah que le croyant faible.', source: 'Muslim', category: 'Force', emoji: '💪' },
    { id: '5', arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ', translation: 'Les actes ne valent que par les intentions.', source: 'Bukhari & Muslim', category: 'Intention', emoji: '❤️' },
    { id: '6', arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ', translation: 'Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis.', source: 'Muslim', category: 'Savoir', emoji: '🎓' },
    { id: '7', arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ', translation: 'Ton sourire à ton frère est une aumône.', source: 'Tirmidhi', category: 'Bonté', emoji: '😊' },
    { id: '8', arabic: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ', translation: 'Ne désespérez pas de la miséricorde d\'Allah.', source: 'Coran 12:87', category: 'Espoir', emoji: '🌟' },
    { id: '9', arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ', translation: 'Aucun d\'entre vous ne croira pleinement tant qu\'il n\'aimera pas pour son frère ce qu\'il aime pour lui-même.', source: 'Bukhari & Muslim', category: 'Fraternité', emoji: '🤝' },
    { id: '10', arabic: 'ادْعُونِي أَسْتَجِبْ لَكُمْ', translation: 'Invoquez-Moi, Je vous exaucerai.', source: 'Coran 40:60', category: 'Dua', emoji: '🕌' },
    { id: '11', arabic: 'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', translation: 'Sois patient, car Allah ne laisse pas perdre la récompense de ceux qui font le bien.', source: 'Coran 11:115', category: 'Patience', emoji: '🌿' },
    { id: '12', arabic: 'الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ', translation: 'Ce monde est la prison du croyant et le paradis du mécréant.', source: 'Muslim', category: 'Sagesse', emoji: '🔮' },
    { id: '13', arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً', translation: 'Notre Seigneur, accorde-nous une belle part ici-bas et une belle part dans l\'Au-delà.', source: 'Coran 2:201', category: 'Dua', emoji: '✨' },
    { id: '14', arabic: 'اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ', translation: 'Cherchez secours dans la patience et la prière.', source: 'Coran 2:45', category: 'Patience', emoji: '🕋' },
];

export default function DailyWisdomScreen() {
    const router = useRouter();
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const todayWisdom = WISDOMS[dayOfYear % WISDOMS.length];
    const [currentIdx, setCurrentIdx] = useState(dayOfYear % WISDOMS.length);
    const currentWisdom = WISDOMS[currentIdx];

    const handleShare = async () => {
        try {
            await Share.share({
                message: `${currentWisdom.arabic}\n\n${currentWisdom.translation}\n\n— ${currentWisdom.source}\n\n📱 Via Nour App`,
            });
        } catch { }
    };

    const handleNext = () => {
        setCurrentIdx((currentIdx + 1) % WISDOMS.length);
    };

    const categories = useMemo(() => [...new Set(WISDOMS.map(w => w.category))], []);
    const [filterCat, setFilterCat] = useState<string | null>(null);
    const filteredWisdoms = filterCat ? WISDOMS.filter(w => w.category === filterCat) : WISDOMS;

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Sagesse du Jour</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {/* Hero Card */}
                    <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.heroCard}>
                        <View style={styles.heroLabelRow}>
                            <Text style={styles.heroLabel}>{currentWisdom.emoji} {currentWisdom.category}</Text>
                            <View style={styles.heroActions}>
                                <TouchableOpacity onPress={handleNext} style={styles.actionBtn}>
                                    <RefreshCw size={16} color={darkTheme.textMuted} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleShare} style={styles.actionBtn}>
                                    <Share2 size={16} color={darkTheme.textMuted} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <Text style={styles.heroArabic}>{currentWisdom.arabic}</Text>
                        <Text style={styles.heroTranslation}>{currentWisdom.translation}</Text>
                        <Text style={styles.heroSource}>— {currentWisdom.source}</Text>
                    </LinearGradient>

                    {/* Category Filter */}
                    <Text style={styles.sectionTitle}>Toutes les Sagesses</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
                        <TouchableOpacity style={[styles.filterChip, !filterCat && styles.filterActive]} onPress={() => setFilterCat(null)}>
                            <Text style={[styles.filterText, !filterCat && styles.filterActiveText]}>Tout</Text>
                        </TouchableOpacity>
                        {categories.map(cat => (
                            <TouchableOpacity key={cat} style={[styles.filterChip, filterCat === cat && styles.filterActive]} onPress={() => setFilterCat(filterCat === cat ? null : cat)}>
                                <Text style={[styles.filterText, filterCat === cat && styles.filterActiveText]}>{cat}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {filteredWisdoms.map(w => (
                        <View key={w.id} style={styles.wisdomCard}>
                            <Text style={styles.wisdomEmoji}>{w.emoji}</Text>
                            <View style={styles.wisdomContent}>
                                <Text style={styles.wisdomArabic} numberOfLines={1}>{w.arabic}</Text>
                                <Text style={styles.wisdomTranslation} numberOfLines={2}>{w.translation}</Text>
                                <Text style={styles.wisdomSource}>{w.source}</Text>
                            </View>
                        </View>
                    ))}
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

    heroCard: { borderRadius: radius['2xl'], padding: spacing.xl, marginBottom: spacing['2xl'], borderWidth: 1, borderColor: darkTheme.border },
    heroLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
    heroLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: darkTheme.primary },
    heroActions: { flexDirection: 'row', gap: spacing.sm },
    actionBtn: { width: 32, height: 32, borderRadius: 99, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    heroArabic: { fontSize: 26, color: darkTheme.text, textAlign: 'center', lineHeight: 46, marginBottom: spacing.lg },
    heroTranslation: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 24, fontStyle: 'italic', marginBottom: spacing.md },
    heroSource: { fontSize: fs.xs, color: darkTheme.textMuted, textAlign: 'center', fontWeight: fw.semibold },

    sectionTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md },
    filterScroll: { maxHeight: 36, marginBottom: spacing.lg },
    filterContent: { gap: spacing.sm },
    filterChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99, backgroundColor: darkTheme.glass },
    filterActive: { backgroundColor: darkTheme.primary },
    filterText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    filterActiveText: { color: '#FFF' },

    wisdomCard: { flexDirection: 'row', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, gap: spacing.md, alignItems: 'center' },
    wisdomEmoji: { fontSize: 24 },
    wisdomContent: { flex: 1 },
    wisdomArabic: { fontSize: 14, color: darkTheme.text, textAlign: 'right', marginBottom: 4 },
    wisdomTranslation: { fontSize: fs.xs, color: darkTheme.textSecondary, lineHeight: 18, marginBottom: 2 },
    wisdomSource: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },
});
