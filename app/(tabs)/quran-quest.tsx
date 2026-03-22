import React, { useEffect, useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SURAHS } from '../../constants';
import { useData } from '../../context/DataContext';
import { Star, Lock, Trophy, ChevronLeft } from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Composant avec animation de pulsation
const PulsingLevel = ({ children, isPulsing }: { children: React.ReactNode; isPulsing: boolean }) => {
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (isPulsing) {
            const animation = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.08,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            );
            animation.start();
            return () => animation.stop();
        } else {
            pulseAnim.setValue(1);
        }
    }, [isPulsing]);

    return (
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            {children}
        </Animated.View>
    );
};

export default function QuranQuestScreen() {
    const router = useRouter();
    const { currentUser, getSurahProgress } = useData();

    const getLevelStatus = (surahId: number): 'completed' | 'current' | 'locked' => {
        const progress = getSurahProgress(currentUser.id, surahId);

        if (!progress || progress.versesRead === 0) {
            if (surahId === 1) return 'current';

            const previousProgress = getSurahProgress(currentUser.id, surahId - 1);
            const previousSurah = SURAHS.find(s => s.id === surahId - 1);

            if (previousProgress && previousSurah && previousProgress.versesRead >= previousSurah.versesCount) {
                return 'current';
            }
            return 'locked';
        }

        const surah = SURAHS.find(s => s.id === surahId);
        if (surah && progress.versesRead >= surah.versesCount) {
            return 'completed';
        }

        return 'current';
    };

    const getPosition = (index: number): 'left' | 'center' | 'right' => {
        const pattern = index % 6;
        if (pattern === 0 || pattern === 3) return 'center';
        if (pattern === 1 || pattern === 4) return 'right';
        return 'left';
    };

    const isTreasureLevel = (index: number): boolean => {
        return (index + 1) % 5 === 0;
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#FFFFFF" />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>🗺️ Coran Quest</Text>
                    <Text style={styles.headerSubtitle}>Explore le trésor du Coran !</Text>
                </View>
                <View style={{ width: 40 }} />
            </View>

            <LinearGradient
                colors={['#DBEAFE', '#A7F3D0', '#FEF3C7']}
                style={styles.gradientBg}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={[styles.cloud, styles.cloud1]}>
                        <Text style={styles.cloudText}>☁️</Text>
                    </View>
                    <View style={[styles.cloud, styles.cloud2]}>
                        <Text style={styles.cloudText}>☁️</Text>
                    </View>
                    <View style={[styles.cloud, styles.cloud3]}>
                        <Text style={styles.cloudText}>☁️</Text>
                    </View>

                    <View style={styles.mapContainer}>
                        {SURAHS.slice(0, 30).map((surah, index) => {
                            const status = getLevelStatus(surah.id);
                            const position = getPosition(index);
                            const isTreasure = isTreasureLevel(index);
                            const progress = getSurahProgress(currentUser.id, surah.id);
                            const progressPercent = progress && surah.versesCount
                                ? Math.round((progress.versesRead / surah.versesCount) * 100)
                                : 0;

                            return (
                                <View key={surah.id} style={styles.levelRow}>
                                    {index > 0 && (
                                        <View style={[
                                            styles.pathLine,
                                            position === 'left' && styles.pathToLeft,
                                            position === 'right' && styles.pathToRight,
                                            position === 'center' && styles.pathCenter,
                                        ]} />
                                    )}

                                    <TouchableOpacity
                                        style={[
                                            styles.levelContainer,
                                            position === 'left' && styles.levelLeft,
                                            position === 'right' && styles.levelRight,
                                            position === 'center' && styles.levelCenter,
                                        ]}
                                        onPress={() => {
                                            if (status !== 'locked') {
                                                router.push(`/surah/${surah.id}` as any);
                                            }
                                        }}
                                        disabled={status === 'locked'}
                                        activeOpacity={0.7}
                                    >
                                        <PulsingLevel isPulsing={status === 'current'}>
                                            {isTreasure ? (
                                                <LinearGradient
                                                    colors={status === 'completed' ? ['#F59E0B', '#D97706'] : ['#9CA3AF', '#6B7280']}
                                                    style={styles.treasureChest}
                                                >
                                                    <Text style={styles.treasureIcon}>
                                                        {status === 'completed' ? '🏆' : '🔒'}
                                                    </Text>
                                                    <Text style={styles.treasureText}>Coffre #{Math.floor((index + 1) / 5)}</Text>
                                                </LinearGradient>
                                            ) : (
                                                <LinearGradient
                                                    colors={
                                                        status === 'completed'
                                                            ? ['#10B981', '#059669']
                                                            : status === 'current'
                                                                ? ['#3B82F6', '#2563EB']
                                                                : ['#D1D5DB', '#9CA3AF']
                                                    }
                                                    style={styles.level}
                                                >
                                                    {status === 'completed' && (
                                                        <Star size={24} color="#FDE68A" fill="#FDE68A" style={styles.levelIcon} />
                                                    )}
                                                    {status === 'locked' && (
                                                        <Lock size={20} color="#FFFFFF" style={styles.levelIcon} />
                                                    )}

                                                    <Text style={styles.levelNumber}>{surah.id}</Text>
                                                    <Text style={styles.levelName} numberOfLines={1}>
                                                        {surah.name}
                                                    </Text>

                                                    {status === 'current' && progressPercent > 0 && (
                                                        <View style={styles.progressContainer}>
                                                            <View style={styles.progressBar}>
                                                                <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
                                                            </View>
                                                            <Text style={styles.progressText}>{progressPercent}%</Text>
                                                        </View>
                                                    )}
                                                </LinearGradient>
                                            )}
                                        </PulsingLevel>
                                    </TouchableOpacity>
                                </View>
                            );
                        })}

                        <View style={styles.finalTrophy}>
                            <Trophy size={48} color="#F59E0B" />
                            <Text style={styles.finalText}>Fin de l'aventure !</Text>
                        </View>
                    </View>
                </ScrollView>
            </LinearGradient>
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
        backgroundColor: '#0F172A',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#94A3B8',
        marginTop: 4,
    },
    gradientBg: {
        flex: 1,
    },
    scrollContainer: {
        padding: 20,
        paddingBottom: 100,
    },
    cloud: {
        position: 'absolute',
    },
    cloud1: {
        top: 50,
        left: 20,
    },
    cloud2: {
        top: 200,
        right: 30,
    },
    cloud3: {
        top: 400,
        left: 40,
    },
    cloudText: {
        fontSize: 32,
        opacity: 0.6,
    },
    mapContainer: {
        paddingTop: 20,
    },
    levelRow: {
        position: 'relative',
        height: 140,
        marginBottom: 10,
    },
    pathLine: {
        position: 'absolute',
        top: -10,
        width: 4,
        height: 70,
        backgroundColor: '#94A3B8',
    },
    pathToLeft: {
        left: width * 0.25,
    },
    pathToRight: {
        right: width * 0.25,
    },
    pathCenter: {
        left: width / 2 - 2,
    },
    levelContainer: {
        position: 'absolute',
        top: 40,
    },
    levelLeft: {
        left: 10,
    },
    levelRight: {
        right: 10,
    },
    levelCenter: {
        left: width / 2 - 65,
    },
    level: {
        width: 130,
        height: 130,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    levelIcon: {
        position: 'absolute',
        top: 8,
        right: 8,
    },
    levelNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    levelName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
        textAlign: 'center',
    },
    progressContainer: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        right: 8,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 3,
    },
    progressText: {
        fontSize: 9,
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 2,
    },
    treasureChest: {
        width: 140,
        height: 100,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    treasureIcon: {
        fontSize: 40,
        marginBottom: 4,
    },
    treasureText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    finalTrophy: {
        alignItems: 'center',
        marginTop: 40,
        padding: 20,
    },
    finalText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F59E0B',
        marginTop: 12,
    },
});
