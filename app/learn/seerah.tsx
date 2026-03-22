import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface SeerahEvent {
    id: string;
    year: string;
    title: string;
    emoji: string;
    description: string;
    lessons: string[];
    period: 'mecquoise' | 'medinoise' | 'pre-revelation';
    isKey: boolean;
}

const SEERAH_EVENTS: SeerahEvent[] = [
    {
        id: '1', year: '570', title: 'Naissance du Prophète ﷺ', emoji: '⭐', period: 'pre-revelation', isKey: true,
        description: 'Muhammad ﷺ naît à La Mecque, dans la tribu des Quraysh. Son père Abdullah est déjà décédé. Il est confié à Halima Sa\'diyya pour l\'allaitement.',
        lessons: ['La providence divine guide les destinées', 'Les épreuves précoces forgent le caractère']
    },
    {
        id: '2', year: '576', title: 'Orphelin complet', emoji: '💔', period: 'pre-revelation', isKey: false,
        description: 'Sa mère Amina décède alors qu\'il a 6 ans. Il est pris en charge par son grand-père Abdul Muttalib, puis à 8 ans par son oncle Abu Talib.',
        lessons: ['Allah est le meilleur des protecteurs', 'La compassion envers les orphelins']
    },
    {
        id: '3', year: '595', title: 'Mariage avec Khadija', emoji: '💍', period: 'pre-revelation', isKey: true,
        description: 'À 25 ans, il épouse Khadija bint Khuwaylid, une femme d\'affaires respectée de 40 ans. Elle sera sa première et plus fidèle alliée.',
        lessons: ['Le respect mutuel fonde le mariage', 'La femme peut être le pilier de l\'homme']
    },
    {
        id: '4', year: '610', title: 'Première Révélation', emoji: '📖', period: 'mecquoise', isKey: true,
        description: 'Dans la grotte de Hira, l\'Ange Jibril (Gabriel) lui transmet les premiers versets du Coran : "Lis, au nom de ton Seigneur qui a créé" (96:1). Le début de la prophétie.',
        lessons: ['La quête de solitude spirituelle mène à la lumière', 'Le savoir est le fondement de la foi']
    },
    {
        id: '5', year: '613', title: 'Prédication publique', emoji: '📢', period: 'mecquoise', isKey: true,
        description: 'Après 3 ans de da\'wa secrète, le Prophète ﷺ reçoit l\'ordre de prêcher ouvertement. Les Quraysh commencent à persécuter les musulmans.',
        lessons: ['La vérité doit être proclamée malgré l\'adversité', 'La patience face à la persécution']
    },
    {
        id: '6', year: '615', title: 'Émigration en Abyssinie', emoji: '🚢', period: 'mecquoise', isKey: false,
        description: 'Face aux persécutions, un groupe de musulmans émigre en Abyssinie (Éthiopie) où le roi chrétien An-Najashi les protège.',
        lessons: ['Chercher refuge est légitime', 'La justice transcende les religions']
    },
    {
        id: '7', year: '619', title: 'L\'Année de la Tristesse', emoji: '😢', period: 'mecquoise', isKey: true,
        description: 'Khadija et Abu Talib décèdent la même année, privant le Prophète ﷺ de ses deux plus grands soutiens affectif et politique.',
        lessons: ['Les épreuves intensifient la relation avec Allah', 'Chaque perte porte une sagesse cachée']
    },
    {
        id: '8', year: '620', title: 'Isra & Mi\'raj', emoji: '🌌', period: 'mecquoise', isKey: true,
        description: 'Voyage nocturne de La Mecque à Jérusalem, puis ascension aux Sept Cieux. C\'est lors de ce voyage que les 5 prières quotidiennes sont prescrites.',
        lessons: ['La prière est l\'ascension du croyant', 'Allah récompense la patience par des miracles']
    },
    {
        id: '9', year: '622', title: 'L\'Hégire (Hijra)', emoji: '🐪', period: 'medinoise', isKey: true,
        description: 'Émigration vers Médine (Yathrib). Début du calendrier islamique. Le Prophète ﷺ établit la première communauté musulmane organisée.',
        lessons: ['Parfois il faut quitter sa zone de confort', 'La fraternité transcende les liens du sang']
    },
    {
        id: '10', year: '624', title: 'Bataille de Badr', emoji: '⚔️', period: 'medinoise', isKey: true,
        description: 'Première grande victoire militaire des musulmans (313 contre ~1000). Allah envoie des anges en renfort. Un tournant décisif.',
        lessons: ['La victoire vient d\'Allah, pas du nombre', 'La confiance en Allah face à l\'impossible']
    },
    {
        id: '11', year: '628', title: 'Traité de Hudaybiyya', emoji: '📜', period: 'medinoise', isKey: true,
        description: 'Traité de paix avec les Quraysh, apparemment défavorable. Le Coran le qualifie de "victoire éclatante" (48:1).',
        lessons: ['La diplomatie peut être plus forte que la guerre', 'La sagesse divine dépasse notre compréhension']
    },
    {
        id: '12', year: '630', title: 'Conquête de La Mecque', emoji: '🕋', period: 'medinoise', isKey: true,
        description: 'Entrée triomphale à La Mecque sans effusion de sang. Le Prophète ﷺ pardonne à ses anciens persécuteurs et purifie la Kaaba.',
        lessons: ['Le pardon est la plus grande victoire', 'La puissance s\'accompagne de miséricorde']
    },
    {
        id: '13', year: '632', title: 'Le Sermon d\'Adieu', emoji: '🤲', period: 'medinoise', isKey: true,
        description: 'Lors du pèlerinage d\'adieu, le Prophète ﷺ prononce son dernier sermon universel, rappelant l\'égalité, les droits et les obligations.',
        lessons: ['Tous les humains sont égaux devant Allah', 'La religion est complétée et la grâce est achevée']
    },
    {
        id: '14', year: '632', title: 'Décès du Prophète ﷺ', emoji: '🌹', period: 'medinoise', isKey: true,
        description: 'Le 12 Rabi al-Awwal, le Prophète ﷺ rejoint son Seigneur à Médine, à l\'âge de 63 ans. Abu Bakr est choisi comme premier calife.',
        lessons: ['Tout a une fin sauf la Face d\'Allah', 'Le message survit au messager']
    },
];

