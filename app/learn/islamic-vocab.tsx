import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Volume2, ChevronRight, BookOpen } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface IslamicWord {
    id: number;
    arabic: string;
    transliteration: string;
    meaning: string;
    context: string;
    category: string;
    example?: string;
}

const ISLAMIC_WORDS: IslamicWord[] = [
    { id: 1, arabic: 'تَقْوَى', transliteration: 'Taqwa', meaning: 'Piété / Crainte d\'Allah', context: 'Conscience constante d\'Allah qui nous guide vers le bien et nous éloigne du mal.', category: 'Spiritualité', example: '"Prenez vos provisions, la meilleure provision est la taqwa." (2:197)' },
    { id: 2, arabic: 'تَوَكُّل', transliteration: 'Tawakkul', meaning: 'Confiance en Allah', context: 'S\'en remettre entièrement à Allah après avoir fait tous les efforts possibles.', category: 'Spiritualité', example: '"Attache ton chameau, puis place ta confiance en Allah." (Tirmidhi)' },
    { id: 3, arabic: 'إِحْسَان', transliteration: 'Ihsane', meaning: 'Excellence / Perfection', context: 'Adorer Allah comme si tu Le voyais, car même si tu ne Le vois pas, Lui te voit.', category: 'Adoration', example: 'Le 3e niveau de la foi après l\'Islam et l\'Iman.' },
    { id: 4, arabic: 'صَبْر', transliteration: 'Sabr', meaning: 'Patience', context: 'Endurance face aux épreuves, persévérance dans l\'obéissance, abstention du péché.', category: 'Caractère', example: '"Allah est avec les patients." (2:153)' },
    { id: 5, arabic: 'شُكْر', transliteration: 'Shukr', meaning: 'Gratitude', context: 'Reconnaissance envers Allah par le cœur, la langue et les actes.', category: 'Caractère', example: '"Si vous êtes reconnaissants, J\'augmenterai Mes bienfaits." (14:7)' },
    { id: 6, arabic: 'تَوْبَة', transliteration: 'Tawba', meaning: 'Repentir', context: 'Retourner à Allah avec sincérité après un péché, avec la ferme intention de ne pas y revenir.', category: 'Spiritualité', example: '"Allah aime ceux qui se repentent et ceux qui se purifient." (2:222)' },
    { id: 7, arabic: 'نِيَّة', transliteration: 'Niyya', meaning: 'Intention', context: 'L\'intention du cœur qui détermine la valeur de chaque acte devant Allah.', category: 'Adoration', example: '"Les actes ne valent que par leurs intentions." (Bukhari & Muslim)' },
    { id: 8, arabic: 'بَرَكَة', transliteration: 'Baraka', meaning: 'Bénédiction', context: 'La croissance et l\'augmentation du bien qu\'Allah place dans les choses.', category: 'Spiritualité', example: 'On recherche la baraka dans le temps, l\'argent, la nourriture, le savoir.' },
    { id: 9, arabic: 'حُسْن الظَّنّ', transliteration: 'Husn adh-dhann', meaning: 'Bonne opinion', context: 'Penser du bien d\'Allah et des gens. Fondamental dans les relations.', category: 'Caractère', example: '"Je suis auprès de l\'opinion que Mon serviteur a de Moi." (Bukhari)' },
    { id: 10, arabic: 'إِسْتِغْفَار', transliteration: 'Istighfar', meaning: 'Demande de pardon', context: 'Formule "Astaghfirullah" — demander le pardon d\'Allah régulièrement.', category: 'Adoration', example: 'Le Prophète ﷺ faisait istighfar plus de 70 fois par jour.' },
    { id: 11, arabic: 'رِزْق', transliteration: 'Rizq', meaning: 'Subsistance / Provision', context: 'Tout ce qu\'Allah accorde : nourriture, argent, santé, savoir, famille.', category: 'Croyance', example: '"Il n\'y a point de bête sur terre dont la subsistance n\'incombe à Allah." (11:6)' },
    { id: 12, arabic: 'قَدَر', transliteration: 'Qadar', meaning: 'Destin / Prédestination', context: 'Croire que tout est décrété par Allah, le bien comme le mal apparent.', category: 'Croyance', example: '6e pilier de la foi (Iman).' },
    { id: 13, arabic: 'خُشُوع', transliteration: 'Khushu\'', meaning: 'Humilité / Concentration', context: 'La sérénité et la concentration du cœur, notamment pendant la prière.', category: 'Adoration', example: '"Bienheureux sont les croyants qui sont humbles dans leur prière." (23:1-2)' },
    { id: 14, arabic: 'زُهْد', transliteration: 'Zuhd', meaning: 'Détachement / Ascétisme', context: 'Ne pas s\'attacher aux biens de ce monde, tout en vivant normalement.', category: 'Spiritualité', example: '"Sois dans ce monde comme un étranger ou un voyageur." (Bukhari)' },
    { id: 15, arabic: 'عِلْم', transliteration: '\'Ilm', meaning: 'Savoir / Connaissance', context: 'La quête du savoir est une obligation pour chaque musulman.', category: 'Croyance', example: '"Chercher la connaissance est une obligation pour chaque musulman." (Ibn Majah)' },
    { id: 16, arabic: 'حَيَاء', transliteration: 'Haya\'', meaning: 'Pudeur / Modestie', context: 'Qualité qui empêche de faire le mal et pousse vers le bien.', category: 'Caractère', example: '"La pudeur ne produit que du bien." (Bukhari & Muslim)' },
    { id: 17, arabic: 'يَقِين', transliteration: 'Yaqin', meaning: 'Certitude', context: 'Le plus haut degré de foi — l\'absence totale de doute en Allah.', category: 'Croyance', example: '"Et adorez votre Seigneur jusqu\'à ce que vienne la certitude." (15:99)' },
    { id: 18, arabic: 'أَمَانَة', transliteration: 'Amana', meaning: 'Confiance / Dépôt', context: 'Responsabilité confiée par Allah à l\'homme. Inclut la foi, le corps, le temps.', category: 'Caractère', example: '"Le signe de l\'hypocrite : quand on lui confie un dépôt, il trahit." (Bukhari)' },
    { id: 19, arabic: 'فِتْنَة', transliteration: 'Fitna', meaning: 'Épreuve / Tentation', context: 'Tout ce qui met à l\'épreuve la foi : richesse, pouvoir, enfants, discorde.', category: 'Croyance', example: '"Vos biens et vos enfants sont une fitna." (64:15)' },
    { id: 20, arabic: 'تَزْكِية', transliteration: 'Tazkiya', meaning: 'Purification de l\'âme', context: 'Processus de purification intérieure par les bonnes actions et l\'abandon des péchés.', category: 'Spiritualité', example: '"A réussi celui qui purifie son âme." (91:9)' },
];

