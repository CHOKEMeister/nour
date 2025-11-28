import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AblutionsScreen() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            id: 1,
            title: "L'Intention (Niyyah)",
            description: "Formulez l'intention dans votre cœur de faire les ablutions pour la prière. Dites 'Bismillah' (Au nom d'Allah).",
            image: "https://example.com/wudu-1.png"
        },
        {
            id: 2,
            title: "Les Mains",
            description: "Lavez-vous les mains jusqu'aux poignets trois fois, en veillant à bien frotter entre les doigts.",
            image: "https://example.com/wudu-2.png"
        },
        {
            id: 3,
            title: "La Bouche",
            description: "Rincez-vous la bouche trois fois en prenant de l'eau dans la main droite.",
            image: "https://example.com/wudu-3.png"
        },
        {
            id: 4,
            title: "Le Nez",
            description: "Aspirez de l'eau par le nez avec la main droite et rejetez-la avec la main gauche, trois fois.",
            image: "https://example.com/wudu-4.png"
        },
        {
            id: 5,
            title: "Le Visage",
            description: "Lavez-vous le visage trois fois, du haut du front jusqu'au menton et d'une oreille à l'autre.",
            image: "https://example.com/wudu-5.png"
        },
        {
            id: 6,
            title: "Les Bras",
            description: "Lavez-vous les bras jusqu'aux coudes (inclus) trois fois, en commençant par le bras droit.",
            image: "https://example.com/wudu-6.png"
        },
        {
            id: 7,
            title: "La Tête",
            description: "Passez les mains mouillées sur la tête, du front vers la nuque et retour, une seule fois.",
            image: "https://example.com/wudu-7.png"
        },
        {
            id: 8,
            title: "Les Oreilles",
            description: "Nettoyez l'intérieur et l'extérieur des oreilles avec les doigts mouillés, une seule fois.",
            image: "https://example.com/wudu-8.png"
        },
        {
            id: 9,
            title: "Les Pieds",
            description: "Lavez-vous les pieds jusqu'aux chevilles trois fois, en commençant par le pied droit et en frottant bien entre les orteils.",
            image: "https://example.com/wudu-9.png"
        },
        {
            id: 10,
            title: "Invocation Finale",
            description: "Dites : 'Ash-hadu an la ilaha illallah wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.'",
            image: "https://example.com/wudu-10.png"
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
                <Text style={styles.headerTitle}>Les Ablutions</Text>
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
                            <Text style={styles.placeholderIcon}>💧</Text>
                        </View>
                    </View>

                    <View style={styles.textContainer}>
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepBadgeText}>ÉTAPE {currentStep + 1}/{steps.length}</Text>
                        </View>
                        <Text style={styles.stepTitle}>{steps[currentStep].title}</Text>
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
        backgroundColor: '#3B82F6',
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
        height: '50%',
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    imagePlaceholder: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: '#DBEAFE',
    },
    placeholderIcon: {
        fontSize: 64,
    },
    textContainer: {
        alignItems: 'center',
    },
    stepBadge: {
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        marginBottom: 16,
    },
    stepBadgeText: {
        color: '#3B82F6',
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
        backgroundColor: '#3B82F6',
        shadowColor: "#3B82F6",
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
