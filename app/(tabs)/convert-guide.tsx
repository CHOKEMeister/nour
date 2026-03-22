import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Check, Lock, Star, Heart, BookOpen } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Lesson {
    id: string;
    title: string;
    titleArabic?: string;
    description: string;
    duration: string;
    icon: string;
    topics: string[];
    completed?: boolean;
}

interface Module {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: readonly [string, string];
    lessons: Lesson[];
}

const MODULES: Module[] = [
    {
        id: 'pillars',
        title: 'Les 5 Piliers',
        description: 'Les fondations de l\'Islam',
        icon: '🕌',
        color: ['#10B981', '#059669'] as const,
        lessons: [
            {
                id: 'shahada',
                title: 'La Chahada',
                titleArabic: 'الشهادة',
                description: 'La profession de foi, premier pilier',
                duration: '10 min',
                icon: '☪️',
                topics: ['Signification', 'Comment la prononcer', 'Son importance'],
            },
            {
                id: 'salat',
                title: 'La Prière (Salat)',
                titleArabic: 'الصلاة',
                description: 'Les 5 prières quotidiennes',
                duration: '20 min',
                icon: '🤲',
                topics: ['Les ablutions', 'Les mouvements', 'Ce qu\'il faut réciter'],
            },
            {
                id: 'zakat',
                title: 'L\'Aumône (Zakat)',
                titleArabic: 'الزكاة',
                description: 'La charité obligatoire',
                duration: '8 min',
                icon: '💰',
                topics: ['Qui doit payer', 'Comment calculer', 'À qui donner'],
            },
            {
                id: 'sawm',
                title: 'Le Jeûne (Sawm)',
                titleArabic: 'الصوم',
                description: 'Le jeûne du Ramadan',
                duration: '12 min',
                icon: '🌙',
                topics: ['Règles du jeûne', 'Ce qui l\'annule', 'Ses bienfaits'],
            },
            {
                id: 'hajj',
                title: 'Le Pèlerinage (Hajj)',
                titleArabic: 'الحج',
                description: 'Le voyage sacré à La Mecque',
                duration: '15 min',
                icon: '🕋',
                topics: ['Conditions', 'Les rites', 'La Omra'],
            },
        ],
    },
    {
        id: 'faith',
        title: 'Les 6 Piliers de la Foi',
        description: 'Ce en quoi on croit',
        icon: '💫',
        color: ['#8B5CF6', '#7C3AED'] as const,
        lessons: [
            {
                id: 'allah',
                title: 'Croire en Allah',
                description: 'L\'unicité de Dieu (Tawhid)',
                duration: '12 min',
                icon: '🌟',
                topics: ['Les noms d\'Allah', 'Ses attributs', 'Le Tawhid'],
            },
            {
                id: 'angels',
                title: 'Les Anges',
                titleArabic: 'الملائكة',
                description: 'Créatures de lumière',
                duration: '10 min',
                icon: '✨',
                topics: ['Jibril', 'Mikail', 'Les anges gardiens'],
            },
            {
                id: 'books',
                title: 'Les Livres Saints',
                description: 'Torah, Évangile, Psaumes, Coran',
                duration: '10 min',
                icon: '📖',
                topics: ['Le Coran', 'Les révélations précédentes'],
            },
            {
                id: 'prophets',
                title: 'Les Prophètes',
                titleArabic: 'الأنبياء',
                description: 'D\'Adam à Muhammad ﷺ',
                duration: '15 min',
                icon: '🌿',
                topics: ['Les 25 prophètes du Coran', 'Leur mission'],
            },
            {
                id: 'judgment',
                title: 'Le Jour du Jugement',
                titleArabic: 'يوم القيامة',
                description: 'La vie après la mort',
                duration: '12 min',
                icon: '⚖️',
                topics: ['Les signes', 'Le jugement', 'Paradis et Enfer'],
            },
            {
                id: 'qadr',
                title: 'Le Destin (Al-Qadr)',
                titleArabic: 'القدر',
                description: 'La prédestination divine',
                duration: '10 min',
                icon: '🔮',
                topics: ['Libre arbitre', 'Sagesse divine'],
            },
        ],
    },
    {
        id: 'daily',
        title: 'Vie Quotidienne',
        description: 'Vivre en tant que musulman',
        icon: '🏠',
        color: ['#F59E0B', '#D97706'] as const,
        lessons: [
            {
                id: 'halal',
                title: 'Halal et Haram',
                description: 'Ce qui est permis et interdit',
                duration: '15 min',
                icon: '✅',
                topics: ['Alimentation', 'Comportement', 'Transactions'],
            },
            {
                id: 'dhikr',
                title: 'Le Dhikr',
                titleArabic: 'الذكر',
                description: 'Se souvenir d\'Allah',
                duration: '10 min',
                icon: '📿',
                topics: ['Formules quotidiennes', 'Bienfaits', 'Moments propices'],
            },
            {
                id: 'family',
                title: 'La Famille en Islam',
                description: 'Mariage, enfants, parents',
                duration: '12 min',
                icon: '👨‍👩‍👧‍👦',
                topics: ['Le mariage', 'Droits des parents', 'Éducation'],
            },
            {
                id: 'community',
                title: 'La Communauté (Oumma)',
                description: 'Fraternité et solidarité',
                duration: '8 min',
                icon: '🤝',
                topics: ['La mosquée', 'L\'entraide', 'Les fêtes'],
            },
        ],
    },
    {
        id: 'arabic',
        title: 'Premiers Pas en Arabe',
        description: 'Pour mieux comprendre',
        icon: '🔤',
        color: ['#3B82F6', '#2563EB'] as const,
        lessons: [
            {
                id: 'alphabet',
                title: 'L\'Alphabet Arabe',
                description: '28 lettres à découvrir',
                duration: '20 min',
                icon: 'ا',
                topics: ['Les lettres', 'Prononciation', 'Écriture'],
            },
            {
                id: 'vocabulary',
                title: 'Vocabulaire Essentiel',
                description: 'Mots du quotidien',
                duration: '15 min',
                icon: '💬',
                topics: ['Salutations', 'Prière', 'Termes islamiques'],
            },
            {
                id: 'fatiha',
                title: 'Al-Fatiha',
                titleArabic: 'الفاتحة',
                description: 'La sourate d\'ouverture',
                duration: '25 min',
                icon: '📖',
                topics: ['Mot à mot', 'Prononciation', 'Signification'],
            },
        ],
    },
];

