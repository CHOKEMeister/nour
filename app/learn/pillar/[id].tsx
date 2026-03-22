import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, CheckCircle, BookOpen, Award } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PILLARS } from '../../../constants/pillars-content';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../../constants/theme';
import { useAnimatedMount } from '../../../lib/utils/animations';

export default function PillarDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const pillar = PILLARS.find(p => p.id === Number(id));
    const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
    const [showQuiz, setShowQuiz] = useState(false);
    const [quizIndex, setQuizIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [quizComplete, setQuizComplete] = useState(false);
    const headerAnim = useAnimatedMount(400, 0, 20);

    if (!pillar) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.errorText}>Pilier non trouvé</Text>
            </SafeAreaView>
        );
    }

    const topic = pillar.topics[currentTopicIndex];
    const quizQuestion = pillar.quiz[quizIndex];

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        if (index === quizQuestion.correctIndex) {
            setScore(s => s + 1);
        }
    };

    const nextQuestion = () => {
        if (quizIndex + 1 < pillar.quiz.length) {
            setQuizIndex(i => i + 1);
            setSelectedAnswer(null);
        } else {
            setQuizComplete(true);
        }
    };

    const nextTopic = () => {
        if (currentTopicIndex + 1 < pillar.topics.length) {
            setCurrentTopicIndex(i => i + 1);
        } else {
            setShowQuiz(true);
        }
    };

    const prevTopic = () => {
        if (currentTopicIndex > 0) setCurrentTopicIndex(i => i - 1);
    };

    // Quiz Results
    if (quizComplete) {
        const percent = Math.round((score / pillar.quiz.length) * 100);
        const passed = percent >= 70;
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.resultContainer}>
                    <Text style={styles.resultEmoji}>{passed ? '🎉' : '📚'}</Text>
                    <Text style={styles.resultTitle}>{passed ? 'Mashallah !' : 'Réessayez !'}</Text>
                    <Text style={styles.resultScore}>{score}/{pillar.quiz.length}</Text>
                    <Text style={styles.resultPercent}>{percent}% correct</Text>
                    <Text style={styles.resultMessage}>
                        {passed ? 'Vous maîtrisez ce pilier ! Continuez votre apprentissage.' : 'Relisez le contenu et retentez le quiz.'}
                    </Text>
                    <TouchableOpacity style={styles.resultButton} onPress={() => router.back()}>
                        <Text style={styles.resultButtonText}>Retour</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    // Quiz Mode
    if (showQuiz) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => setShowQuiz(false)} style={styles.backButton}>
                        <ChevronLeft size={24} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Quiz — {pillar.title}</Text>
                    <View style={{ width: 40 }} />
                </View>
                <View style={styles.quizProgress}>
                    {pillar.quiz.map((_, i) => (
                        <View key={i} style={[styles.quizDot, i === quizIndex && styles.quizDotActive, i < quizIndex && styles.quizDotDone]} />
                    ))}
                </View>
                <ScrollView contentContainerStyle={styles.content}>
                    <Text style={styles.quizQuestion}>{quizQuestion.question}</Text>
                    <View style={styles.optionsContainer}>
                        {quizQuestion.options.map((opt, i) => {
                            const isSelected = selectedAnswer === i;
                            const isCorrect = i === quizQuestion.correctIndex;
                            const showResult = selectedAnswer !== null;
                            return (
                                <TouchableOpacity
                                    key={i}
                                    style={[
                                        styles.optionButton,
                                        showResult && isCorrect && styles.optionCorrect,
                                        showResult && isSelected && !isCorrect && styles.optionWrong,
                                    ]}
                                    onPress={() => handleAnswer(i)}
                                    disabled={selectedAnswer !== null}
                                >
                                    <Text style={[
                                        styles.optionText,
                                        showResult && isCorrect && styles.optionTextCorrect,
                                        showResult && isSelected && !isCorrect && styles.optionTextWrong,
                                    ]}>{opt}</Text>
                                    {showResult && isCorrect && <CheckCircle size={20} color="#10B981" />}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                    {selectedAnswer !== null && (
                        <View style={styles.explanationBox}>
                            <Text style={styles.explanationTitle}>
                                {selectedAnswer === quizQuestion.correctIndex ? '✅ Correct !' : '❌ Pas tout à fait'}
                            </Text>
                            <Text style={styles.explanationText}>{quizQuestion.explanation}</Text>
                            <TouchableOpacity style={styles.nextButton} onPress={nextQuestion}>
                                <Text style={styles.nextButtonText}>
                                    {quizIndex + 1 < pillar.quiz.length ? 'Question suivante' : 'Voir les résultats'}
                                </Text>
                                <ChevronRight size={18} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                    )}
                </ScrollView>
            </SafeAreaView>
        );
    }

    // Topic Mode
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{pillar.icon} {pillar.title}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Animated.View style={headerAnim.style}>
                    <LinearGradient colors={[...pillar.gradient]} style={styles.heroCard}>
                        <Text style={styles.heroIcon}>{pillar.icon}</Text>
                        <Text style={styles.heroTitle}>{pillar.titleAr}</Text>
                        <Text style={styles.heroSummary}>{pillar.summary}</Text>
                    </LinearGradient>
                </Animated.View>

                {/* Progress */}
                <View style={styles.progressRow}>
                    {pillar.topics.map((_, i) => (
                        <View key={i} style={[styles.progressDot, i === currentTopicIndex && styles.progressDotActive, i < currentTopicIndex && styles.progressDotDone]} />
                    ))}
                    <View style={[styles.progressDot, styles.progressDotQuiz]}>
                        <Award size={10} color="#F59E0B" />
                    </View>
                </View>

                {/* Topic Content */}
                <View style={styles.topicCard}>
                    <View style={styles.topicHeader}>
                        <BookOpen size={20} color={darkTheme.primary} />
                        <Text style={styles.topicNumber}>Partie {currentTopicIndex + 1}/{pillar.topics.length}</Text>
                    </View>
                    <Text style={styles.topicTitle}>{topic.title}</Text>
                    <Text style={styles.topicContent}>{topic.content}</Text>

                    {topic.verse && (
                        <View style={styles.verseBox}>
                            <Text style={styles.verseArabic}>{topic.verse.arabic}</Text>
                            <Text style={styles.verseTranslation}>« {topic.verse.translation} »</Text>
                            <Text style={styles.verseReference}>{topic.verse.reference}</Text>
                        </View>
                    )}

                    {topic.hadith && (
                        <View style={styles.hadithBox}>
                            <Text style={styles.hadithText}>« {topic.hadith.text} »</Text>
                            <Text style={styles.hadithSource}>{topic.hadith.source}</Text>
                        </View>
                    )}
                </View>

                {/* Navigation */}
                <View style={styles.navRow}>
                    <TouchableOpacity
                        style={[styles.navButton, currentTopicIndex === 0 && styles.navButtonDisabled]}
                        onPress={prevTopic}
                        disabled={currentTopicIndex === 0}
                    >
                        <ChevronLeft size={20} color={currentTopicIndex === 0 ? darkTheme.textDim : darkTheme.text} />
                        <Text style={[styles.navButtonText, currentTopicIndex === 0 && styles.navButtonTextDisabled]}>Précédent</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.nextTopicButton} onPress={nextTopic}>
                        <Text style={styles.nextTopicButtonText}>
                            {currentTopicIndex + 1 < pillar.topics.length ? 'Suivant' : '🧠 Passer au quiz'}
                        </Text>
                        <ChevronRight size={18} color="#FFF" />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: darkTheme.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, flex: 1, textAlign: 'center' },
    content: { padding: spacing.xl, paddingBottom: 40 },
    errorText: { color: darkTheme.text, fontSize: fs.lg, textAlign: 'center', marginTop: 100 },
    heroCard: { borderRadius: radius['2xl'], padding: spacing['2xl'], alignItems: 'center', marginBottom: spacing['2xl'] },
    heroIcon: { fontSize: 48, marginBottom: spacing.md },
    heroTitle: { fontSize: 32, color: '#FFF', fontWeight: fw.bold, marginBottom: spacing.sm },
    heroSummary: { fontSize: fs.sm, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 22 },
    progressRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm, marginBottom: spacing['2xl'] },
    progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: darkTheme.glass },
    progressDotActive: { width: 28, backgroundColor: darkTheme.primary, borderRadius: 14 },
    progressDotDone: { backgroundColor: darkTheme.primary },
    progressDotQuiz: { backgroundColor: 'rgba(245,158,11,0.2)', width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    topicCard: { backgroundColor: darkTheme.surface, borderRadius: radius['2xl'], padding: spacing['2xl'], borderWidth: 1, borderColor: darkTheme.border, marginBottom: spacing['2xl'] },
    topicHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.lg },
    topicNumber: { fontSize: fs.sm, color: darkTheme.primary, fontWeight: fw.semibold },
    topicTitle: { fontSize: fs['2xl'], fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.lg },
    topicContent: { fontSize: fs.base, color: darkTheme.textSecondary, lineHeight: 26 },
    verseBox: { backgroundColor: darkTheme.primaryBg, borderRadius: radius.xl, padding: spacing.xl, marginTop: spacing.xl, borderLeftWidth: 3, borderLeftColor: darkTheme.primary },
    verseArabic: { fontSize: 22, color: darkTheme.text, textAlign: 'right', fontWeight: fw.bold, marginBottom: spacing.md, lineHeight: 38 },
    verseTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, fontStyle: 'italic', marginBottom: spacing.sm, lineHeight: 22 },
    verseReference: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.semibold },
    hadithBox: { backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: radius.xl, padding: spacing.xl, marginTop: spacing.xl, borderLeftWidth: 3, borderLeftColor: '#F59E0B' },
    hadithText: { fontSize: fs.sm, color: darkTheme.textSecondary, fontStyle: 'italic', lineHeight: 22, marginBottom: spacing.sm },
    hadithSource: { fontSize: fs.xs, color: '#F59E0B', fontWeight: fw.semibold },
    navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    navButton: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.md },
    navButtonDisabled: { opacity: 0.3 },
    navButtonText: { fontSize: fs.sm, color: darkTheme.text, fontWeight: fw.semibold },
    navButtonTextDisabled: { color: darkTheme.textDim },
    nextTopicButton: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: darkTheme.primary, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.full },
    nextTopicButtonText: { fontSize: fs.sm, color: '#FFF', fontWeight: fw.bold },
    // Quiz styles
    quizProgress: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl },
    quizDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: darkTheme.glass },
    quizDotActive: { width: 28, backgroundColor: '#F59E0B', borderRadius: 14 },
    quizDotDone: { backgroundColor: '#10B981' },
    quizQuestion: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing['2xl'], lineHeight: 32 },
    optionsContainer: { gap: spacing.md, marginBottom: spacing.xl },
    optionButton: { backgroundColor: darkTheme.surface, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 1, borderColor: darkTheme.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    optionCorrect: { borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.1)' },
    optionWrong: { borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.1)' },
    optionText: { fontSize: fs.base, color: darkTheme.text, fontWeight: fw.medium, flex: 1 },
    optionTextCorrect: { color: '#10B981' },
    optionTextWrong: { color: '#EF4444' },
    explanationBox: { backgroundColor: darkTheme.surface, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 1, borderColor: darkTheme.border },
    explanationTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.sm },
    explanationText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.xl },
    nextButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: darkTheme.primary, paddingVertical: spacing.md, borderRadius: radius.full },
    nextButtonText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.sm },
    // Results
    resultContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing['3xl'] },
    resultEmoji: { fontSize: 64, marginBottom: spacing.xl },
    resultTitle: { fontSize: fs['3xl'], fontWeight: fw.extrabold, color: darkTheme.text, marginBottom: spacing.md },
    resultScore: { fontSize: 48, fontWeight: fw.extrabold, color: darkTheme.primary, marginBottom: spacing.xs },
    resultPercent: { fontSize: fs.lg, color: darkTheme.textMuted, marginBottom: spacing.xl },
    resultMessage: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: spacing['2xl'] },
    resultButton: { backgroundColor: darkTheme.primary, paddingHorizontal: spacing['3xl'], paddingVertical: spacing.lg, borderRadius: radius.full },
    resultButtonText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.base },
});
