
import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react-native';
import { darkTheme, radius } from '../../constants/theme';

interface PrayerVideoPlayerProps {
    source: any; // require('path/to/video') or { uri: '...' }
    poster?: any;
    style?: any;
}

export function PrayerVideoPlayer({ source, poster, style }: PrayerVideoPlayerProps) {
    const video = useRef<Video>(null);
    const [status, setStatus] = useState<any>({});
    const [isMuted, setIsMuted] = useState(false);

    const togglePlay = () => {
        if (status.isPlaying) {
            video.current?.pauseAsync();
        } else {
            video.current?.playAsync();
        }
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    const replay = () => {
        video.current?.replayAsync();
    };

    return (
        <View style={[styles.container, style]}>
            <Video
                ref={video}
                style={styles.video}
                source={source}
                useNativeControls={false}
                resizeMode={ResizeMode.COVER}
                isLooping
                isMuted={isMuted}
                onPlaybackStatusUpdate={status => setStatus(() => status)}
                posterSource={poster}
                posterStyle={{ resizeMode: 'cover' }}
                usePoster={!!poster}
            />

            {/* Controls Overlay */}
            <View style={styles.controls}>
                <TouchableOpacity style={styles.controlButton} onPress={togglePlay}>
                    {status.isPlaying ? (
                        <Pause size={24} color="#FFF" fill="#FFF" />
                    ) : (
                        <Play size={24} color="#FFF" fill="#FFF" />
                    )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.controlButton} onPress={replay}>
                    <RotateCcw size={20} color="#FFF" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.controlButton} onPress={toggleMute}>
                    {isMuted ? (
                        <VolumeX size={20} color="#FFF" />
                    ) : (
                        <Volume2 size={20} color="#FFF" />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
        borderRadius: radius.xl,
        overflow: 'hidden',
        position: 'relative',
    },
    video: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    controls: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        flexDirection: 'row',
        gap: 8,
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 6,
        borderRadius: 20,
    },
    controlButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
    }
});
