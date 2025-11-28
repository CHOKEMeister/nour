import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Check, Volume2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function SalatScreen() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            id: 1,
            title: "Takbir Al-Ihram",
            description: "Levez les mains à hauteur des oreilles et dites 'Allahu Akbar' (Allah est le plus Grand).",
            arabic: "الله أكبر",
            image: "https://example.com/salat-1.png"
        },
        {
            id: 2,
            title: "Al-Qiyam (Debout)",
            description: "Placez la main droite sur la main gauche sur la poitrine. Récitez la Sourate Al-Fatiha.",
            arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ...",
            image: "https://example.com/salat-2.png"
        },
        {
            id: 3,
            title: "Ruku (Inclinaison)",
            description: "Inclinez-vous en disant 'Allahu Akbar'. Les mains sur les genoux, dos droit. Dites 3 fois 'Subhana Rabbiyal Azim'.",
            arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
            image: "https://example.com/salat-3.png"
        },
        {
            id: 4,
            title: "I'tidal (Redressement)",
            description: "Redressez-vous en disant 'Sami Allahu liman hamidah'. Puis 'Rabbana walakal hamd'.",
            arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
            image: "https://example.com/salat-4.png"
        },
        {
            id: 5,
            title: "Sujud (Prosternation)",
            description: "Prosternez-vous (front, nez, mains, genoux, orteils au sol) en disant 'Allahu Akbar'. Dites 3 fois 'Subhana Rabbiyal A'la'.",
            arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى",
            image: "https://example.com/salat-5.png"
        },
        {
            id: 6,
            title: "Jalsa (Assis)",
            description: "Asseyez-vous entre les deux prosternations en disant 'Allahu Akbar'. Dites 'Rabbighfir li'.",
            arabic: "رَبِّ اغْفِرْ لِي",
            image: "https://example.com/salat-6.png"
        },
        {
            id: 7,
            title: "Tashahhud",
            description: "Assis à la fin de la prière, récitez le Tashahhud et la prière sur le Prophète (Salat Ibrahimiyya).",
            arabic: "التَّحِيَّاتُ لِلَّهِ...",
            image: "https://example.com/salat-7.png"
        },
        {
            id: 8,
            title: "Taslim (Salutations)",
            description: "Tournez la tête à droite puis à gauche en disant 'Assalamu alaykum wa rahmatullah'.",
            arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
            image: "https://example.com/salat-8.png"
        }
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            router.back();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#1E293B" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>La Salat</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    {steps.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.progressDot,
                                index <= currentStep ? styles.progressDotActive : styles.progressDotInactive
                            ]}
                        />
                    ))}
                </View>

                {/* Step Card */}
                <View style={styles.stepCard}>
                    <View style={styles.imageContainer}>
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.placeholderIcon}>🤲</Text>
                        </View>
                    </View>

                    <View style={styles.textContainer}>
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepBadgeText}>ÉTAPE {currentStep + 1}/{steps.length}</Text>
                        </View>
                        <Text style={styles.stepTitle}>{steps[currentStep].title}</Text>

                        {steps[currentStep].arabic && (
                            <View style={styles.arabicContainer}>
                                <Text style={styles.arabicText}>{steps[currentStep].arabic}</Text>
                                <TouchableOpacity style={styles.audioButton}>
                                    <Volume2 size={20} color="#10B981" />
                                </TouchableOpacity>
                            </View>
                        )}

                        <Text style={styles.stepDescription}>{steps[currentStep].description}</Text>
                    </View>
                </View>

                {/* Navigation Buttons */}
                <View style={styles.navigation}>
                    <TouchableOpacity
                        style={[styles.navButton, styles.prevButton, currentStep === 0 && styles.disabledButton]}
                        onPress={handlePrev}
                        disabled={currentStep === 0}
                    >
                        <ChevronLeft size={24} color={currentStep === 0 ? "#CBD5E1" : "#1E293B"} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.navButton, styles.nextButton]}
                        onPress={handleNext}
                    >
                        {currentStep === steps.length - 1 ? (
                            <View style={styles.finishContent}>
                                <Text style={styles.finishText}>Terminer</Text>
                                <Check size={20} color="#FFFFFF" />
                            </View>
                        ) : (
                            <ChevronRight size={24} color="#FFFFFF" />
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        fontFamily: 'Outfit',
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        marginBottom: 32,
    },
    progressDot: {
        height: 6,
        borderRadius: 3,
        flex: 1,
    },
    progressDotActive: {
        backgroundColor: '#10B981',
    },
    progressDotInactive: {
        backgroundColor: '#E2E8F0',
    },
    stepCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        padding: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 5,
    },
    imageContainer: {
        height: '40%',
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    imagePlaceholder: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: '#F0FDF4',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: '#DCFCE7',
    },
    placeholderIcon: {
        fontSize: 64,
    },
    textContainer: {
        alignItems: 'center',
    },
    stepBadge: {
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        marginBottom: 16,
    },
    stepBadgeText: {
        color: '#10B981',
        fontWeight: '800',
        fontSize: 12,
        letterSpacing: 1,
    },
    stepTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 12,
        textAlign: 'center',
        fontFamily: 'Outfit',
    },
    arabicContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        marginBottom: 16,
        gap: 12,
    },
    arabicText: {
        fontSize: 24,
        color: '#1E293B',
        fontFamily: 'Amiri',
    },
    audioButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    stepDescription: {
        fontSize: 16,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 24,
        fontFamily: 'Plus Jakarta Sans',
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    navButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    prevButton: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    nextButton: {
        backgroundColor: '#10B981',
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    disabledButton: {
        opacity: 0.5,
    },
    finishContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 20,
    },
    finishText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
