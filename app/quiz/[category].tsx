import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, Trophy, RotateCcw } from 'lucide-react-native';
import { QUIZ_CATEGORIES } from '../../constants/quiz-data';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

export default function QuizCategoryScreen() {
    const { category } = useLocalSearchParams<{ category: string }>();
    const router = useRouter();
    const cat = QUIZ_CATEGORIES.find(c => c.id === category);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [answers, setAnswers] = useState<boolean[]>([]);

    // Randomize 10 questions from the category
    const questions = useMemo(() => {
        if (!cat) return [];
        const shuffled = [...cat.questions].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 10);
    }, [cat]);

    if (!cat) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.errorText}>Catégorie non trouvée</Text>
            </SafeAreaView>
        );
    }

    const question = questions[currentIndex];

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        const correct = index === question.correctIndex;
        if (correct) setScore(s => s + 1);
        setAnswers(a => [...a, correct]);
    };

    const nextQuestion = () => {
        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(i => i + 1);
            setSelectedAnswer(null);
        } else {
            setFinished(true);
        }
    };

    const restart = () => {
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setScore(0);
        setFinished(false);
        setAnswers([]);
    };

    // Results
    if (finished) {
        const pct = Math.round((score / questions.length) * 100);
        const passed = pct >= 80;
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.resultCenter}>
                    <View style={styles.resultCard}>
                        {passed ? (
                            <View style={styles.trophyCircle}>
                                <Trophy size={40} color="#F59E0B" />
                            </View>
                        ) : (
                            <Text style={styles.resultEmoji}>📚</Text>
                        )}
                        <Text style={styles.resultTitle}>
                            {passed ? '🎉 Félicitations !' : 'Continuez à apprendre !'}
                        </Text>
                        <Text style={styles.resultScoreText}>{score}/{questions.length}</Text>
                        <Text style={styles.resultPct}>{pct}%</Text>

                        {/* Answer recap */}
                        <View style={styles.recapRow}>
                            {answers.map((correct, i) => (
                                <View key={i} style={[styles.recapDot, correct ? styles.recapCorrect : styles.recapWrong]}>
                                    {correct ? <CheckCircle size={12} color="#FFF" /> : <XCircle size={12} color="#FFF" />}
                                </View>
                            ))}
                        </View>

                        <Text style={styles.resultMsg}>
                            {passed
                                ? `Vous maîtrisez ${cat.title} ! Essayez une autre catégorie.`
                                : `Relisez les cours sur ${cat.title} et retentez votre chance.`}
                        </Text>

                        <View style={styles.resultButtons}>
                            <TouchableOpacity style={styles.retryBtn} onPress={restart}>
                                <RotateCcw size={18} color={darkTheme.primary} />
                                <Text style={styles.retryText}>Réessayer</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.doneBtn} onPress={() => router.back()}>
                                <Text style={styles.doneText}>Terminer</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{cat.icon} {cat.title}</Text>
                <Text style={styles.scoreLabel}>{score}/{currentIndex + (selectedAnswer !== null ? 1 : 0)}</Text>
            </View>

            {/* Progress bar */}
            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${((currentIndex + (selectedAnswer !== null ? 1 : 0)) / questions.length) * 100}%` }]} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.questionNum}>Question {currentIndex + 1}/{questions.length}</Text>
                <Text style={styles.questionText}>{question.question}</Text>

                <View style={styles.optionsList}>
                    {question.options.map((opt, i) => {
                        const isSelected = selectedAnswer === i;
                        const isCorrect = i === question.correctIndex;
                        const show = selectedAnswer !== null;
                        return (
                            <TouchableOpacity
                                key={i}
                                style={[
                                    styles.option,
                                    show && isCorrect && styles.optionGreen,
                                    show && isSelected && !isCorrect && styles.optionRed,
                                    !show && isSelected && styles.optionSelected,
                                ]}
                                onPress={() => handleAnswer(i)}
                                disabled={selectedAnswer !== null}
                                activeOpacity={0.7}
                            >
                                <View style={styles.optionLetter}>
                                    <Text style={styles.optionLetterText}>{String.fromCharCode(65 + i)}</Text>
                                </View>
                                <Text style={[
                                    styles.optionText,
                                    show && isCorrect && { color: '#10B981' },
                                    show && isSelected && !isCorrect && { color: '#EF4444' },
                                ]}>{opt}</Text>
                                {show && isCorrect && <CheckCircle size={20} color="#10B981" />}
                                {show && isSelected && !isCorrect && <XCircle size={20} color="#EF4444" />}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {selectedAnswer !== null && (
                    <View style={styles.explainBox}>
                        <Text style={styles.explainIcon}>
                            {selectedAnswer === question.correctIndex ? '✅' : '❌'}
                        </Text>
                        <Text style={styles.explainText}>{question.explanation}</Text>
                        {question.source && <Text style={styles.explainSource}>📚 Source : {question.source}</Text>}

                        <TouchableOpacity style={styles.continueBtn} onPress={nextQuestion}>
                            <Text style={styles.continueBtnText}>
                                {currentIndex + 1 < questions.length ? 'Continuer' : 'Résultats'}
                            </Text>
                            <ChevronRight size={18} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: darkTheme.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, flex: 1, textAlign: 'center' },
    scoreLabel: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.primary, width: 40, textAlign: 'right' },
    progressBar: { height: 4, backgroundColor: darkTheme.glass, marginHorizontal: spacing.xl },
    progressFill: { height: 4, backgroundColor: darkTheme.primary, borderRadius: 2 },
    content: { padding: spacing.xl, paddingBottom: 100 },
    questionNum: { fontSize: fs.xs, color: darkTheme.textMuted, fontWeight: fw.semibold, marginBottom: spacing.md },
    questionText: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text, lineHeight: 32, marginBottom: spacing['2xl'] },
    optionsList: { gap: spacing.md, marginBottom: spacing.xl },
    option: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.surface, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1.5, borderColor: darkTheme.border, gap: spacing.md },
    optionSelected: { borderColor: darkTheme.primary },
    optionGreen: { borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.08)' },
    optionRed: { borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.08)' },
    optionLetter: { width: 32, height: 32, borderRadius: 16, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    optionLetterText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.textMuted },
    optionText: { fontSize: fs.base, color: darkTheme.text, fontWeight: fw.medium, flex: 1 },
    explainBox: { backgroundColor: darkTheme.surface, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 1, borderColor: darkTheme.border },
    explainIcon: { fontSize: 24, marginBottom: spacing.sm },
    explainText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.md },
    explainSource: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.medium, marginBottom: spacing.xl },
    continueBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: darkTheme.primary, paddingVertical: spacing.md, borderRadius: radius.full },
    continueBtnText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.base },
    errorText: { color: darkTheme.text, textAlign: 'center', marginTop: 100, fontSize: fs.lg },
    // Results
    resultCenter: { flex: 1, justifyContent: 'center', padding: spacing.xl },
    resultCard: { backgroundColor: darkTheme.surface, borderRadius: radius['2xl'], padding: spacing['3xl'], alignItems: 'center', borderWidth: 1, borderColor: darkTheme.border },
    trophyCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(245,158,11,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
    resultEmoji: { fontSize: 56, marginBottom: spacing.lg },
    resultTitle: { fontSize: fs['2xl'], fontWeight: fw.extrabold, color: darkTheme.text, marginBottom: spacing.md },
    resultScoreText: { fontSize: 48, fontWeight: fw.extrabold, color: darkTheme.primary },
    resultPct: { fontSize: fs.lg, color: darkTheme.textMuted, marginBottom: spacing.xl },
    recapRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl },
    recapDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    recapCorrect: { backgroundColor: '#10B981' },
    recapWrong: { backgroundColor: '#EF4444' },
    resultMsg: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: spacing['2xl'] },
    resultButtons: { flexDirection: 'row', gap: spacing.md },
    retryBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: darkTheme.glass, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.full },
    retryText: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.primary },
    doneBtn: { backgroundColor: darkTheme.primary, paddingHorizontal: spacing['2xl'], paddingVertical: spacing.md, borderRadius: radius.full },
    doneText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.sm },
});
