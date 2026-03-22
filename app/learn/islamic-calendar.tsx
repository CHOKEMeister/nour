import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface IslamicEvent {
    id: string;
    name: string;
    nameAr: string;
    emoji: string;
    date: string;
    hijriDate: string;
    description: string;
    practices: string[];
    color: string;
    importance: 'majeur' | 'important' | 'recommandé';
}

const EVENTS: IslamicEvent[] = [
    {
        id: 'ramadan', name: 'Ramadan', nameAr: 'رمضان', emoji: '🌙',
        date: '1er Mars 2027 (estimé)', hijriDate: '1 Ramadan 1448',
        description: 'Le mois sacré du jeûne, de la prière, de la réflexion et de la communauté. Le Coran a été révélé durant ce mois béni.',
        practices: ['Jeûne du lever au coucher du soleil', 'Prières de Tarawih', 'Lecture complète du Coran', 'Aumône et charité', 'I\'tikaf dans les 10 derniers jours'],
        color: '#8B5CF6', importance: 'majeur',
    },
    {
        id: 'laylat-qadr', name: 'Laylat al-Qadr', nameAr: 'لَيْلَةُ ٱلْقَدْرِ', emoji: '✨',
        date: '27 Ramadan (estimé)', hijriDate: '27 Ramadan 1448',
        description: 'La Nuit du Destin, meilleure que mille mois. Les anges et l\'Esprit descendent avec la permission de leur Seigneur.',
        practices: ['Prière prolongée la nuit', 'Dua intensive', 'Lecture du Coran', 'Istighfar (demande de pardon)', 'Aumône généreuse'],
        color: '#FCD34D', importance: 'majeur',
    },
    {
        id: 'eid-fitr', name: 'Aïd al-Fitr', nameAr: 'عِيدُ ٱلْفِطْرِ', emoji: '🎉',
        date: '30 Mars 2027 (estimé)', hijriDate: '1 Shawwal 1448',
        description: 'La fête de la rupture du jeûne, célébrant la fin du Ramadan. Journée de gratitude, prière et partage.',
        practices: ['Prière de l\'Aïd', 'Zakat al-Fitr (aumône)', 'Visites familiales', 'Repas festif', 'Cadeaux aux enfants'],
        color: '#10B981', importance: 'majeur',
    },
    {
        id: 'dhul-hijja', name: '10 jours de Dhul Hijja', nameAr: 'ذُو ٱلْحِجَّةِ', emoji: '🕋',
        date: 'Juin 2027 (estimé)', hijriDate: '1-10 Dhul Hijja 1448',
        description: 'Les 10 meilleurs jours de l\'année selon le Prophète ﷺ. Les bonnes actions y sont plus aimées d\'Allah.',
        practices: ['Jeûne des 9 premiers jours', 'Takbirat al-Tashreeq', 'Augmenter le dhikr', 'Charité et bonnes actions', 'Jeûne du jour d\'Arafat (9e jour)'],
        color: '#D97706', importance: 'majeur',
    },
    {
        id: 'eid-adha', name: 'Aïd al-Adha', nameAr: 'عِيدُ ٱلْأَضْحَى', emoji: '🐑',
        date: '7 Juin 2027 (estimé)', hijriDate: '10 Dhul Hijja 1448',
        description: 'La fête du sacrifice, commémorant le sacrifice d\'Ibrahim (عليه السلام). Jour de fraternité et de partage.',
        practices: ['Prière de l\'Aïd', 'Sacrifice (Udhiya/Qurban)', 'Partager la viande (1/3 pauvre, 1/3 proches, 1/3 famille)', 'Takbirat', 'Visites familiales'],
        color: '#EF4444', importance: 'majeur',
    },
    {
        id: 'muharram', name: '1er Muharram (Nouvel An)', nameAr: 'ٱلْمُحَرَّم', emoji: '📅',
        date: 'Juillet 2027 (estimé)', hijriDate: '1 Muharram 1449',
        description: 'Le premier jour du calendrier hégirien. Muharram est un des quatre mois sacrés.',
        practices: ['Jeûne recommandé', 'Bonnes résolutions spirituelles', 'Réflexion sur l\'Hégire du Prophète ﷺ'],
        color: '#0EA5E9', importance: 'important',
    },
    {
        id: 'ashura', name: 'Jour d\'Achoura', nameAr: 'عَاشُورَاء', emoji: '🤲',
        date: '10 Muharram', hijriDate: '10 Muharram 1449',
        description: 'Le 10e jour de Muharram, jour où Allah a sauvé Moussa (عليه السلام) et son peuple. Le Prophète ﷺ jeûnait ce jour.',
        practices: ['Jeûne du 9 et 10 Muharram', 'Aumône', 'Dua et dhikr'],
        color: '#6366F1', importance: 'important',
    },
    {
        id: 'mawlid', name: 'Mawlid an-Nabi', nameAr: 'ٱلْمَوْلِدُ ٱلنَّبَوِيّ', emoji: '🕌',
        date: '12 Rabi al-Awwal', hijriDate: '12 Rabi al-Awwal 1449',
        description: 'Commémoration de la naissance du Prophète Muhammad ﷺ. Occasion de rappeler sa Seerah et ses enseignements.',
        practices: ['Salat \'ala an-Nabi (prières sur le Prophète)', 'Étude de la Seerah', 'Rappels et conférences', 'Partage de repas'],
        color: '#14B8A6', importance: 'recommandé',
    },
    {
        id: 'isra-miraj', name: 'Isra & Mi\'raj', nameAr: 'ٱلْإِسْرَاءُ وَٱلْمِعْرَاجُ', emoji: '🌌',
        date: '27 Rajab', hijriDate: '27 Rajab 1449',
        description: 'Le voyage nocturne du Prophète ﷺ de la Mecque à Jérusalem, puis son ascension aux cieux.',
        practices: ['Prière et dhikr', 'Réflexion sur l\'importance de la Salat', 'Lecture de la Sourate Al-Isra'],
        color: '#EC4899', importance: 'recommandé',
    },
];

