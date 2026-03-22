import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, PanResponder, Dimensions, Text, Animated } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useData } from '../../context/DataContext';

const { width } = Dimensions.get('window');
const CANVAS_SIZE = width - 64; // Padding

interface Point {
    x: number;
    y: number;
}

interface LetterTracingProps {
    letter: string;
    onComplete: () => void;
    strokeColor?: string;
}

export default function LetterTracing({ letter, onComplete, strokeColor = '#10B981' }: LetterTracingProps) {
    const { theme } = useData();
    const isDark = theme === 'dark';

    const [paths, setPaths] = useState<string[]>([]);
    const [currentPath, setCurrentPath] = useState<string>('');
    const [points, setPoints] = useState<Point[]>([]);
    const [isCompleted, setIsCompleted] = useState(false);

    // Animation for success
    const successScale = useRef(new Animated.Value(1)).current;
    const successOpacity = useRef(new Animated.Value(0)).current;

    // Simple validation logic: check if enough points are drawn
    // In a real app, we would compare against a template path
    const validateDrawing = () => {
        if (points.length > 50) { // Arbitrary threshold for demo
            setIsCompleted(true);
            animateSuccess();
            onComplete();
        }
    };

    const animateSuccess = () => {
        Animated.parallel([
            Animated.sequence([
                Animated.timing(successScale, {
                    toValue: 1.2,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(successScale, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(successOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            })
        ]).start();
    };

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: (evt) => {
                const { locationX, locationY } = evt.nativeEvent;
                const startPoint = `M${locationX},${locationY}`;
                setCurrentPath(startPoint);
                setPoints((prev) => [...prev, { x: locationX, y: locationY }]);
            },
            onPanResponderMove: (evt) => {
                const { locationX, locationY } = evt.nativeEvent;
                // Basic bounds checking
                if (locationX >= 0 && locationX <= CANVAS_SIZE && locationY >= 0 && locationY <= CANVAS_SIZE) {
                    const newPoint = `L${locationX},${locationY}`;
                    setCurrentPath((prev) => prev + newPoint);
                    setPoints((prev) => [...prev, { x: locationX, y: locationY }]);
                }
            },
            onPanResponderRelease: () => {
                if (currentPath) {
                    setPaths((prev) => [...prev, currentPath]);
                    setCurrentPath('');
                    validateDrawing();
                }
            },
        })
    ).current;

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.canvasContainer,
                    {
                        backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                        borderColor: isDark ? '#334155' : '#E2E8F0'
                    }
                ]}
                {...(!isCompleted ? panResponder.panHandlers : {})}
            >
                {/* Template Letter (Ghost) */}
                <View style={styles.letterContainer}>
                    <Text style={[styles.ghostLetter, { color: isDark ? '#334155' : '#E2E8F0' }]}>
                        {letter}
                    </Text>
                </View>

                {/* Drawing Canvas */}
                <Svg height={CANVAS_SIZE} width={CANVAS_SIZE} style={styles.svg}>
                    {paths.map((d, index) => (
                        <Path
                            key={index}
                            d={d}
                            stroke={strokeColor}
                            strokeWidth={12}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                        />
                    ))}
                    {currentPath ? (
                        <Path
                            d={currentPath}
                            stroke={strokeColor}
                            strokeWidth={12}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                        />
                    ) : null}
                </Svg>

                {/* Success Overlay */}
                <Animated.View
                    style={[
                        styles.successOverlay,
                        {
                            opacity: successOpacity,
                            transform: [{ scale: successScale }]
                        }
                    ]}
                    pointerEvents="none"
                >
                    <Text style={styles.successText}>✨ Excellent !</Text>
                </Animated.View>
            </View>

            <Text style={[styles.instruction, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                {isCompleted ? "Bravo ! Continuez." : "Tracez la lettre avec votre doigt"}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    canvasContainer: {
        width: CANVAS_SIZE,
        height: CANVAS_SIZE,
        borderRadius: 24,
        borderWidth: 2,
        overflow: 'hidden',
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    letterContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 0,
    },
    ghostLetter: {
        fontSize: 200,
        fontFamily: 'Amiri', // Ensure this font is loaded or use system font
        opacity: 0.5,
    },
    svg: {
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1,
        backgroundColor: 'transparent',
    },
    instruction: {
        marginTop: 16,
        fontSize: 16,
        textAlign: 'center',
        fontFamily: 'Plus Jakarta Sans',
    },
    successOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        zIndex: 2,
    },
    successText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#10B981',
        fontFamily: 'Outfit',
    }
});