const CATEGORIES = ['Tous', 'Spiritualité', 'Caractère', 'Adoration', 'Croyance'];

export default function IslamicVocabScreen() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('Tous');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [wordOfDay, setWordOfDay] = useState<IslamicWord>(ISLAMIC_WORDS[0]);

    useEffect(() => {
        // Simple daily rotation based on day of year
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        setWordOfDay(ISLAMIC_WORDS[dayOfYear % ISLAMIC_WORDS.length]);
    }, []);

    const filteredWords = ISLAMIC_WORDS.filter(w =>
        selectedCategory === 'Tous' || w.category === selectedCategory
    );

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Vocabulaire Islamique</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {/* Word of the Day */}
                    <LinearGradient colors={['#065F46', '#047857'] as [string, string]} style={styles.wodCard}>
                        <Text style={styles.wodLabel}>📌 Mot du jour</Text>
                        <Text style={styles.wodArabic}>{wordOfDay.arabic}</Text>
                        <Text style={styles.wodTranslit}>{wordOfDay.transliteration}</Text>
                        <Text style={styles.wodMeaning}>{wordOfDay.meaning}</Text>
                        <Text style={styles.wodContext}>{wordOfDay.context}</Text>
                    </LinearGradient>

                    {/* Categories */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
                        {CATEGORIES.map(cat => (
                            <TouchableOpacity
                                key={cat}
                                style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                                onPress={() => setSelectedCategory(cat)}
                            >
                                <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>{cat}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <Text style={styles.countText}>{filteredWords.length} terme{filteredWords.length > 1 ? 's' : ''}</Text>

                    {/* Words */}
                    {filteredWords.map(word => {
                        const isExpanded = expandedId === word.id;
                        return (
                            <TouchableOpacity
                                key={word.id}
                                style={[styles.wordCard, isExpanded && styles.wordCardExpanded]}
                                onPress={() => setExpandedId(isExpanded ? null : word.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.wordHeader}>
                                    <View style={styles.wordArabicBox}>
                                        <Text style={styles.wordArabic}>{word.arabic}</Text>
                                    </View>
                                    <View style={styles.wordInfo}>
                                        <Text style={styles.wordTranslit}>{word.transliteration}</Text>
                                        <Text style={styles.wordMeaning}>{word.meaning}</Text>
                                    </View>
                                    {isExpanded
                                        ? <ChevronRight size={16} color={darkTheme.primary} />
                                        : <ChevronRight size={16} color={darkTheme.textMuted} />
                                    }
                                </View>

                                {isExpanded && (
                                    <View style={styles.wordExpanded}>
                                        <View style={styles.wordDivider} />
                                        <Text style={styles.wordContext}>{word.context}</Text>
                                        {word.example && (
                                            <View style={styles.exampleBox}>
                                                <BookOpen size={12} color="#F59E0B" />
                                                <Text style={styles.exampleText}>{word.example}</Text>
                                            </View>
                                        )}
                                        <View style={styles.catBadge}>
                                            <Text style={styles.catBadgeText}>{word.category}</Text>
                                        </View>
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

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Word of Day
    wodCard: { borderRadius: radius.xl + 4, padding: spacing.xl, marginBottom: spacing.xl, alignItems: 'center' },
    wodLabel: { fontSize: fs.xs, fontWeight: fw.bold, color: '#6EE7B7', letterSpacing: 1, marginBottom: spacing.md },
    wodArabic: { fontSize: 36, color: '#FFF', marginBottom: 4 },
    wodTranslit: { fontSize: fs.base, color: '#6EE7B7', fontStyle: 'italic', fontWeight: fw.semibold, marginBottom: 4 },
    wodMeaning: { fontSize: fs.lg, fontWeight: fw.bold, color: '#FFF', marginBottom: spacing.sm },
    wodContext: { fontSize: fs.sm, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 22 },

    // Categories
    catScroll: { maxHeight: 42, marginBottom: spacing.md },
    catContent: { gap: spacing.sm },
    catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, backgroundColor: darkTheme.glass },
    catChipActive: { backgroundColor: darkTheme.primary },
    catText: { fontSize: fs.xs, fontWeight: fw.semibold, color: darkTheme.textMuted },
    catTextActive: { color: '#FFF' },

    countText: { fontSize: fs.xs, color: darkTheme.textMuted, marginBottom: spacing.md },

    // Word Card
    wordCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent' },
    wordCardExpanded: { borderColor: 'rgba(16,185,129,0.3)' },
    wordHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    wordArabicBox: { backgroundColor: darkTheme.primaryBg, width: 52, height: 52, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
    wordArabic: { fontSize: 18, color: darkTheme.primary },
    wordInfo: { flex: 1 },
    wordTranslit: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    wordMeaning: { fontSize: fs.sm, color: darkTheme.textMuted },

    // Expanded
    wordExpanded: { marginTop: spacing.md },
    wordDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: spacing.md },
    wordContext: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
    exampleBox: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: radius.lg, padding: spacing.sm, marginBottom: spacing.sm },
    exampleText: { flex: 1, fontSize: fs.xs, color: '#F59E0B', lineHeight: 18, fontStyle: 'italic' },
    catBadge: { alignSelf: 'flex-start', backgroundColor: darkTheme.glass, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    catBadgeText: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },
});
