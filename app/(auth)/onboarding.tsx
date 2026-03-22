import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    ScrollView,
    Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../stores/authStore';
import { profileService } from '../../lib/supabase/services';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

const { width } = Dimensions.get('window');

type SpiritualLevel = 'beginner' | 'intermediate' | 'advanced';
type AppMode = 'solo' | 'duo' | 'family';

interface OnboardingData {
    spiritualLevel: SpiritualLevel | null;
    isConvert: boolean | null;
    appMode: AppMode | null;
    goals: string[];
}

// ─── ASSESSMENT QUIZ ──────────────────────────────────────────
interface AssessmentQuestion {
    question: string;
    options: string[];
    correctIndex: number;
    difficulty: 1 | 2 | 3; // 1=basic, 2=intermediate, 3=advanced
}

const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
    {
        question: "Combien de prières obligatoires fait-on chaque jour ?",
        options: ["3", "4", "5", "7"],
        correctIndex: 2,
        difficulty: 1,
    },
    {
        question: "Quel est le premier pilier de l'Islam ?",
        options: ["La prière", "Le jeûne", "La shahada", "Le Hajj"],
        correctIndex: 2,
        difficulty: 1,
    },
    {
        question: "Que récite-t-on obligatoirement dans chaque rakat ?",
        options: ["Ayat al-Kursi", "Sourate Al-Fatiha", "Sourate Al-Ikhlas", "Le Tashahhud"],
        correctIndex: 1,
        difficulty: 2,
    },
    {
        question: "Combien de sourates contient le Coran ?",
        options: ["100", "114", "120", "124"],
        correctIndex: 1,
        difficulty: 2,
    },
    {
        question: "Que dit-on en position de sujud (prosternation) ?",
        options: ["Subhana Rabbiyal Azim", "Subhana Rabbiyal A'la", "Allahu Akbar", "Sami Allahu liman hamidah"],
        correctIndex: 1,
        difficulty: 2,
    },
    {
        question: "Combien de rakat a la prière de Maghrib ?",
        options: ["2", "3", "4", "5"],
        correctIndex: 1,
        difficulty: 3,
    },
    {
        question: "Quels sont les 4 mois sacrés en Islam ?",
        options: [
            "Ramadan, Shawwal, Rajab, Sha'ban",
            "Dhul Qi'da, Dhul Hijja, Muharram, Rajab",
            "Muharram, Safar, Rajab, Ramadan",
            "Rajab, Sha'ban, Ramadan, Shawwal",
        ],
        correctIndex: 1,
        difficulty: 3,
    },
];

// ─── STEPS ──────────────────────────────────────────
const STEPS = [
    { id: 'welcome', title: 'Bienvenue sur Nour ✨', subtitle: 'Votre compagnon spirituel quotidien' },
    { id: 'profile', title: 'Parlez-nous de vous', subtitle: 'Pour personnaliser votre expérience' },
    { id: 'assessment', title: 'Évaluons votre niveau 🧠', subtitle: 'Répondez à quelques questions rapides' },
    { id: 'result', title: 'Votre profil', subtitle: 'Voici votre niveau détecté' },
    { id: 'goals', title: 'Vos objectifs spirituels', subtitle: 'Que souhaitez-vous améliorer ?' },
    { id: 'mode', title: 'Comment pratiquer ?', subtitle: 'Choisissez votre mode' },
];

const GOALS = [
    { id: 'prayers', label: 'Prières à l\'heure', icon: '🕌' },
    { id: 'quran', label: 'Lire le Coran', icon: '📖' },
    { id: 'memorize', label: 'Mémoriser des sourates', icon: '🧠' },
    { id: 'arabic', label: 'Apprendre l\'arabe', icon: '🔤' },
    { id: 'duas', label: 'Apprendre des duas', icon: '🤲' },
    { id: 'knowledge', label: 'Approfondir mes connaissances', icon: '📚' },
    { id: 'prophets', label: 'Histoires des prophètes', icon: '🌟' },
    { id: 'fasting', label: 'Comprendre le jeûne', icon: '🌙' },
];

function calculateLevel(correctAnswers: boolean[]): SpiritualLevel {
    const score = correctAnswers.filter(Boolean).length;
    const total = correctAnswers.length;
    const pct = score / total;

    if (pct >= 0.7) return 'advanced';
    if (pct >= 0.4) return 'intermediate';
    return 'beginner';
}

