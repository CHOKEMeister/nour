import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Play, Pause, SkipForward, SkipBack, Clock, Download } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function PodcastsScreen() {
    const router = useRouter();
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentEpisode, setCurrentEpisode] = useState(1);

    const series = {
        title: "La Vie du Prophète ﷺ",
        author: "Sheikh Nabil Al-Awadi",
        cover: "https://example.com/cover.jpg", // Placeholder
        description: "Une série immersive retraçant la vie du dernier messager, de sa naissance à la Mecque jusqu'à son départ à Médine.",
        episodes: [
            { id: 1, title: "Épisode 1: La Naissance", duration: "45:20", played: false },
            { id: 2, title: "Épisode 2: L'Enfance", duration: "42:15", played: false },
            { id: 3, title: "Épisode 3: Le Mariage", duration: "38:50", played: false },
            { id: 4, title: "Épisode 4: La Révélation", duration: "50:10", played: false },
        ]
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#1E293B" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Podcasts</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Player Card */}
                <View style={styles.playerCard}>
                    <LinearGradient
                        colors={['#1E293B', '#0F172A']}
                        style={styles.playerGradient}
                    >
                        <View style={styles.playerInfo}>
                            <View style={styles.coverPlaceholder}>
                                <Text style={styles.coverIcon}>🎙️</Text>
                            </View>
                            <View style={styles.trackInfo}>
                                <Text style={styles.trackTitle}>{series.episodes[currentEpisode - 1].title}</Text>
                                <Text style={styles.trackAuthor}>{series.author}</Text>
                            </View>
                        </View>

                        <View style={styles.progressBar}>
                            <View style={styles.progressFill} />
                        </View>
                        <View style={styles.timeRow}>
                            <Text style={styles.timeText}>12:45</Text>
                            <Text style={styles.timeText}>{series.episodes[currentEpisode - 1].duration}</Text>
                        </View>

                        <View style={styles.controls}>
                            <TouchableOpacity>
                                <SkipBack size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.playButton}
                                onPress={() => setIsPlaying(!isPlaying)}
                            >
                                {isPlaying ? (
                                    <Pause size={24} color="#1E293B" fill="#1E293B" />
                                ) : (
                                    <Play size={24} color="#1E293B" fill="#1E293B" style={{ marginLeft: 4 }} />
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <SkipForward size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </View>

                {/* Series Info */}
                <View style={styles.seriesInfo}>
                    <Text style={styles.seriesTitle}>{series.title}</Text>
                    <Text style={styles.seriesDescription}>{series.description}</Text>
                </View>

                {/* Episodes List */}
                <Text style={styles.sectionTitle}>Épisodes</Text>
                <View style={styles.episodesList}>
                    {series.episodes.map((episode) => (
                        <TouchableOpacity
                            key={episode.id}
                            style={[styles.episodeCard, currentEpisode === episode.id && styles.episodeCardActive]}
                            onPress={() => setCurrentEpisode(episode.id)}
                        >
                            <View style={styles.episodeLeft}>
                                <View style={[styles.playIconContainer, currentEpisode === episode.id && styles.playIconActive]}>
                                    <Play size={16} color={currentEpisode === episode.id ? "#FFFFFF" : "#10B981"} fill={currentEpisode === episode.id ? "#FFFFFF" : "#10B981"} />
                                </View>
                                <View>
                                    <Text style={[styles.episodeTitle, currentEpisode === episode.id && styles.textActive]}>{episode.title}</Text>
                                    <View style={styles.episodeMeta}>
                                        <Clock size={12} color={currentEpisode === episode.id ? "#94A3B8" : "#94A3B8"} />
                                        <Text style={[styles.episodeDuration, currentEpisode === episode.id && styles.textActiveSub]}>{episode.duration}</Text>
                                    </View>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.downloadButton}>
                                <Download size={20} color={currentEpisode === episode.id ? "#94A3B8" : "#CBD5E1"} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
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
        padding: 20,
        paddingBottom: 40,
    },
    playerCard: {
        height: 240,
        borderRadius: 24,
        marginBottom: 32,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    playerGradient: {
        flex: 1,
        borderRadius: 24,
        padding: 24,
        justifyContent: 'space-between',
    },
    playerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    coverPlaceholder: {
        width: 64,
        height: 64,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    coverIcon: {
        fontSize: 24,
    },
    trackInfo: {
        flex: 1,
    },
    trackTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 4,
        fontFamily: 'Plus Jakarta Sans',
    },
    trackAuthor: {
        fontSize: 14,
        color: '#94A3B8',
    },
    progressBar: {
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        marginBottom: 8,
    },
    progressFill: {
        width: '30%',
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 2,
    },
    timeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    timeText: {
        fontSize: 12,
        color: '#94A3B8',
        fontVariant: ['tabular-nums'],
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
    },
    playButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    seriesInfo: {
        marginBottom: 32,
    },
    seriesTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    seriesDescription: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 22,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 20,
        fontFamily: 'Outfit',
    },
    episodesList: {
        gap: 12,
    },
    episodeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    episodeCardActive: {
        backgroundColor: '#1E293B',
        borderColor: '#1E293B',
    },
    episodeLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    playIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F0FDF4',
        alignItems: 'center',
        justifyContent: 'center',
    },
    playIconActive: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    episodeTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 4,
    },
    textActive: {
        color: '#FFFFFF',
    },
    textActiveSub: {
        color: '#94A3B8',
    },
    episodeMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    episodeDuration: {
        fontSize: 12,
        color: '#64748B',
    },
    downloadButton: {
        padding: 8,
    },
});
