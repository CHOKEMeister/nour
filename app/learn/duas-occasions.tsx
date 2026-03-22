import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface DuaOccasion {
    id: string;
    title: string;
    emoji: string;
    color: string;
    duas: { arabic: string; transliteration: string; translation: string; source: string }[];
}

const OCCASIONS: DuaOccasion[] = [
    {
        id: 'morning', title: 'Au réveil', emoji: '🌅', color: '#F97316',
        duas: [
            { arabic: 'الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', transliteration: 'Al-hamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur', translation: 'Louange à Allah qui nous a rendu la vie après nous avoir donné la mort. Et c\'est vers Lui que sera la résurrection.', source: 'Bukhari' },
        ],
    },
    {
        id: 'sleep', title: 'Avant de dormir', emoji: '🌙', color: '#6366F1',
        duas: [
            { arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', transliteration: 'Bismika Allahumma amutu wa ahya', translation: 'C\'est en Ton nom, ô Allah, que je meurs et que je vis.', source: 'Bukhari' },
            { arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ', transliteration: 'Allahumma qini \'adhabaka yawma tab\'athu \'ibadak', translation: 'Ô Allah, protège-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs.', source: 'Abu Dawud' },
        ],
    },
    {
        id: 'food', title: 'Avant & après manger', emoji: '🍽️', color: '#10B981',
        duas: [
            { arabic: 'بِسْمِ اللَّهِ', transliteration: 'Bismillah', translation: 'Au nom d\'Allah. (Avant de manger)', source: 'Tirmidhi' },
            { arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', transliteration: 'Al-hamdu lillahil-ladhi at\'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah', translation: 'Louange à Allah qui m\'a nourri de cela et m\'a accordé cette subsistance sans effort ni force de ma part.', source: 'Tirmidhi' },
        ],
    },
    {
        id: 'travel', title: 'En voyage', emoji: '✈️', color: '#3B82F6',
        duas: [
            { arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ', transliteration: 'Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila Rabbina lamunqalibun', translation: 'Gloire à Celui qui a mis ceci à notre service. Nous n\'aurions pas pu y parvenir par nous-mêmes. Et c\'est vers notre Seigneur que nous retournerons.', source: 'Coran 43:13-14' },
        ],
    },
    {
        id: 'rain', title: 'Quand il pleut', emoji: '🌧️', color: '#0EA5E9',
        duas: [
            { arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا', transliteration: 'Allahumma sayyiban nafi\'an', translation: 'Ô Allah, fais-en une pluie bénéfique.', source: 'Bukhari' },
        ],
    },
    {
        id: 'mosque', title: 'En entrant à la mosquée', emoji: '🕌', color: '#8B5CF6',
        duas: [
            { arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', transliteration: 'Allahumma-ftah li abwaba rahmatik', translation: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.', source: 'Muslim' },
        ],
    },
    {
        id: 'distress', title: 'En cas de détresse', emoji: '😰', color: '#EF4444',
        duas: [
            { arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', transliteration: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin', translation: 'Il n\'y a de divinité que Toi. Gloire et pureté à Toi. J\'ai été parmi les injustes.', source: 'Coran 21:87' },
            { arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', transliteration: 'Hasbunallahu wa ni\'mal-wakil', translation: 'Allah nous suffit et Il est le meilleur Garant.', source: 'Coran 3:173' },
        ],
    },
    {
        id: 'parents', title: 'Pour ses parents', emoji: '❤️', color: '#EC4899',
        duas: [
            { arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', transliteration: 'Rabbir-hamhuma kama rabbayani saghira', translation: 'Seigneur, fais-leur miséricorde comme ils m\'ont élevé tout petit.', source: 'Coran 17:24' },
        ],
    },
    {
        id: 'exam', title: 'Avant un examen', emoji: '📝', color: '#F59E0B',
        duas: [
            { arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي', transliteration: 'Rabbish-rahli sadri wa yassir li amri wahlul \'uqdatan min lisani yafqahu qawli', translation: 'Seigneur, ouvre-moi ma poitrine, facilite-moi ma tâche, et dénoue un nœud de ma langue afin qu\'ils comprennent mes paroles.', source: 'Coran 20:25-28' },
        ],
    },
    {
        id: 'newborn', title: 'Pour un nouveau-né', emoji: '👶', color: '#14B8A6',
        duas: [
            { arabic: 'بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ، وَشَكَرْتَ الْوَاهِبَ، وَبَلَغَ أَشُدَّهُ، وَرُزِقْتَ بِرَّهُ', transliteration: 'Barakallahu laka fil-mawhubi lak, wa shakarta al-wahib, wa balagha ashuddahu, wa ruziqta birrahu', translation: 'Qu\'Allah te bénisse dans ce qu\'Il t\'a donné, que tu remercies le Donateur, qu\'il atteigne l\'âge adulte et qu\'il soit pieux envers toi.', source: 'Nawawi' },
        ],
    },
];

