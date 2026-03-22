import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Modal, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';
import { SURAHS } from '../../constants';
import { useData } from '../../context/DataContext';
import { getVerses, Verse } from '../../lib/quran/api';
import { RECITERS, Reciter } from '../../lib/quran/audio';
import { SurahData } from '../../types';
import { Settings, ChevronLeft, Play, Pause, BookOpen, Type, Languages, Sparkles, Clock, Heart } from 'lucide-react-native';
import { getSurahBenefits } from '../../constants/surah-benefits';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw, shadows } from '../../constants/theme';
import { Skeleton } from '../../components/ui/Skeleton';

export default function SurahDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { currentUser, defaultReciterId } = useData();

    const surahId = parseInt(id);
    const surah: SurahData | undefined = SURAHS.find(s => s.id === surahId);
    const [verses, setVerses] = useState<Verse[]>([]);
    const [loading, setLoading] = useState(true);

    // View Options
    const [showArabic, setShowArabic] = useState(true);
    const [showPhonetic, setShowPhonetic] = useState(true);
    const [showTranslation, setShowTranslation] = useState(true);
    const [showSettings, setShowSettings] = useState(false);

    // Audio state
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioLoading, setAudioLoading] = useState(false);
    const [currentVerseIndex, setCurrentVerseIndex] = useState<number | null>(null);
    const [selectedReciter, setSelectedReciter] = useState<Reciter>(
        RECITERS.find(r => r.id === defaultReciterId) || RECITERS[0]
    );
    const [showReciterModal, setShowReciterModal] = useState(false);

    useEffect(() => {
        if (defaultReciterId) {
            const reciter = RECITERS.find(r => r.id === defaultReciterId);
            if (reciter) setSelectedReciter(reciter);
        }
    }, [defaultReciterId]);

    useEffect(() => {
        const configureAudio = async () => {
            try {
                await Audio.setAudioModeAsync({
                    allowsRecordingIOS: false,
                    staysActiveInBackground: true,
                    playsInSilentModeIOS: true,
                    shouldDuckAndroid: true,
                    playThroughEarpieceAndroid: false,
                    interruptionModeIOS: InterruptionModeIOS.DoNotMix,
                    interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
                });
            } catch (e) {
                console.error('Error configuring audio:', e);
            }
        };
        configureAudio();
        loadVerses();

        return () => {
            if (sound) {
                sound.stopAsync().catch(() => { });
                sound.unloadAsync().catch(() => { });
            }
        };
    }, [surahId]);

    const loadVerses = async () => {
        setLoading(true);
        const data = await getVerses(surahId);
        setVerses(data);
        setLoading(false);
    };

    const playVerse = async (index: number) => {
        try {
            if (index >= verses.length) {
                setIsPlaying(false);
                setCurrentVerseIndex(null);
                return;
            }

            setAudioLoading(true);
            setCurrentVerseIndex(index);

            if (sound) {
                await sound.unloadAsync();
            }

            const verseNumber = index + 1;
            const paddedSurah = surahId.toString().padStart(3, '0');
            const paddedVerse = verseNumber.toString().padStart(3, '0');
            const audioUrl = `https://www.everyayah.com/data/${selectedReciter.subfolder}/${paddedSurah}${paddedVerse}.mp3`;

            const { sound: newSound } = await Audio.Sound.createAsync(
                { uri: audioUrl },
                { shouldPlay: true },
                (status) => onPlaybackStatusUpdate(status, index)
            );

            setSound(newSound);
            setIsPlaying(true);
            setAudioLoading(false);
        } catch (error) {
            console.error('Error playing verse:', error);
            setAudioLoading(false);
            setIsPlaying(false);
        }
    };

    const playAudio = async () => {
        if (isPlaying) {
            if (sound) {
                await sound.pauseAsync();
                setIsPlaying(false);
            }
        } else {
            if (sound) {
                await sound.playAsync();
                setIsPlaying(true);
            } else {
                playVerse(currentVerseIndex || 0);
            }
        }
    };

    const onPlaybackStatusUpdate = (status: any, index: number) => {
        if (status.didJustFinish) {
            playVerse(index + 1);
        }
    };

    const changeReciter = (reciter: Reciter) => {
        setSelectedReciter(reciter);
        setShowReciterModal(false);
        if (sound && isPlaying) {
            sound.stopAsync();
            setIsPlaying(false);
        }
    };

    if (!surah) return null;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>{surah.name}</Text>
                    <Text style={styles.headerSubtitle}>{surah.versesCount} versets</Text>
                </View>
                <TouchableOpacity onPress={() => setShowSettings(true)} style={styles.iconButton}>
                    <Settings size={20} color={darkTheme.text} />
                </TouchableOpacity>
            </View>

            {/* Audio Player Bar */}
            <View style={styles.playerBar}>
                <TouchableOpacity
                    style={styles.reciterSelector}
                    onPress={() => setShowReciterModal(true)}
                >
                    <Text style={styles.reciterLabel}>Récitateur</Text>
                    <Text style={styles.reciterName}>{selectedReciter.name}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.playButton, isPlaying && styles.playButtonActive]}
                    onPress={playAudio}
                    activeOpacity={0.8}
                >
                    {audioLoading ? (
                        <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                        isPlaying ? <Pause size={18} color="#FFFFFF" /> : <Play size={18} color="#FFFFFF" />
                    )}
                    <Text style={styles.playButtonText}>{isPlaying ? 'Pause' : 'Écouter'}</Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            {loading ? (
                <View style={styles.loadingContainer}>
                    {/* Skeleton loading */}
                    {[1, 2, 3, 4].map((i) => (
                        <View key={i} style={styles.skeletonCard}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                                <Skeleton width={32} height={32} borderRadius={16} />
                                <Skeleton width={24} height={24} borderRadius={12} />
                            </View>
                            <Skeleton width="100%" height={40} borderRadius={8} />
                            <View style={{ height: 12 }} />
                            <Skeleton width="90%" height={16} borderRadius={4} />
                            <View style={{ height: 8 }} />
                            <Skeleton width="75%" height={16} borderRadius={4} />
                        </View>
                    ))}
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Benefits Section */}
                    {(() => {
                        const benefits = getSurahBenefits(surahId);
                        return benefits && (
                            <View style={styles.benefitsSection}>
                                <View style={styles.benefitsHeader}>
                                    <Sparkles size={22} color={darkTheme.primary} />
                                    <Text style={styles.benefitsTitle}>Bienfaits de cette sourate</Text>
                                </View>

                                {/* Virtues */}
                                <View style={styles.virtueSection}>
                                    <Text style={styles.virtueText}>{benefits.virtues}</Text>
                                </View>

                                {/* Benefits List */}
                                <View style={styles.benefitsList}>
                                    <View style={styles.benefitsHeader}>
                                        <Heart size={18} color={darkTheme.primary} />
                                        <Text style={styles.sectionSubtitle}>Bienfaits spirituels :</Text>
                                    </View>
                                    {benefits.benefits.map((benefit, index) => (
                                        <View key={index} style={styles.benefitItem}>
                                            <Text style={styles.bulletPoint}>✦</Text>
                                            <Text style={styles.benefitText}>{benefit}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Recommended times */}
                                <View style={styles.timesList}>
                                    <View style={styles.benefitsHeader}>
                                        <Clock size={18} color={darkTheme.primary} />
                                        <Text style={styles.sectionSubtitle}>Moments recommandés :</Text>
                                    </View>
                                    {benefits.recommendedTimes.map((time, index) => (
                                        <View key={index} style={styles.timeItem}>
                                            <Text style={styles.bulletPoint}>🕐</Text>
                                            <Text style={styles.timeText}>{time}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Special occasions */}
                                {benefits.specialOccasions && benefits.specialOccasions.length > 0 && (
                                    <View style={styles.occasionsList}>
                                        <Text style={styles.sectionSubtitle}>Occasions spéciales :</Text>
                                        <View style={styles.occasionsContainer}>
                                            {benefits.specialOccasions.map((occasion, index) => (
                                                <View key={index} style={styles.occasionTag}>
                                                    <Text style={styles.occasionText}>{occasion}</Text>
                                                </View>
                                            ))}
                                        </View>
                                    </View>
                                )}
                            </View>
                        );
                    })()}

                    {/* Bismillah */}
                    {surahId !== 1 && surahId !== 9 && (
                        <View style={styles.bismillahCard}>
                            <Text style={styles.bismillahText}>
                                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                            </Text>
                        </View>
                    )}

                    {/* Verses */}
                    {verses.map((verse, index) => {
                        const frenchText = verse.translations?.find(t => t.resource_id === 31)?.text;
                        const phoneticText = verse.translations?.find(t => t.resource_id === 57)?.text;
                        const isActive = currentVerseIndex === index;

                        return (
                            <View key={verse.id} style={[
                                styles.verseCard,
                                isActive && styles.verseCardActive
                            ]}>
                                <View style={styles.verseHeader}>
                                    <View style={styles.verseNumber}>
                                        <Text style={styles.verseNumberText}>{verse.verse_number}</Text>
                                    </View>
                                    <TouchableOpacity
                                        onPress={() => playVerse(index)}
                                        style={[styles.versePlayBtn, isActive && styles.versePlayBtnActive]}
                                    >
                                        {isActive && isPlaying ? (
                                            <Pause size={14} color="#FFFFFF" />
                                        ) : (
                                            <Play size={14} color={isActive ? '#FFFFFF' : darkTheme.primary} />
                                        )}
                                    </TouchableOpacity>
                                </View>

                                {showArabic && (
                                    <Text style={styles.arabicText}>{verse.text_uthmani}</Text>
                                )}

                                {showPhonetic && phoneticText && (
                                    <Text style={styles.phoneticText}>{phoneticText}</Text>
                                )}

                                {showTranslation && frenchText && (
                                    <Text style={styles.translationText}>{frenchText}</Text>
                                )}
                            </View>
                        );
                    })}

                    <View style={{ height: 40 }} />
                </ScrollView>
            )}

            {/* Settings Modal */}
            <Modal
                visible={showSettings}
                transparent
                animationType="fade"
                onRequestClose={() => setShowSettings(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowSettings(false)}
                >
                    <View style={styles.settingsModal}>
                        <Text style={styles.settingsTitle}>Affichage</Text>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <BookOpen size={20} color={darkTheme.primary} />
                                <Text style={styles.settingText}>Arabe</Text>
                            </View>
                            <Switch
                                value={showArabic}
                                onValueChange={setShowArabic}
                                trackColor={{ false: '#475569', true: darkTheme.primary }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <Type size={20} color={darkTheme.primary} />
                                <Text style={styles.settingText}>Phonétique</Text>
                            </View>
                            <Switch
                                value={showPhonetic}
                                onValueChange={setShowPhonetic}
                                trackColor={{ false: '#475569', true: darkTheme.primary }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <Languages size={20} color={darkTheme.primary} />
                                <Text style={styles.settingText}>Français</Text>
                            </View>
                            <Switch
                                value={showTranslation}
                                onValueChange={setShowTranslation}
                                trackColor={{ false: '#475569', true: darkTheme.primary }}
                                thumbColor="#FFFFFF"
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Reciter Modal */}
            <Modal
                visible={showReciterModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowReciterModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.reciterModal}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Choisir un récitateur</Text>
                            <TouchableOpacity onPress={() => setShowReciterModal(false)}>
                                <Text style={styles.closeButton}>Fermer</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView>
                            {RECITERS.map(reciter => (
                                <TouchableOpacity
                                    key={reciter.id}
                                    style={[
                                        styles.reciterItem,
                                        selectedReciter.id === reciter.id && styles.reciterItemActive
                                    ]}
                                    onPress={() => changeReciter(reciter)}
                                >
                                    <Text style={[
                                        styles.reciterItemName,
                                        selectedReciter.id === reciter.id && { color: darkTheme.primary }
                                    ]}>
                                        {reciter.name}
                                    </Text>
                                    {selectedReciter.id === reciter.id && (
                                        <Text style={{ color: darkTheme.primary }}>✓</Text>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: darkTheme.border,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: darkTheme.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerInfo: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    headerSubtitle: {
        fontSize: fs.xs,
        color: darkTheme.textMuted,
        marginTop: 2,
    },

    // Player Bar
    playerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: darkTheme.border,
        backgroundColor: darkTheme.surface,
        gap: spacing.md,
    },
    reciterSelector: {
        flex: 1,
    },
    reciterLabel: {
        fontSize: fs.xs,
        color: darkTheme.textDim,
        marginBottom: 2,
    },
    reciterName: {
        fontSize: fs.sm,
        fontWeight: fw.semibold,
        color: darkTheme.text,
    },
    playButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: darkTheme.primary,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        borderRadius: radius.full,
        gap: spacing.sm,
    },
    playButtonActive: {
        backgroundColor: '#059669',
    },
    playButtonText: {
        color: '#FFFFFF',
        fontWeight: fw.semibold,
        fontSize: fs.sm,
    },

    // Loading
    loadingContainer: {
        flex: 1,
        padding: spacing.lg,
        gap: spacing.md,
    },
    skeletonCard: {
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },

    // Content
    content: {
        padding: spacing.lg,
        paddingBottom: 100,
    },

    // Bismillah
    bismillahCard: {
        padding: spacing.xl,
        borderRadius: radius.xl,
        alignItems: 'center',
        marginBottom: spacing.lg,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    bismillahText: {
        fontSize: 26,
        fontFamily: 'serif',
        color: darkTheme.primary,
    },

    // Verse Card
    verseCard: {
        padding: spacing.xl,
        borderRadius: radius.xl,
        marginBottom: spacing.md,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    verseCardActive: {
        borderColor: darkTheme.primary,
        backgroundColor: darkTheme.primaryBg,
    },
    verseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    verseNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: darkTheme.glass,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verseNumberText: {
        fontSize: fs.sm,
        fontWeight: fw.bold,
        color: darkTheme.primary,
    },
    versePlayBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: darkTheme.primaryBg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    versePlayBtnActive: {
        backgroundColor: darkTheme.primary,
    },
    arabicText: {
        fontSize: 28,
        textAlign: 'right',
        fontFamily: 'serif',
        marginBottom: spacing.lg,
        lineHeight: 50,
        color: darkTheme.text,
    },
    phoneticText: {
        fontSize: fs.sm,
        fontStyle: 'italic',
        marginBottom: spacing.sm,
        color: darkTheme.primary,
    },
    translationText: {
        fontSize: fs.base,
        lineHeight: 24,
        color: darkTheme.textSecondary,
    },

    // Benefits
    benefitsSection: {
        padding: spacing.xl,
        borderRadius: radius.xl,
        marginBottom: spacing.xl,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    benefitsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    benefitsTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    virtueSection: {
        backgroundColor: darkTheme.primaryBg,
        padding: spacing.lg,
        borderRadius: radius.lg,
        marginBottom: spacing.xl,
        borderLeftWidth: 4,
        borderLeftColor: darkTheme.primary,
    },
    virtueText: {
        fontSize: fs.base,
        lineHeight: 24,
        fontStyle: 'italic',
        color: darkTheme.textSecondary,
    },
    benefitsList: {
        marginBottom: spacing.xl,
    },
    sectionSubtitle: {
        fontSize: fs.base,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: spacing.md,
        paddingLeft: spacing.sm,
    },
    bulletPoint: {
        fontSize: fs.sm,
        marginRight: spacing.md,
        marginTop: 2,
        color: darkTheme.primary,
    },
    benefitText: {
        flex: 1,
        fontSize: fs.base,
        lineHeight: 22,
        color: darkTheme.textSecondary,
    },
    timesList: {
        marginBottom: spacing.xl,
    },
    timeItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: spacing.sm,
        paddingLeft: spacing.sm,
    },
    timeText: {
        flex: 1,
        fontSize: fs.sm,
        lineHeight: 20,
        color: darkTheme.textSecondary,
    },
    occasionsList: {
        marginTop: spacing.xs,
    },
    occasionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
        marginTop: spacing.md,
    },
    occasionTag: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radius.lg,
        backgroundColor: darkTheme.primaryBg,
    },
    occasionText: {
        fontSize: fs.xs,
        fontWeight: fw.semibold,
        color: darkTheme.primary,
    },

    // Modals
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    settingsModal: {
        borderRadius: radius.xl,
        padding: spacing.xl,
        backgroundColor: darkTheme.surface,
        ...shadows.xl,
    },
    settingsTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
        marginBottom: spacing.xl,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.xl,
    },
    settingLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    settingText: {
        fontSize: fs.base,
        fontWeight: fw.medium,
        color: darkTheme.text,
    },
    reciterModal: {
        borderRadius: radius.xl,
        padding: spacing.xl,
        maxHeight: '80%',
        backgroundColor: darkTheme.surface,
        ...shadows.xl,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    modalTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    closeButton: {
        color: '#EF4444',
        fontWeight: fw.semibold,
        fontSize: fs.sm,
    },
    reciterItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: radius.lg,
        marginBottom: spacing.sm,
    },
    reciterItemActive: {
        backgroundColor: darkTheme.primaryBg,
    },
    reciterItemName: {
        fontSize: fs.base,
        fontWeight: fw.medium,
        color: darkTheme.text,
    },
});
