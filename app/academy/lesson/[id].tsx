import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, Volume2, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../../context/DataContext';
import { LESSONS, Slide } from '../../../lib/data/lessons';

const { width } = Dimensions.get('window');

export default function LessonScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { theme } = useData();
    const isDark = theme === 'dark';

    const lessonId = Number(id);
    const lesson = LESSONS[lessonId];

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [completed, setCompleted] = useState(false);

    if (!lesson) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <Text style={[styles.errorText, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Leçon introuvable</Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.button}>
                        <Text style={styles.buttonText}>Retour</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const currentSlide = lesson.slides[currentSlideIndex];
    const progress = ((currentSlideIndex + 1) / lesson.slides.length) * 100;

    const handleNext = () => {
        if (currentSlideIndex < lesson.slides.length - 1) {
            setCurrentSlideIndex(prev => prev + 1);
            setSelectedOption(null);
            setIsCorrect(null);
        } else {
            setCompleted(true);
        }
    };

    const handleOptionSelect = (index: number) => {
        if (selectedOption !== null) return; // Prevent changing answer
        setSelectedOption(index);
        const correct = index === currentSlide.correctAnswer;
        setIsCorrect(correct);
    };

    const renderSlideContent = () => {
        switch (currentSlide.type) {
            case 'intro':
                return (
                    <View style={styles.slideContent}>
                        <Text style={[styles.slideTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{currentSlide.title}</Text>
                        <Text style={[styles.slideText, { color: isDark ? '#94A3B8' : '#64748B' }]}>{currentSlide.content}</Text>
                    </View>
                );
            case 'letter':
                return (
                    <View style={styles.slideContent}>
                        <Text style={[styles.slideTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{currentSlide.title}</Text>
                        <View style={[styles.letterCard, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
                            <Text style={[styles.bigLetter, { color: isDark ? '#10B981' : '#059669' }]}>{currentSlide.letter}</Text>
                            <TouchableOpacity style={styles.audioButton}>
                                <Volume2 size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                        <Text style={[styles.slideText, { color: isDark ? '#94A3B8' : '#64748B' }]}>{currentSlide.content}</Text>
                    </View>
                );
            case 'quiz':
                return (
                    <View style={styles.slideContent}>
                        <Text style={[styles.slideTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{currentSlide.title}</Text>
                        <Text style={[styles.questionText, { color: isDark ? '#E2E8F0' : '#334155' }]}>{currentSlide.question}</Text>

                        <View style={styles.optionsContainer}>
                            {currentSlide.options?.map((option, index) => {
                                let optionStyle = {};
                                let icon = null;

                                if (selectedOption === index) {
                                    if (isCorrect && index === currentSlide.correctAnswer) {
                                        optionStyle = { backgroundColor: '#DCFCE7', borderColor: '#10B981' };
                                        icon = <CheckCircle size={20} color="#10B981" />;
                                    } else if (!isCorrect && index === selectedOption) {
                                        optionStyle = { backgroundColor: '#FEE2E2', borderColor: '#EF4444' };
                                        icon = <XCircle size={20} color="#EF4444" />;
                                    }
                                } else if (selectedOption !== null && index === currentSlide.correctAnswer) {
                                    optionStyle = { backgroundColor: '#DCFCE7', borderColor: '#10B981' };
                                    icon = <CheckCircle size={20} color="#10B981" />;
                                }

                                return (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.optionButton,
                                            { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' },
                                            optionStyle
                                        ]}
                                        onPress={() => handleOptionSelect(index)}
                                        disabled={selectedOption !== null}
                                    >
                                        <Text style={[styles.optionText, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{option}</Text>
                                        {icon}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                );
            default:
                return null;
        }
    };

    if (completed) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <CheckCircle size={80} color="#10B981" style={{ marginBottom: 24 }} />
                    <Text style={[styles.completedTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Leçon Terminée !</Text>
                    <Text style={[styles.completedText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        Bravo, vous avez complété "{lesson.title}".
                    </Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.button}>
                        <Text style={styles.buttonText}>Continuer</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.closeButton, { backgroundColor: isDark ? '#1E293B' : '#F1F5F9' }]}>
                    <XCircle size={24} color={isDark ? '#94A3B8' : '#64748B'} />
                </TouchableOpacity>
                <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
                </View>
            </View>

            {/* Content */}
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {renderSlideContent()}
            </ScrollView>

            {/* Footer */}
            <View style={[styles.footer, { borderTopColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        (currentSlide.type === 'quiz' && selectedOption === null) && styles.disabledButton
                    ]}
                    onPress={handleNext}
                    disabled={currentSlide.type === 'quiz' && selectedOption === null}
                >
                    <Text style={styles.nextButtonText}>
                        {currentSlideIndex === lesson.slides.length - 1 ? 'Terminer' : 'Continuer'}
                    </Text>
                    <ArrowRight size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    errorText: {
        fontSize: 18,
        marginBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 16,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressBarContainer: {
        flex: 1,
        height: 8,
        backgroundColor: '#E2E8F0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 4,
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
    },
    slideContent: {
        flex: 1,
        alignItems: 'center',
    },
    slideTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        fontFamily: 'Outfit',
    },
    slideText: {
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
        fontFamily: 'Plus Jakarta Sans',
    },
    letterCard: {
        width: 200,
        height: 200,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        borderWidth: 1,
        position: 'relative',
    },
    bigLetter: {
        fontSize: 100,
        fontWeight: 'bold',
        fontFamily: 'Amiri',
    },
    audioButton: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
    },
    questionText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 32,
        textAlign: 'center',
    },
    optionsContainer: {
        width: '100%',
        gap: 12,
    },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 16,
        borderWidth: 2,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#10B981',
        padding: 16,
        borderRadius: 16,
        gap: 8,
    },
    disabledButton: {
        backgroundColor: '#94A3B8',
        opacity: 0.5,
    },
    nextButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#10B981',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    completedTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 12,
        fontFamily: 'Outfit',
    },
    completedText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
        maxWidth: '80%',
    },
});