const LEVEL_INFO: Record<SpiritualLevel, { emoji: string; label: string; color: string; description: string }> = {
    beginner: {
        emoji: '🌱',
        label: 'Débutant',
        color: '#10B981',
        description: 'Bienvenue dans votre parcours ! Nour va vous guider pas à pas avec des cours adaptés, des tutoriels visuels et un coach IA patient.',
    },
    intermediate: {
        emoji: '🌿',
        label: 'Intermédiaire',
        color: '#6366F1',
        description: 'Vous avez de bonnes bases ! Nour va vous aider à approfondir vos connaissances, perfectionner votre pratique et explorer de nouveaux sujets.',
    },
    advanced: {
        emoji: '🌳',
        label: 'Avancé',
        color: '#F59E0B',
        description: 'Mashallah ! Vous maîtrisez les fondamentaux. Nour vous propose du contenu avancé, des défis quotidiens et des parcours d\'approfondissement.',
    },
};

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [data, setData] = useState<OnboardingData>({
        spiritualLevel: null,
        isConvert: null,
        appMode: null,
        goals: [],
    });
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const user = useAuthStore(state => state.user);

    // Assessment state
    const [quizIndex, setQuizIndex] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
    const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (step > 0) {
            // Skip back over result to assessment
            if (STEPS[step].id === 'goals' && data.spiritualLevel) {
                setStep(step - 1); // Go to result
            } else {
                setStep(step - 1);
            }
        }
    };

    const handleComplete = async () => {
        if (!user || !data.spiritualLevel || !data.appMode || data.isConvert === null) return;
        setLoading(true);
        try {
            await profileService.completeOnboarding(user.id, {
                spiritualLevel: data.spiritualLevel,
                isConvert: data.isConvert,
                appMode: data.appMode,
            });
            router.replace('/(tabs)/dashboard');
        } catch (error) {
            console.error('Error completing onboarding:', error);
        }
        setLoading(false);
    };

    const handleQuizAnswer = (index: number) => {
        if (selectedQuizAnswer !== null) return;
        setSelectedQuizAnswer(index);

        const correct = index === ASSESSMENT_QUESTIONS[quizIndex].correctIndex;
        const newAnswers = [...quizAnswers, correct];
        setQuizAnswers(newAnswers);

        // Auto advance after delay
        setTimeout(() => {
            if (quizIndex + 1 < ASSESSMENT_QUESTIONS.length) {
                setQuizIndex(quizIndex + 1);
                setSelectedQuizAnswer(null);
            } else {
                // Quiz complete — calculate level
                const level = calculateLevel(newAnswers);
                setData(prev => ({ ...prev, spiritualLevel: level }));
                setStep(step + 1); // Go to result step
            }
        }, 800);
    };

    const canProceed = () => {
        switch (STEPS[step].id) {
            case 'welcome': return true;
            case 'profile': return data.isConvert !== null;
            case 'assessment': return false; // Quiz handles its own navigation
            case 'result': return data.spiritualLevel !== null;
            case 'goals': return data.goals.length > 0;
            case 'mode': return data.appMode !== null;
            default: return true;
        }
    };

    const toggleGoal = (goalId: string) => {
        setData(prev => ({
            ...prev,
            goals: prev.goals.includes(goalId)
                ? prev.goals.filter(g => g !== goalId)
                : [...prev.goals, goalId],
        }));
    };

    const renderStepContent = () => {
        switch (STEPS[step].id) {
            case 'welcome':
                return (
                    <View style={styles.welcomeContainer}>
                        <Text style={styles.welcomeEmoji}>🌙</Text>
                        <Text style={styles.welcomeText}>
                            Nour vous accompagne dans votre cheminement spirituel quotidien.
                        </Text>
                        <View style={styles.featureList}>
                            <FeatureItem icon="🕌" text="Suivi des 5 prières quotidiennes" />
                            <FeatureItem icon="📖" text="Lecture du Coran avec audio" />
                            <FeatureItem icon="🤲" text="Bibliothèque de Duas & Adhkar" />
                            <FeatureItem icon="🧠" text="Quiz & Histoires des Prophètes" />
                            <FeatureItem icon="🤖" text="Coach IA personnalisé" />
                            <FeatureItem icon="🏆" text="Système de progression & récompenses" />
                        </View>
                    </View>
                );

            case 'profile':
                return (
                    <View style={styles.optionsContainer}>
                        <Text style={styles.question}>Êtes-vous converti(e) à l'Islam ?</Text>
                        <TouchableOpacity
                            style={[styles.optionCard, data.isConvert === true && styles.optionSelected]}
                            onPress={() => setData({ ...data, isConvert: true })}
                        >
                            <Text style={styles.optionIcon}>✨</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.optionTitle, data.isConvert === true && styles.optionTitleSelected]}>
                                    Oui, je suis converti(e)
                                </Text>
                                <Text style={styles.optionSubtitle}>Contenu adapté avec guide pour nouveaux musulmans</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.optionCard, data.isConvert === false && styles.optionSelected]}
                            onPress={() => setData({ ...data, isConvert: false })}
                        >
                            <Text style={styles.optionIcon}>🌙</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.optionTitle, data.isConvert === false && styles.optionTitleSelected]}>
                                    Non, musulman(e) de naissance
                                </Text>
                                <Text style={styles.optionSubtitle}>Expérience classique</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                );

            case 'assessment': {
                const q = ASSESSMENT_QUESTIONS[quizIndex];
                const progress = (quizIndex / ASSESSMENT_QUESTIONS.length) * 100;
                return (
                    <View style={styles.assessmentContainer}>
                        {/* Progress */}
                        <View style={styles.quizProgressBar}>
                            <View style={[styles.quizProgressFill, { width: `${progress}%` }]} />
                        </View>
                        <Text style={styles.quizCounter}>
                            Question {quizIndex + 1}/{ASSESSMENT_QUESTIONS.length}
                        </Text>

                        <Text style={styles.quizQuestion}>{q.question}</Text>

                        <View style={styles.quizOptions}>
                            {q.options.map((opt, i) => {
                                const isSelected = selectedQuizAnswer === i;
                                const isCorrect = i === q.correctIndex;
                                const showResult = selectedQuizAnswer !== null;
                                return (
                                    <TouchableOpacity
                                        key={i}
                                        style={[
                                            styles.quizOption,
                                            showResult && isCorrect && styles.quizOptionCorrect,
                                            showResult && isSelected && !isCorrect && styles.quizOptionWrong,
                                        ]}
                                        onPress={() => handleQuizAnswer(i)}
                                        disabled={selectedQuizAnswer !== null}
                                        activeOpacity={0.7}
                                    >
                                        <View style={styles.quizOptionLetter}>
                                            <Text style={styles.quizOptionLetterText}>{String.fromCharCode(65 + i)}</Text>
                                        </View>
                                        <Text style={[
                                            styles.quizOptionText,
                                            showResult && isCorrect && { color: '#10B981' },
                                            showResult && isSelected && !isCorrect && { color: '#EF4444' },
                                        ]}>{opt}</Text>
                                        {showResult && isCorrect && <Text style={styles.quizCheckmark}>✓</Text>}
                                        {showResult && isSelected && !isCorrect && <Text style={styles.quizX}>✗</Text>}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <Text style={styles.assessmentHint}>
                            💡 Pas de stress ! Ce quiz nous aide à adapter le contenu à votre niveau.
                        </Text>
                    </View>
                );
            }

            case 'result': {
                if (!data.spiritualLevel) return null;
                const info = LEVEL_INFO[data.spiritualLevel];
                const score = quizAnswers.filter(Boolean).length;
                return (
                    <View style={styles.resultContainer}>
                        <View style={[styles.resultBadge, { borderColor: info.color }]}>
                            <Text style={styles.resultEmoji}>{info.emoji}</Text>
                        </View>
                        <Text style={[styles.resultLevel, { color: info.color }]}>{info.label}</Text>
                        <Text style={styles.resultScore}>{score}/{ASSESSMENT_QUESTIONS.length} bonnes réponses</Text>

                        {/* Answer recap */}
                        <View style={styles.recapRow}>
                            {quizAnswers.map((correct, i) => (
                                <View key={i} style={[styles.recapDot, correct ? styles.recapCorrect : styles.recapWrong]}>
                                    <Text style={styles.recapDotText}>{correct ? '✓' : '✗'}</Text>
                                </View>
                            ))}
                        </View>

                        <Text style={styles.resultDesc}>{info.description}</Text>

                        {data.isConvert && data.spiritualLevel === 'beginner' && (
                            <View style={styles.convertBanner}>
                                <Text style={styles.convertBannerText}>
                                    🌟 En tant que converti(e), vous aurez accès au Guide du Nouveau Musulman avec un parcours personnalisé.
                                </Text>
                            </View>
                        )}
                    </View>
                );
            }

            case 'goals':
                return (
                    <View style={styles.goalsContainer}>
                        {GOALS.map(goal => (
                            <TouchableOpacity
                                key={goal.id}
                                style={[styles.goalCard, data.goals.includes(goal.id) && styles.goalSelected]}
                                onPress={() => toggleGoal(goal.id)}
                            >
                                <Text style={styles.goalIcon}>{goal.icon}</Text>
                                <Text style={[styles.goalLabel, data.goals.includes(goal.id) && styles.goalLabelSelected]}>
                                    {goal.label}
                                </Text>
                                {data.goals.includes(goal.id) && <Text style={styles.checkmark}>✓</Text>}
                            </TouchableOpacity>
                        ))}
                    </View>
                );

            case 'mode':
                return (
                    <View style={styles.optionsContainer}>
                        <TouchableOpacity
                            style={[styles.modeCard, data.appMode === 'solo' && styles.modeSelected]}
                            onPress={() => setData({ ...data, appMode: 'solo' })}
                        >
                            <Text style={styles.modeEmoji}>👤</Text>
                            <Text style={[styles.modeTitle, data.appMode === 'solo' && styles.modeTitleSelected]}>Solo</Text>
                            <Text style={styles.modeDesc}>Parcours personnel et privé</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modeCard, data.appMode === 'duo' && styles.modeSelected]}
                            onPress={() => setData({ ...data, appMode: 'duo' })}
                        >
                            <Text style={styles.modeEmoji}>👥</Text>
                            <Text style={[styles.modeTitle, data.appMode === 'duo' && styles.modeTitleSelected]}>Duo</Text>
                            <Text style={styles.modeDesc}>Invitez votre conjoint(e) ou ami(e)</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modeCard, data.appMode === 'family' && styles.modeSelected]}
                            onPress={() => setData({ ...data, appMode: 'family' })}
                        >
                            <Text style={styles.modeEmoji}>👨‍👩‍👧‍👦</Text>
                            <Text style={[styles.modeTitle, data.appMode === 'family' && styles.modeTitleSelected]}>Famille</Text>
                            <Text style={styles.modeDesc}>Partagez avec toute la famille</Text>
                        </TouchableOpacity>
                    </View>
                );

            default:
                return null;
        }
    };

    const isAssessment = STEPS[step].id === 'assessment';

    return (
        <LinearGradient colors={[darkTheme.background, darkTheme.surface]} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Progress bar */}
                <View style={styles.progressContainer}>
                    {STEPS.map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.progressDot,
                                i <= step && styles.progressDotActive,
                            ]}
                        />
                    ))}
                </View>

                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>{STEPS[step].title}</Text>
                    <Text style={styles.subtitle}>{STEPS[step].subtitle}</Text>
                </View>

                {/* Content */}
                <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                    {renderStepContent()}
                </ScrollView>

                {/* Navigation — hidden during quiz */}
                {!isAssessment && (
                    <View style={styles.navigation}>
                        {step > 0 && (
                            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                                <Text style={styles.backText}>Retour</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={[
                                styles.nextButton,
                                !canProceed() && styles.nextButtonDisabled,
                            ]}
                            onPress={step < STEPS.length - 1 ? handleNext : handleComplete}
                            disabled={!canProceed() || loading}
                        >
                            <Text style={styles.nextText}>
                                {loading ? 'Chargement...' : step < STEPS.length - 1 ? 'Continuer' : '🚀 Commencer'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </SafeAreaView>
        </LinearGradient>
    );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
    return (
        <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <Text style={styles.featureText}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },
    progressContainer: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 16 },
    progressDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.2)' },
    progressDotActive: { backgroundColor: darkTheme.primary, width: 24 },
    header: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
    title: { fontSize: 28, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 8, textAlign: 'center' },
    subtitle: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center' },
    content: { flex: 1 },
    contentContainer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },

    // Welcome
    welcomeContainer: { alignItems: 'center' },
    welcomeEmoji: { fontSize: 80, marginBottom: spacing.xl },
    welcomeText: { fontSize: fs.lg, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 28, marginBottom: spacing['2xl'] },
    featureList: { width: '100%', gap: spacing.md },
    featureItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.lg, padding: spacing.lg },
    featureIcon: { fontSize: 24, marginRight: spacing.md },
    featureText: { fontSize: fs.base, color: darkTheme.text, fontWeight: fw.medium },

    // Profile
    optionsContainer: { gap: spacing.md },
    question: { fontSize: fs.lg, color: darkTheme.text, marginBottom: spacing.lg, textAlign: 'center', fontWeight: fw.semibold },
    optionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 2, borderColor: 'transparent' },
    optionSelected: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    optionIcon: { fontSize: 32, marginRight: spacing.md },
    optionTitle: { fontSize: fs.base, fontWeight: fw.semibold, color: darkTheme.text, marginBottom: 4 },
    optionTitleSelected: { color: darkTheme.primary },
    optionSubtitle: { fontSize: fs.sm, color: darkTheme.textMuted },

    // Assessment Quiz
    assessmentContainer: { gap: spacing.lg },
    quizProgressBar: { height: 6, backgroundColor: darkTheme.glass, borderRadius: 3, overflow: 'hidden' },
    quizProgressFill: { height: 6, backgroundColor: darkTheme.primary, borderRadius: 3 },
    quizCounter: { fontSize: fs.sm, color: darkTheme.textMuted, textAlign: 'center', fontWeight: fw.semibold },
    quizQuestion: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, textAlign: 'center', lineHeight: 30 },
    quizOptions: { gap: spacing.md },
    quizOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 2, borderColor: 'transparent', gap: spacing.md },
    quizOptionCorrect: { borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.1)' },
    quizOptionWrong: { borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.1)' },
    quizOptionLetter: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
    quizOptionLetterText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted },
    quizOptionText: { fontSize: fs.base, color: darkTheme.text, fontWeight: fw.medium, flex: 1 },
    quizCheckmark: { fontSize: 20, color: '#10B981', fontWeight: 'bold' },
    quizX: { fontSize: 20, color: '#EF4444', fontWeight: 'bold' },
    assessmentHint: { fontSize: fs.sm, color: darkTheme.textMuted, textAlign: 'center', lineHeight: 22, marginTop: spacing.md },

    // Result
    resultContainer: { alignItems: 'center', gap: spacing.lg },
    resultBadge: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, alignItems: 'center', justifyContent: 'center', backgroundColor: darkTheme.glass },
    resultEmoji: { fontSize: 48 },
    resultLevel: { fontSize: 28, fontWeight: fw.extrabold },
    resultScore: { fontSize: fs.base, color: darkTheme.textMuted },
    recapRow: { flexDirection: 'row', gap: spacing.sm },
    recapDot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    recapCorrect: { backgroundColor: '#10B981' },
    recapWrong: { backgroundColor: '#EF4444' },
    recapDotText: { fontSize: 12, color: '#FFF', fontWeight: 'bold' },
    resultDesc: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 24, paddingHorizontal: spacing.md },
    convertBanner: { backgroundColor: 'rgba(245,158,11,0.1)', borderRadius: radius.xl, padding: spacing.lg, borderLeftWidth: 3, borderLeftColor: '#F59E0B' },
    convertBannerText: { fontSize: fs.sm, color: '#F59E0B', lineHeight: 22 },

    // Goals
    goalsContainer: { gap: spacing.md },
    goalCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.lg, padding: spacing.lg, borderWidth: 2, borderColor: 'transparent' },
    goalSelected: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    goalIcon: { fontSize: 24, marginRight: spacing.md },
    goalLabel: { flex: 1, fontSize: fs.base, color: darkTheme.text, fontWeight: fw.medium },
    goalLabelSelected: { color: darkTheme.primary },
    checkmark: { fontSize: 20, color: darkTheme.primary, fontWeight: 'bold' },

    // Mode
    modeCard: { alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 2, borderColor: 'transparent' },
    modeSelected: { borderColor: darkTheme.primary, backgroundColor: darkTheme.primaryBg },
    modeEmoji: { fontSize: 48, marginBottom: spacing.md },
    modeTitle: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    modeTitleSelected: { color: darkTheme.primary },
    modeDesc: { fontSize: fs.sm, color: darkTheme.textMuted, textAlign: 'center' },

    // Navigation
    navigation: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingVertical: spacing.md, gap: spacing.md },
    backButton: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, justifyContent: 'center' },
    backText: { color: darkTheme.textMuted, fontSize: fs.base, fontWeight: fw.medium },
    nextButton: { flex: 1, backgroundColor: darkTheme.primary, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center' },
    nextButtonDisabled: { backgroundColor: darkTheme.glass },
    nextText: { color: '#FFF', fontSize: fs.base, fontWeight: fw.bold },
});
