import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GraduationCap, Book, Headphones, History, ChevronRight, Droplets, Brain, Sparkles, CalendarCheck, Trophy, Sunrise, BookMarked, Languages, Award, BarChart3, HeartHandshake, Calendar, Heart, Scroll, Sun } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { PILLARS } from '../../constants/pillars-content';

export default function KnowledgeScreen() {
    const router = useRouter();

    const educationModules = [
        { id: 'stories', title: 'Histoires des Prophètes', subtitle: '25 prophètes du Coran', icon: '📖', gradient: ['#8B5CF6', '#7C3AED'] as const, route: '/stories' },
        { id: 'quiz', title: 'Quiz de Connaissances', subtitle: '60+ questions, 6 catégories', icon: '🧠', gradient: ['#EF4444', '#DC2626'] as const, route: '/quiz' },
    ];

    const modules = [
        { id: 'academy', title: 'Académie Arabe', subtitle: 'Apprenez l\'alphabet et la lecture', icon: GraduationCap, color: '#10B981', route: '/academy' },
        { id: 'hadith', title: 'Salle des Hadiths', subtitle: 'Sagesse prophétique', icon: Book, color: '#F59E0B', route: '/hadith' },
        { id: 'podcasts', title: 'Podcasts & Audio', subtitle: 'Seerah, Tafsir et rappels', icon: Headphones, color: '#6366F1', route: '/podcasts' },
        { id: 'history', title: 'Musée de l\'Histoire', subtitle: 'Chronologie de l\'Islam', icon: History, color: '#EC4899', route: '/history' },
        { id: 'tutorials', title: 'Guide de Prière', subtitle: 'Ablutions et Salat étape par étape', icon: Droplets, color: '#3B82F6', route: '/tutorials' },
        { id: 'names', title: '99 Noms d\'Allah', subtitle: 'Al-Asma Al-Husna', icon: Sparkles, color: '#8B5CF6', route: '/learn/names-of-allah' },
        { id: 'routine', title: 'Routine Quotidienne', subtitle: 'Planifiez votre journée islamique', icon: CalendarCheck, color: '#14B8A6', route: '/learn/daily-routine' },
        { id: 'challenges', title: 'Défis Spirituels', subtitle: '7 challenges à relever', icon: Trophy, color: '#F59E0B', route: '/community/challenges' },
        { id: 'adhkar', title: 'Adhkar Matin/Soir', subtitle: 'Invocations avec compteur', icon: Sunrise, color: '#F97316', route: '/learn/adhkar' },
        { id: 'tafsir', title: 'Tafsir Mini', subtitle: 'Exégèse des courtes sourates', icon: BookMarked, color: '#EF4444', route: '/quran/tafsir' },
        { id: 'vocab', title: 'Vocabulaire Islamique', subtitle: '20 termes essentiels', icon: Languages, color: '#0EA5E9', route: '/learn/islamic-vocab' },
        { id: 'badges', title: 'Badges & Succès', subtitle: '20 badges à débloquer', icon: Award, color: '#D97706', route: '/learn/badges' },
        { id: 'report', title: 'Rapport Hebdo', subtitle: 'Votre bilan spirituel', icon: BarChart3, color: '#0891B2', route: '/insights/weekly-report' },
        { id: 'duas-occasions', title: 'Duas par Occasion', subtitle: '10 situations de la vie', icon: HeartHandshake, color: '#EC4899', route: '/learn/duas-occasions' },
        { id: 'calendar', title: 'Calendrier Islamique', subtitle: 'Événements et fêtes', icon: Calendar, color: '#6366F1', route: '/learn/islamic-calendar' },
        { id: 'favorites', title: 'Mes Favoris', subtitle: 'Collection personnelle', icon: Heart, color: '#EF4444', route: '/learn/favorites' },
        { id: 'seerah', title: 'Seerah - Vie du Prophète', subtitle: 'Chronologie prophétique', icon: Scroll, color: '#D97706', route: '/learn/seerah' },
        { id: 'wisdom', title: 'Sagesse du Jour', subtitle: 'Citations et inspirations', icon: Sun, color: '#F97316', route: '/learn/daily-wisdom' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Savoir</Text>
                    <Text style={styles.headerSubtitle}>Enrichissez votre âme par la connaissance</Text>
                </View>

                {/* Featured — Prophets Stories */}
                <TouchableOpacity style={styles.featuredCard} activeOpacity={0.9} onPress={() => router.push('/stories' as any)}>
                    <LinearGradient colors={['#1E293B', '#334155']} style={styles.featuredGradient}>
                        <View style={styles.featuredContent}>
                            <View style={styles.featuredBadge}>
                                <Text style={styles.featuredBadgeText}>NOUVEAU</Text>
                            </View>
                            <Text style={styles.featuredTitle}>Les Histoires des Prophètes</Text>
                            <Text style={styles.featuredSubtitle}>Découvrez les récits inspirants des 25 prophètes du Coran.</Text>
                            <View style={styles.featuredButton}>
                                <Text style={styles.featuredButtonText}>Explorer</Text>
                                <ChevronRight size={16} color="#FFFFFF" />
                            </View>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* 5 Pillars */}
                <Text style={styles.sectionTitle}>🕌 Les 5 Piliers de l'Islam</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillarsScroll}>
                    {PILLARS.map((pillar) => (
                        <TouchableOpacity key={pillar.id} activeOpacity={0.8} onPress={() => router.push(`/learn/pillar/${pillar.id}` as any)}>
                            <LinearGradient colors={[...pillar.gradient]} style={styles.pillarCard}>
                                <Text style={styles.pillarEmoji}>{pillar.icon}</Text>
                                <Text style={styles.pillarTitleAr}>{pillar.titleAr}</Text>
                                <Text style={styles.pillarTitle}>{pillar.title.split('(')[0].trim()}</Text>
                                <Text style={styles.pillarTopics}>{pillar.topics.length} leçons • {pillar.quiz.length} quiz</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Education Modules */}
                <Text style={styles.sectionTitle}>🎓 Éducation</Text>
                <View style={styles.eduGrid}>
                    {educationModules.map((mod) => (
                        <TouchableOpacity key={mod.id} activeOpacity={0.8} onPress={() => router.push(mod.route as any)}>
                            <LinearGradient colors={[...mod.gradient]} style={styles.eduCard}>
                                <Text style={styles.eduIcon}>{mod.icon}</Text>
                                <Text style={styles.eduTitle}>{mod.title}</Text>
                                <Text style={styles.eduSub}>{mod.subtitle}</Text>
                                <ChevronRight size={16} color="rgba(255,255,255,0.7)" style={{ marginTop: 8 }} />
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Other Modules */}
                <Text style={styles.sectionTitle}>📚 Explorer</Text>
                <View style={styles.grid}>
                    {modules.map((module) => (
                        <TouchableOpacity key={module.id} style={styles.card} onPress={() => router.push(module.route as any)} activeOpacity={0.8}>
                            <View style={[styles.iconContainer, { backgroundColor: `${module.color}15` }]}>
                                <module.icon size={32} color={module.color} />
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{module.title}</Text>
                                <Text style={styles.cardSubtitle}>{module.subtitle}</Text>
                            </View>
                            <ChevronRight size={20} color={darkTheme.textDim} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Daily Wisdom */}
                <View style={styles.wisdomCard}>
                    <Text style={styles.wisdomIcon}>💡</Text>
                    <Text style={styles.wisdomText}>
                        "Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis."
                    </Text>
                    <Text style={styles.wisdomSource}>Rapporté par Muslim</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: darkTheme.background },
    scrollContent: { padding: spacing.xl, paddingBottom: 100 },
    header: { marginBottom: spacing['2xl'] },
    headerTitle: { fontSize: 32, fontWeight: fw.extrabold, color: darkTheme.text, marginBottom: 4 },
    headerSubtitle: { fontSize: fs.base, color: darkTheme.textSecondary },
    featuredCard: { height: 200, borderRadius: radius['2xl'], marginBottom: spacing['2xl'], overflow: 'hidden' },
    featuredGradient: { flex: 1, borderRadius: radius['2xl'], padding: spacing.xl, justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    featuredContent: { maxWidth: '80%' },
    featuredBadge: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, alignSelf: 'flex-start', marginBottom: spacing.md },
    featuredBadgeText: { color: '#10B981', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
    featuredTitle: { fontSize: fs['2xl'], fontWeight: fw.bold, color: '#FFF', marginBottom: spacing.sm },
    featuredSubtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, marginBottom: spacing.xl, lineHeight: 20 },
    featuredButton: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    featuredButtonText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.sm },
    sectionTitle: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.lg },
    // Pillars horizontal scroll
    pillarsScroll: { marginBottom: spacing['2xl'], marginHorizontal: -spacing.xl, paddingHorizontal: spacing.xl },
    pillarCard: { width: 150, height: 180, borderRadius: radius.xl, padding: spacing.lg, marginRight: spacing.md, alignItems: 'center', justifyContent: 'center' },
    pillarEmoji: { fontSize: 36, marginBottom: spacing.sm },
    pillarTitleAr: { fontSize: 20, fontWeight: fw.bold, color: '#FFF', marginBottom: 4 },
    pillarTitle: { fontSize: 11, color: 'rgba(255,255,255,0.8)', textAlign: 'center', fontWeight: fw.medium },
    pillarTopics: { fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: spacing.sm },
    // Education grid
    eduGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing['2xl'] },
    eduCard: { flex: 1, borderRadius: radius.xl, padding: spacing.xl, minWidth: 150 },
    eduIcon: { fontSize: 32, marginBottom: spacing.sm },
    eduTitle: { fontSize: fs.sm, fontWeight: fw.bold, color: '#FFF' },
    eduSub: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
    // Module cards
    grid: { gap: spacing.md, marginBottom: spacing['2xl'] },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.surface, padding: spacing.lg, borderRadius: radius.xl, borderWidth: 1, borderColor: darkTheme.border },
    iconContainer: { width: 56, height: 56, borderRadius: radius.lg, justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
    cardContent: { flex: 1 },
    cardTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 4 },
    cardSubtitle: { fontSize: fs.xs, color: darkTheme.textSecondary },
    // Wisdom
    wisdomCard: { backgroundColor: 'rgba(16,185,129,0.05)', padding: spacing.xl, borderRadius: radius['2xl'], alignItems: 'center', borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)' },
    wisdomIcon: { fontSize: 32, marginBottom: spacing.md },
    wisdomText: { fontSize: fs.base, color: '#10B981', textAlign: 'center', fontStyle: 'italic', lineHeight: 26, marginBottom: spacing.md },
    wisdomSource: { fontSize: fs.xs, color: '#059669', fontWeight: fw.semibold, textTransform: 'uppercase', letterSpacing: 1 },
});
