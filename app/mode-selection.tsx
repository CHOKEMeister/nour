import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useData } from '../context/DataContext';
import { AppMode } from '../types';
import { Ionicons } from '@expo/vector-icons';

const ModeSelectionScreen = () => {
    const router = useRouter();
    const { setAppMode } = useData();
    const [selectedMode, setSelectedMode] = React.useState<AppMode>('solo');

    const handleConfirm = () => {
        setAppMode(selectedMode);
        router.replace('/(tabs)/dashboard');
    };

    const ModeCard = ({ mode, title, description, icon, color }: { mode: AppMode, title: string, description: string, icon: keyof typeof Ionicons.glyphMap, color: string }) => {
        const isSelected = selectedMode === mode;
        return (
            <TouchableOpacity
                style={[styles.card, isSelected && { borderColor: '#2DD4BF', borderWidth: 2 }]}
                onPress={() => setSelectedMode(mode)}
                activeOpacity={0.9}
            >
                <View style={[styles.cardGradient, { backgroundColor: isSelected ? 'rgba(45, 212, 191, 0.08)' : 'rgba(255,255,255,0.03)' }]}>
                    <View style={[styles.iconContainer, { backgroundColor: isSelected ? '#2DD4BF20' : '#ffffff10' }]}>
                        <Ionicons name={icon} size={32} color={isSelected ? '#2DD4BF' : '#94A3B8'} />
                    </View>
                    <Text style={[styles.cardTitle, isSelected && { color: '#2DD4BF' }]}>{title}</Text>
                    <Text style={styles.cardDescription}>{description}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0F172A' }]} />
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Choisissez votre mode</Text>
                    <Text style={styles.subtitle}>Comment souhaitez-vous utiliser Nour ?</Text>
                </View>

                <View style={styles.cardsContainer}>
                    <ModeCard
                        mode="solo"
                        title="Solo"
                        description="Pour un parcours personnel et une concentration sur vos propres objectifs."
                        icon="person"
                        color="#2DD4BF"
                    />
                    <ModeCard
                        mode="duo"
                        title="Duo"
                        description="Synchronisez-vous avec votre partenaire pour vous motiver mutuellement."
                        icon="people"
                        color="#60A5FA"
                    />
                    <ModeCard
                        mode="family"
                        title="Famille"
                        description="Partagez vos progrès et vos objectifs avec votre famille ou un groupe d'amis."
                        icon="people-circle"
                        color="#A78BFA"
                    />
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleConfirm}
                    activeOpacity={0.8}
                >
                    <View style={[styles.buttonGradient, { backgroundColor: '#2DD4BF' }]}>
                        <Text style={styles.buttonText}>C'est parti !</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    content: {
        flexGrow: 1,
        padding: 24,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#94A3B8',
        textAlign: 'center',
    },
    cardsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 48,
        flexWrap: 'wrap', // Allow wrapping on smaller screens if needed, though design shows row.
    },
    card: {
        width: '100%',
        maxWidth: 300, // Adjust for mobile, maybe full width stacked or row on tablet? 
        // The screenshot shows them side-by-side which implies a wide screen or tablet. 
        // On mobile, they should probably stack.
        // Let's make them stack on mobile for better UX.
        height: 180,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        overflow: 'hidden',
        marginBottom: 16,
    },
    cardGradient: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    cardDescription: {
        fontSize: 13,
        color: '#94A3B8',
        lineHeight: 18,
    },
    button: {
        width: '100%',
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
        marginTop: 'auto',
    },
    buttonGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default ModeSelectionScreen;