export default function ConvertGuideScreen() {
    const router = useRouter();
    const [expandedModule, setExpandedModule] = useState<string | null>('pillars');
    const [completedLessons, setCompletedLessons] = useState<string[]>([]);

    const toggleModule = (moduleId: string) => {
        setExpandedModule(expandedModule === moduleId ? null : moduleId);
    };

    const markComplete = (lessonId: string) => {
        if (completedLessons.includes(lessonId)) {
            setCompletedLessons(prev => prev.filter(id => id !== lessonId));
        } else {
            setCompletedLessons(prev => [...prev, lessonId]);
        }
    };

    const getTotalProgress = () => {
        const totalLessons = MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
        return Math.round((completedLessons.length / totalLessons) * 100);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <ChevronLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>📚 Guide du Nouveau Musulman</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Welcome Card */}
                <LinearGradient colors={['#10B981', '#059669']} style={styles.welcomeCard}>
                    <View style={styles.welcomeContent}>
                        <Text style={styles.welcomeEmoji}>✨</Text>
                        <View style={styles.welcomeText}>
                            <Text style={styles.welcomeTitle}>Bienvenue dans l'Islam!</Text>
                            <Text style={styles.welcomeSubtitle}>
                                Ce guide vous accompagnera dans vos premiers pas. Allez à votre rythme.
                            </Text>
                        </View>
                    </View>

                    <View style={styles.progressSection}>
                        <View style={styles.progressInfo}>
                            <Text style={styles.progressLabel}>Votre progression</Text>
                            <Text style={styles.progressValue}>{getTotalProgress()}%</Text>
                        </View>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${getTotalProgress()}%` }]} />
                        </View>
                    </View>
                </LinearGradient>

                {/* Modules */}
                <View style={styles.modulesSection}>
                    {MODULES.map(module => {
                        const isExpanded = expandedModule === module.id;
                        const completedCount = module.lessons.filter(l => completedLessons.includes(l.id)).length;

                        return (
                            <View key={module.id} style={styles.moduleContainer}>
                                <TouchableOpacity
                                    style={styles.moduleHeader}
                                    onPress={() => toggleModule(module.id)}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient colors={module.color} style={styles.moduleIcon}>
                                        <Text style={styles.moduleEmoji}>{module.icon}</Text>
                                    </LinearGradient>

                                    <View style={styles.moduleInfo}>
                                        <Text style={styles.moduleTitle}>{module.title}</Text>
                                        <Text style={styles.moduleDesc}>{module.description}</Text>
                                        <Text style={styles.moduleProgress}>
                                            {completedCount}/{module.lessons.length} leçons
                                        </Text>
                                    </View>

                                    <ChevronRight
                                        size={24}
                                        color="#64748B"
                                        style={{ transform: [{ rotate: isExpanded ? '90deg' : '0deg' }] }}
                                    />
                                </TouchableOpacity>

                                {isExpanded && (
                                    <View style={styles.lessonsContainer}>
                                        {module.lessons.map((lesson, index) => {
                                            const isCompleted = completedLessons.includes(lesson.id);

                                            return (
                                                <TouchableOpacity
                                                    key={lesson.id}
                                                    style={[styles.lessonCard, isCompleted && styles.lessonCompleted]}
                                                    onPress={() => markComplete(lesson.id)}
                                                >
                                                    <View style={styles.lessonLeft}>
                                                        <View style={[styles.lessonNumber, isCompleted && styles.lessonNumberCompleted]}>
                                                            {isCompleted ? (
                                                                <Check size={16} color="#FFFFFF" />
                                                            ) : (
                                                                <Text style={styles.lessonNumberText}>{index + 1}</Text>
                                                            )}
                                                        </View>

                                                        <View style={styles.lessonInfo}>
                                                            <View style={styles.lessonTitleRow}>
                                                                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                                                                {lesson.titleArabic && (
                                                                    <Text style={styles.lessonArabic}>{lesson.titleArabic}</Text>
                                                                )}
                                                            </View>
                                                            <Text style={styles.lessonDesc}>{lesson.description}</Text>
                                                            <View style={styles.lessonMeta}>
                                                                <Text style={styles.lessonDuration}>⏱️ {lesson.duration}</Text>
                                                                <View style={styles.lessonTopics}>
                                                                    {lesson.topics.slice(0, 2).map((topic, i) => (
                                                                        <Text key={i} style={styles.topicTag}>{topic}</Text>
                                                                    ))}
                                                                </View>
                                                            </View>
                                                        </View>
                                                    </View>

                                                    <Text style={styles.lessonIcon}>{lesson.icon}</Text>
                                                </TouchableOpacity>
                                            );
                                        })}
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>

                {/* Tips */}
                <View style={styles.tipsSection}>
                    <Text style={styles.sectionTitle}>💡 Conseils pour bien commencer</Text>

                    {[
                        { icon: '🤲', text: 'Apprenez Al-Fatiha en premier, c\'est essentiel pour la prière' },
                        { icon: '📿', text: 'Commencez par le Subhan\'Allah, Al Hamdulillah, Allahu Akbar' },
                        { icon: '🕌', text: 'Visitez votre mosquée locale, ils aident les nouveaux musulmans' },
                        { icon: '📖', text: 'Lisez le Coran avec traduction pour comprendre' },
                        { icon: '💚', text: 'Soyez patient avec vous-même, l\'apprentissage prend du temps' },
                    ].map((tip, index) => (
                        <View key={index} style={styles.tipCard}>
                            <Text style={styles.tipIcon}>{tip.icon}</Text>
                            <Text style={styles.tipText}>{tip.text}</Text>
                        </View>
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    welcomeCard: {
        marginHorizontal: 24,
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
    },
    welcomeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 20,
    },
    welcomeEmoji: {
        fontSize: 48,
    },
    welcomeText: {
        flex: 1,
    },
    welcomeTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    welcomeSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 20,
    },
    progressSection: {},
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
    },
    progressValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    progressBar: {
        height: 8,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 4,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
    },
    modulesSection: {
        paddingHorizontal: 24,
    },
    moduleContainer: {
        marginBottom: 16,
    },
    moduleHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        gap: 16,
    },
    moduleIcon: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    moduleEmoji: {
        fontSize: 28,
    },
    moduleInfo: {
        flex: 1,
    },
    moduleTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    moduleDesc: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    moduleProgress: {
        fontSize: 11,
        color: '#10B981',
        marginTop: 4,
        fontWeight: '600',
    },
    lessonsContainer: {
        marginTop: 12,
        gap: 8,
    },
    lessonCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#334155',
    },
    lessonCompleted: {
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: '#10B981',
    },
    lessonLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 12,
    },
    lessonNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#334155',
        justifyContent: 'center',
        alignItems: 'center',
    },
    lessonNumberCompleted: {
        backgroundColor: '#10B981',
    },
    lessonNumberText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    lessonInfo: {
        flex: 1,
    },
    lessonTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    lessonTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    lessonArabic: {
        fontSize: 14,
        color: '#10B981',
        fontFamily: 'serif',
    },
    lessonDesc: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    lessonMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginTop: 8,
    },
    lessonDuration: {
        fontSize: 11,
        color: '#64748B',
    },
    lessonTopics: {
        flexDirection: 'row',
        gap: 6,
    },
    topicTag: {
        fontSize: 10,
        color: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    lessonIcon: {
        fontSize: 24,
    },
    tipsSection: {
        paddingHorizontal: 24,
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
    },
    tipIcon: {
        fontSize: 24,
    },
    tipText: {
        flex: 1,
        fontSize: 14,
        color: '#FFFFFF',
        lineHeight: 20,
    },
});
