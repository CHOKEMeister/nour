
import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import { radius } from '../../constants/theme';

interface AnimatedPrayerStepProps {
    source: any; // URL or require()
    style?: any;
}

export function AnimatedPrayerStep({ source, style }: AnimatedPrayerStepProps) {
    const animation = useRef<LottieView>(null);

    useEffect(() => {
        // Jouer l'animation en boucle
        animation.current?.play();
    }, []);

    return (
        <View style={[styles.container, style]}>
            <LottieView
                autoPlay
                ref={animation}
                style={styles.lottie}
                source={source}
                loop={true}
                resizeMode="cover"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        aspectRatio: 1, // Carré pour l'animation
        backgroundColor: 'transparent',
        borderRadius: radius.xl,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottie: {
        width: '100%',
        height: '100%',
    },
});