const IMPORTANCE_COLORS = { majeur: '#EF4444', important: '#F59E0B', recommandé: '#10B981' };

export default function IslamicCalendarScreen() {
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Calendrier Islamique</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {/* Timeline */}
                    <View style={styles.timeline}>
                        {EVENTS.map((event, idx) => {
                            const isExpanded = expandedId === event.id;
                            const importColor = IMPORTANCE_COLORS[event.importance];
                            return (
                                <View key={event.id} style={styles.timelineItem}>
                                    {/* Timeline line */}
                                    {idx < EVENTS.length - 1 && <View style={[styles.timelineLine, { backgroundColor: darkTheme.glass }]} />}

                                    {/* Dot */}
                                    <View style={[styles.timelineDot, { backgroundColor: event.color }]}>
                                        <Text style={styles.dotEmoji}>{event.emoji}</Text>
                                    </View>

                                    {/* Card */}
                                    <TouchableOpacity
                                        style={[styles.eventCard, isExpanded && { borderColor: event.color + '40' }]}
                                        onPress={() => setExpandedId(isExpanded ? null : event.id)}
                                        activeOpacity={0.8}
                                    >
                                        <View style={styles.eventHeaderRow}>
                                            <View style={styles.eventTitleBlock}>
                                                <Text style={styles.eventName}>{event.name}</Text>
                                                <Text style={styles.eventNameAr}>{event.nameAr}</Text>
                                            </View>
                                            <View style={[styles.importBadge, { backgroundColor: importColor + '20' }]}>
                                                <Text style={[styles.importText, { color: importColor }]}>{event.importance}</Text>
                                            </View>
                                        </View>

                                        <Text style={styles.eventDate}>📅 {event.hijriDate} • {event.date}</Text>

                                        {isExpanded && (
                                            <View style={styles.expandedContent}>
                                                <Text style={styles.eventDesc}>{event.description}</Text>
                                                <Text style={styles.practicesTitle}>✅ Pratiques recommandées</Text>
                                                {event.practices.map((p, i) => (
                                                    <View key={i} style={styles.practiceRow}>
                                                        <View style={[styles.practiceDot, { backgroundColor: event.color }]} />
                                                        <Text style={styles.practiceText}>{p}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                </View>
                            );
                        })}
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
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    timeline: { paddingLeft: 20 },
    timelineItem: { flexDirection: 'row', marginBottom: spacing.md, position: 'relative' },
    timelineLine: { position: 'absolute', left: 18, top: 40, bottom: -spacing.md, width: 2 },
    timelineDot: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md, zIndex: 1 },
    dotEmoji: { fontSize: 18 },

    eventCard: { flex: 1, backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, borderColor: 'transparent' },
    eventHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.sm },
    eventTitleBlock: {},
    eventName: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    eventNameAr: { fontSize: fs.sm, color: darkTheme.textMuted, marginTop: 2 },
    importBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    importText: { fontSize: 9, fontWeight: fw.bold, textTransform: 'uppercase' },
    eventDate: { fontSize: fs.xs, color: darkTheme.textSecondary },

    expandedContent: { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
    eventDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.md },
    practicesTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    practiceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 6 },
    practiceDot: { width: 6, height: 6, borderRadius: 3 },
    practiceText: { fontSize: fs.xs, color: darkTheme.textSecondary, flex: 1 },
});
