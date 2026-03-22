import React, { useState, useRef, useEffect } from 'react';
import {
    Modal, View, Text, StyleSheet, TouchableOpacity,
    Dimensions, Animated, ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { X, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { ALL_DUAS, type DuaItem } from '../constants/duas';

const { width, height } = Dimensions.get('window');

// 3 SCÈNES IMMERSIVES - SANCTUAIRE NUMÉRIQUE
const IMMERSIVE_SCENES = {
    kaaba: {
        name: 'Kaaba',
        emoji: '🕋',
        gradient: ['#0F172A', '#1E293B', '#374151', '#1C1917'],
        accentColor: '#D4AF37', // Or
        description: 'Solennité et présence sacrée'
    },
    sky: {
        name: 'Ciel',
        emoji: '🌌',
        gradient: ['#1E1B4B', '#312E81', '#4C1D95', '#581C87'],
        accentColor: '#C084FC',
        description: 'Nuit étoilée et Qiyam'
    },
    nature: {
        name: 'Nature',
        emoji: '🌿',
        gradient: ['#064E3B', '#065F46', '#047857', '#059669'],
        accentColor: '#6EE7B7',
        description: 'Création et apaisement'
    }
};

interface ImmersiveDuaReaderProps {
    visible: boolean;
    onClose: () => void;
    initialDuaId?: number;
    categoryId?: string;
}

export default function ImmersiveDuaReader({
    visible,
    onClose,
    initialDuaId,
    categoryId
}: ImmersiveDuaReaderProps) {
    const [selectedScene, setSelectedScene] = useState<keyof typeof IMMERSIVE_SCENES>('kaaba');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [duas, setDuas] = useState<DuaItem[]>([]);
    const [showSceneSelector, setShowSceneSelector] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    const scene = IMMERSIVE_SCENES[selectedScene];

    useEffect(() => {
        if (visible) {
            let duasList = ALL_DUAS;
            if (categoryId) {
                duasList = ALL_DUAS.filter(d => d.categoryId === categoryId);
            }

            setDuas(duasList);

            if (initialDuaId) {
                const index = duasList.findIndex(d => d.id === initialDuaId);
                setCurrentIndex(index >= 0 ? index : 0);
            }

            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true
            }).start();

            if (selectedScene === 'kaaba') {
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(pulseAnim, {
                            toValue: 1.15,
                            duration: 2000,
                            useNativeDriver: true
                        }),
                        Animated.timing(pulseAnim, {
                            toValue: 1,
                            duration: 2000,
                            useNativeDriver: true
                        })
                    ])
                ).start();
            }
        } else {
            fadeAnim.setValue(0);
        }
    }, [visible, categoryId, initialDuaId, selectedScene]);

    const goToPrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const goToNext = () => {
        if (currentIndex < duas.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const currentDua = duas[currentIndex];

    if (!currentDua) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
                <LinearGradient
                    colors={scene.gradient as any}
                    style={styles.backgroundGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    {/* Animation Kaaba */}
                    {selectedScene === 'kaaba' && (
                        <Animated.View
                            style={[
                                styles.kaabaGlow,
                                {
                                    transform: [{ scale: pulseAnim }],
                                    backgroundColor: scene.accentColor
                                }
                            ]}
                        />
                    )}

                    {/* Animation Ciel - Étoiles */}
                    {selectedScene === 'sky' && (
                        <View style={styles.starsContainer}>
                            {[...Array(30)].map((_, i) => (
                                <View
                                    key={i}
                                    style={[
                                        styles.star,
                                        {
                                            left: `${Math.random() * 100}%`,
                                            top: `${Math.random() * 100}%`,
                                            opacity: Math.random() * 0.7 + 0.3
                                        }
                                    ]}
                                />
                            ))}
                        </View>
                    )}

                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <View style={styles.closeButtonBg}>
                                <X size={24} color="#FFFFFF" />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setShowSceneSelector(!showSceneSelector)}
                            style={styles.sceneButton}
                        >
                            <Text style={styles.sceneButtonText}>
                                {scene.emoji} {scene.name}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Sélecteur de scène */}
                    {showSceneSelector && (
                        <View style={styles.sceneSelector}>
                            {(Object.keys(IMMERSIVE_SCENES) as Array<keyof typeof IMMERSIVE_SCENES>).map((key) => {
                                const s = IMMERSIVE_SCENES[key];
                                return (
                                    <TouchableOpacity
                                        key={key}
                                        style={[
                                            styles.sceneOption,
                                            selectedScene === key && styles.sceneOptionActive
                                        ]}
                                        onPress={() => {
                                            setSelectedScene(key);
                                            setShowSceneSelector(false);
                                        }}
                                    >
                                        <Text style={styles.sceneOptionEmoji}>{s.emoji}</Text>
                                        <Text style={styles.sceneOptionName}>{s.name}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    )}

                    {/* Contenu */}
                    <ScrollView
                        style={styles.scrollContainer}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={[styles.title, { color: scene.accentColor }]}>
                            {currentDua.title}
                        </Text>

                        <View style={styles.arabicContainer}>
                            <Text style={[styles.arabicText, { color: '#FFFFFF' }]}>
                                {currentDua.arabic}
                            </Text>
                        </View>

                        <View style={styles.textBlock}>
                            <Text style={[styles.labelText, { color: scene.accentColor }]}>
                                Translittération
                            </Text>
                            <Text style={styles.transliterationText}>
                                {currentDua.phonetic}
                            </Text>
                        </View>

                        <View style={styles.textBlock}>
                            <Text style={[styles.labelText, { color: scene.accentColor }]}>
                                Traduction
                            </Text>
                            <Text style={styles.translationText}>
                                {currentDua.translation}
                            </Text>
                        </View>

                        <Text style={[styles.reference, { color: scene.accentColor }]}>
                            📚 {currentDua.reference}
                        </Text>
                    </ScrollView>

                    {/* Navigation */}
                    <View style={styles.navigation}>
                        <TouchableOpacity
                            onPress={goToPrevious}
                            disabled={currentIndex === 0}
                            style={[
                                styles.navButton,
                                currentIndex === 0 && styles.navButtonDisabled
                            ]}
                        >
                            <ChevronLeft size={28} color="#FFFFFF" />
                        </TouchableOpacity>

                        <View style={styles.navInfo}>
                            <Text style={styles.navText}>
                                {currentIndex + 1} / {duas.length}
                            </Text>
                            <Text style={styles.navSubtext}>{categoryId || 'Toutes'}</Text>
                        </View>

                        <TouchableOpacity
                            onPress={goToNext}
                            disabled={currentIndex === duas.length - 1}
                            style={[
                                styles.navButton,
                                currentIndex === duas.length - 1 && styles.navButtonDisabled
                            ]}
                        >
                            <ChevronRight size={28} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>
                </LinearGradient>
            </Animated.View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backgroundGradient: {
        flex: 1,
    },
    kaabaGlow: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        top: '50%',
        left: '50%',
        marginLeft: -100,
        marginTop: -100,
        opacity: 0.15,
    },
    starsContainer: {
        ...StyleSheet.absoluteFillObject,
    },
    star: {
        position: 'absolute',
        width: 2,
        height: 2,
        borderRadius: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 24,
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    closeButton: {
        zIndex: 10,
    },
    closeButtonBg: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sceneButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    sceneButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    sceneSelector: {
        position: 'absolute',
        top: 120,
        right: 24,
        backgroundColor: 'rgba(0,0,0,0.9)',
        borderRadius: 16,
        padding: 12,
        gap: 8,
        zIndex: 100,
    },
    sceneOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        gap: 12,
    },
    sceneOptionActive: {
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    sceneOptionEmoji: {
        fontSize: 24,
    },
    sceneOptionName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 32,
        paddingBottom: 120,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 32,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    arabicContainer: {
        marginBottom: 48,
        paddingVertical: 40,
    },
    arabicText: {
        fontSize: 36,
        lineHeight: 72,
        textAlign: 'center',
        fontFamily: 'serif',
    },
    textBlock: {
        marginBottom: 32,
    },
    labelText: {
        fontSize: 11,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 12,
        textAlign: 'center',
        opacity: 0.8,
    },
    transliterationText: {
        fontSize: 18,
        lineHeight: 32,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    translationText: {
        fontSize: 16,
        lineHeight: 28,
        color: 'rgba(255,255,255,0.75)',
        textAlign: 'center',
    },
    reference: {
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 24,
        opacity: 0.7,
    },
    navigation: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    navButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    navButtonDisabled: {
        opacity: 0.3,
    },
    navInfo: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    navSubtext: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 4,
    },
});