export default function DuasOccasionsScreen() {
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [expandedDua, setExpandedDua] = useState<number | null>(null);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Duas par Occasion</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.subtitle}>
                        🤲 Trouvez la dua parfaite pour chaque moment de votre vie
                    </Text>

                    {OCCASIONS.map(occasion => {
                        const isExpanded = expandedId === occasion.id;
                        return (
                            <View key={occasion.id}>
                                <TouchableOpacity
                                    style={[styles.occasionCard, isExpanded && { borderColor: occasion.color + '50' }]}
                                    onPress={() => { setExpandedId(isExpanded ? null : occasion.id); setExpandedDua(null); }}
                                    activeOpacity={0.8}
                                >
                                    <View style={[styles.occasionEmoji, { backgroundColor: occasion.color + '20' }]}>
                                        <Text style={styles.emojiText}>{occasion.emoji}</Text>
                                    </View>
                                    <View style={styles.occasionInfo}>
                                        <Text style={styles.occasionTitle}>{occasion.title}</Text>
                                        <Text style={styles.occasionCount}>{occasion.duas.length} dua{occasion.duas.length > 1 ? 's' : ''}</Text>
                                    </View>
                                    <ChevronRight size={16} color={isExpanded ? occasion.color : darkTheme.textMuted} />
                                </TouchableOpacity>

                                {isExpanded && (
                                    <View style={styles.duasList}>
                                        {occasion.duas.map((dua, i) => (
                                            <TouchableOpacity
                                                key={i}
                                                style={styles.duaCard}
                                                onPress={() => setExpandedDua(expandedDua === i ? null : i)}
                                                activeOpacity={0.8}
                                            >
                                                <Text style={styles.duaArabic}>{dua.arabic}</Text>
                                                {expandedDua === i && (
                                                    <>
                                                        <Text style={styles.duaTranslit}>{dua.transliteration}</Text>
                                                        <Text style={styles.duaTranslation}>{dua.translation}</Text>
                                                        <View style={styles.sourceRow}>
                                                            <Text style={styles.sourceText}>📚 {dua.source}</Text>
                                                        </View>
                                                    </>
                                                )}
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                )}
                            </View>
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
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: 120 },
    subtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.xl },

    occasionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent', gap: spacing.md },
    occasionEmoji: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    emojiText: { fontSize: 22 },
    occasionInfo: { flex: 1 },
    occasionTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    occasionCount: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 2 },

    duasList: { paddingLeft: spacing.lg, marginBottom: spacing.md },
    duaCard: { backgroundColor: darkTheme.glass, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'rgba(16,185,129,0.1)' },
    duaArabic: { fontSize: 20, color: darkTheme.text, textAlign: 'right', lineHeight: 36, marginBottom: spacing.sm, fontFamily: 'System' },
    duaTranslit: { fontSize: fs.xs, color: darkTheme.primary, fontStyle: 'italic', marginBottom: spacing.sm },
    duaTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
    sourceRow: { alignItems: 'flex-end' },
    sourceText: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },
});