const PERIOD_COLORS = { 'pre-revelation': '#94A3B8', mecquoise: '#F59E0B', medinoise: '#10B981' };
const PERIOD_LABELS = { 'pre-revelation': 'Pré-Révélation', mecquoise: 'Période Mecquoise', medinoise: 'Période Médinoise' };

export default function SeerahScreen() {
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Seerah — Vie du Prophète ﷺ</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Legend */}
                <View style={styles.legendRow}>
                    {Object.entries(PERIOD_LABELS).map(([key, label]) => (
                        <View key={key} style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: PERIOD_COLORS[key as keyof typeof PERIOD_COLORS] }]} />
                            <Text style={styles.legendText}>{label}</Text>
                        </View>
                    ))}
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {SEERAH_EVENTS.map((event, idx) => {
                        const isExpanded = expandedId === event.id;
                        const color = PERIOD_COLORS[event.period];
                        return (
                            <View key={event.id} style={styles.timelineItem}>
                                {idx < SEERAH_EVENTS.length - 1 && (
                                    <View style={[styles.timelineLine, { backgroundColor: color + '30' }]} />
                                )}
                                <View style={styles.yearCol}>
                                    <Text style={[styles.yearText, { color }]}>{event.year}</Text>
                                </View>
                                <View style={[styles.dot, { backgroundColor: color, borderColor: event.isKey ? color : 'transparent' }]}>
                                    <Text style={styles.dotEmoji}>{event.emoji}</Text>
                                </View>
                                <TouchableOpacity
                                    style={[styles.eventCard, isExpanded && { borderColor: color + '40' }]}
                                    onPress={() => setExpandedId(isExpanded ? null : event.id)}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.eventTitle}>{event.title}</Text>
                                    {event.isKey && (
                                        <View style={[styles.keyBadge, { backgroundColor: color + '20' }]}>
                                            <Text style={[styles.keyText, { color }]}>Événement clé</Text>
                                        </View>
                                    )}
                                    {isExpanded && (
                                        <View style={styles.expandedContent}>
                                            <Text style={styles.eventDesc}>{event.description}</Text>
                                            <Text style={styles.lessonsTitle}>💡 Leçons</Text>
                                            {event.lessons.map((lesson, i) => (
                                                <View key={i} style={styles.lessonRow}>
                                                    <View style={[styles.lessonDot, { backgroundColor: color }]} />
                                                    <Text style={styles.lessonText}>{lesson}</Text>
                                                </View>
                                            ))}
                                        </View>
                                    )}
                                </TouchableOpacity>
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
    headerTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 120, paddingRight: spacing.xl },

    legendRow: { flexDirection: 'row', gap: spacing.lg, paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    legendDot: { width: 8, height: 8, borderRadius: 4 },
    legendText: { fontSize: 10, color: darkTheme.textMuted, fontWeight: fw.semibold },

    timelineItem: { flexDirection: 'row', alignItems: 'flex-start', paddingLeft: spacing.md, marginBottom: 2, position: 'relative' },
    timelineLine: { position: 'absolute', left: 68, top: 38, bottom: -2, width: 2 },
    yearCol: { width: 42, paddingTop: 12, alignItems: 'flex-end', marginRight: spacing.sm },
    yearText: { fontSize: 11, fontWeight: fw.extrabold },
    dot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm, marginTop: 8, borderWidth: 2, zIndex: 1 },
    dotEmoji: { fontSize: 14 },

    eventCard: { flex: 1, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.md, borderWidth: 1, borderColor: 'transparent', marginBottom: spacing.sm },
    eventTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 4 },
    keyBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginBottom: 4 },
    keyText: { fontSize: 9, fontWeight: fw.bold },

    expandedContent: { marginTop: spacing.sm, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
    eventDesc: { fontSize: fs.xs, color: darkTheme.textSecondary, lineHeight: 20, marginBottom: spacing.sm },
    lessonsTitle: { fontSize: fs.xs, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
    lessonDot: { width: 5, height: 5, borderRadius: 3 },
    lessonText: { fontSize: 11, color: darkTheme.textSecondary, flex: 1 },
});
