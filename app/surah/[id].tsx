import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Modal, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';
import { SURAHS } from '../../constants';
import { useData } from '../../context/DataContext';
import { getVerses, Verse } from '../../lib/quran/api';
import { RECITERS, Reciter } from '../../lib/quran/audio';
import { Surah } from '../../types';
import { Settings, ChevronLeft, Play, Pause, BookOpen, Type, Languages } from 'lucide-react-native';

export default function SurahDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { currentUser, theme, defaultReciterId } = useData();
    const isDark = theme === 'dark';

    const surahId = parseInt(id);
    const surah: Surah | undefined = SURAHS.find(s => s.id === surahId);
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
            const reciter = selectedReciter;
            const audioUrl = `https://www.everyayah.com/data/${reciter.subfolder}/${paddedSurah}${paddedVerse}.mp3`;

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

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.iconButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <ChevronLeft size={24} color={isDark ? '#F1F5F9' : '#1E293B'} />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={[styles.headerTitle, textStyle]}>{surah.name}</Text>
                    <Text style={[styles.headerSubtitle, { color: isDark ? '#94A3B8' : '#64748B' }]}>{surah.ayahCount} versets</Text>
                </View>
                <TouchableOpacity onPress={() => setShowSettings(true)} style={[styles.iconButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <Settings size={20} color={isDark ? '#F1F5F9' : '#1E293B'} />
                </TouchableOpacity>
            </View>

            {/* Audio Player Bar */}
            <View style={[styles.playerBar, isDark && { backgroundColor: '#1E293B', borderBottomColor: '#334155' }]}>
                <TouchableOpacity
                    style={styles.reciterSelector}
                    onPress={() => setShowReciterModal(true)}
                >
                    <Text style={[styles.reciterName, { color: isDark ? '#F1F5F9' : '#1E293B' }]}>
                        {selectedReciter.name}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.playButton, isPlaying && styles.playButtonActive]}
                    onPress={playAudio}
                >
                    {audioLoading ? (
                        <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                        isPlaying ? <Pause size={20} color="#FFFFFF" /> : <Play size={20} color="#FFFFFF" />
                    )}
                    <Text style={styles.playButtonText}>{isPlaying ? 'Pause' : 'Écouter'}</Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#10B981" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Bismillah */}
                    {surahId !== 1 && surahId !== 9 && (
                        <View style={[styles.bismillahCard, cardBgStyle]}>
                            <Text style={[styles.bismillahText, { color: isDark ? '#10B981' : '#059669' }]}>
                                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                            </Text>
                        </View>
                    )}

                    {verses.map((verse, index) => {
                        const frenchText = verse.translations?.find(t => t.resource_id === 131)?.text;
                        const phoneticText = verse.translations?.find(t => t.resource_id === 57)?.text;

                        return (
                            <View key={verse.id} style={[
                                styles.verseCard,
                                cardBgStyle,
                                currentVerseIndex === index && { borderColor: '#10B981', borderWidth: 1, backgroundColor: isDark ? 'rgba(16, 185, 129, 0.05)' : '#F0FDF4' }
                            ]}>
                                <View style={styles.verseHeader}>
                                    <View style={[styles.verseNumber, { backgroundColor: isDark ? '#0F172A' : '#F1F5F9' }]}>
                                        <Text style={styles.verseNumberText}>{verse.verse_number}</Text>
                                    </View>
                                    <View style={styles.verseActions}>
                                        <TouchableOpacity onPress={() => playVerse(index)}>
                                            <Play size={16} color="#10B981" />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {showArabic && (
                                    <Text style={[styles.arabicText, { color: isDark ? '#FFFFFF' : '#000000' }]}>
                                        {verse.text_uthmani}
                                    </Text>
                                )}

                                {showPhonetic && phoneticText && (
                                    <Text style={[styles.phoneticText, { color: '#10B981' }]}>
                                        {phoneticText}
                                    </Text>
                                )}

                                {showTranslation && frenchText && (
                                    <Text style={[styles.translationText, { color: isDark ? '#CBD5E1' : '#475569' }]}>
                                        {frenchText}
                                    </Text>
                                )}
                            </View>
                        );
                    })}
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
                    <View style={[styles.settingsModal, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
                        <Text style={[styles.settingsTitle, textStyle]}>Affichage</Text>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <BookOpen size={20} color="#10B981" />
                                <Text style={[styles.settingText, textStyle]}>Arabe</Text>
                            </View>
                            <Switch
                                value={showArabic}
                                onValueChange={setShowArabic}
                                trackColor={{ false: '#767577', true: '#10B981' }}
                            />
                        </View>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <Type size={20} color="#10B981" />
                                <Text style={[styles.settingText, textStyle]}>Phonétique</Text>
                            </View>
                            <Switch
                                value={showPhonetic}
                                onValueChange={setShowPhonetic}
                                trackColor={{ false: '#767577', true: '#10B981' }}
                            />
                        </View>

                        <View style={styles.settingRow}>
                            <View style={styles.settingLabel}>
                                <Languages size={20} color="#10B981" />
                                <Text style={[styles.settingText, textStyle]}>Français</Text>
                            </View>
                            <Switch
                                value={showTranslation}
                                onValueChange={setShowTranslation}
                                trackColor={{ false: '#767577', true: '#10B981' }}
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
                    <View style={[styles.reciterModal, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, textStyle]}>Choisir un récitateur</Text>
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
                                        selectedReciter.id === reciter.id && { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.1)' : '#F0FDF4' }
                                    ]}
                                    onPress={() => changeReciter(reciter)}
                                >
                                    <Text style={[styles.reciterItemName, textStyle, selectedReciter.id === reciter.id && { color: '#10B981' }]}>
                                        {reciter.name}
                                    </Text>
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
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerInfo: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        fontSize: 12,
    },
    playerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        gap: 12,
    },
    reciterSelector: {
        flex: 1,
    },
    reciterName: {
        fontSize: 14,
        fontWeight: '600',
    },
    playButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#10B981',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 8,
    },
    playButtonActive: {
        backgroundColor: '#059669',
    },
    playButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    },
    content: {
        padding: 16,
        paddingBottom: 100,
    },
    bismillahCard: {
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
    },
    bismillahText: {
        fontSize: 24,
        fontFamily: 'serif',
    },
    verseCard: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
    },
    verseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    verseNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verseNumberText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#10B981',
    },
    verseActions: {
        flexDirection: 'row',
        gap: 8,
    },
    arabicText: {
        fontSize: 28,
        textAlign: 'right',
        fontFamily: 'serif',
        marginBottom: 16,
        lineHeight: 50,
    },
    phoneticText: {
        fontSize: 14,
        fontStyle: 'italic',
        marginBottom: 8,
    },
    translationText: {
        fontSize: 15,
        lineHeight: 24,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    settingsModal: {
        borderRadius: 20,
        padding: 20,
        elevation: 5,
    },
    settingsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    settingLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    settingText: {
        fontSize: 16,
        fontWeight: '500',
    },
    reciterModal: {
        borderRadius: 20,
        padding: 20,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        color: '#EF4444',
        fontWeight: '600',
    },
    reciterItem: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
    },
    reciterItemName: {
        fontSize: 16,
        fontWeight: '500',
    },
});
