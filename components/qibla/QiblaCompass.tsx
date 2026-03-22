import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import Svg, { Circle, Line, Path, G, Text as SvgText } from 'react-native-svg';
import { useData } from '../../context/DataContext';

const { width } = Dimensions.get('window');
const COMPASS_SIZE = Math.min(width * 0.7, 300);
const RADIUS = COMPASS_SIZE / 2;

interface QiblaCompassProps {
    qiblaDirection: number;
    currentHeading: number;
    isAligned: boolean;
}

const AnimatedG = Animated.createAnimatedComponent(G);

export default function QiblaCompass({ qiblaDirection, currentHeading, isAligned }: QiblaCompassProps) {
    const { theme } = useData();
    const isDark = theme === 'dark';

    const rotation = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    // Animation de rotation de la boussole
    useEffect(() => {
        Animated.spring(rotation, {
            toValue: -currentHeading,
            useNativeDriver: true,
            friction: 8,
            tension: 40,
        }).start();
    }, [currentHeading]);

    // Animation quand aligné
    useEffect(() => {
        if (isAligned) {
            // Pulse effect
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.05,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();

            // Glow effect
            Animated.loop(
                Animated.sequence([
                    Animated.timing(glowAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: false,
                    }),
                    Animated.timing(glowAnim, {
                        toValue: 0,
                        duration: 1000,
                        useNativeDriver: false,
                    }),
                ])
            ).start();
        } else {
            glowAnim.setValue(0);
        }
    }, [isAligned]);

    const compassColor = isAligned ? '#10B981' : (isDark ? '#475569' : '#94A3B8');
    const glowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.3],
    });

    return (
        <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
            {/* Glow effect when aligned */}
            {isAligned && (
                <Animated.View
                    style={[
                        styles.glow,
                        {
                            opacity: glowOpacity,
                            width: COMPASS_SIZE + 40,
                            height: COMPASS_SIZE + 40,
                            borderRadius: (COMPASS_SIZE + 40) / 2,
                            backgroundColor: '#10B981',
                        },
                    ]}
                />
            )}

            <Svg width={COMPASS_SIZE} height={COMPASS_SIZE}>
                {/* Cercle extérieur */}
                <Circle
                    cx={RADIUS}
                    cy={RADIUS}
                    r={RADIUS - 10}
                    stroke={compassColor}
                    strokeWidth={3}
                    fill="transparent"
                />

                {/* Cercle intérieur */}
                <Circle
                    cx={RADIUS}
                    cy={RADIUS}
                    r={RADIUS - 30}
                    stroke={compassColor}
                    strokeWidth={1}
                    fill="transparent"
                    opacity={0.3}
                />

                {/* Points cardinaux rotatifs */}
                <AnimatedG
                    rotation={rotation}
                    origin={`${RADIUS}, ${RADIUS}`}
                >
                    {/* Marqueurs N, S, E, O */}
                    {renderCardinalMarkers(RADIUS, compassColor)}

                    {/* Ticks de graduation */}
                    {renderTicks(RADIUS, compassColor)}
                </AnimatedG>

                {/* Flèche Qibla (fixe, pointe toujours vers la Qibla) */}
                <AnimatedG
                    rotation={qiblaDirection - currentHeading}
                    origin={`${RADIUS}, ${RADIUS}`}
                >
                    <Path
                        d={`M ${RADIUS} ${RADIUS - 80} 
                L ${RADIUS - 15} ${RADIUS - 40}
                L ${RADIUS} ${RADIUS - 50}
                L ${RADIUS + 15} ${RADIUS - 40}
                Z`}
                        fill={isAligned ? '#10B981' : '#EF4444'}
                        stroke={isAligned ? '#059669' : '#DC2626'}
                        strokeWidth={2}
                    />
                    {/* Tige de la flèche */}
                    <Line
                        x1={RADIUS}
                        y1={RADIUS - 50}
                        x2={RADIUS}
                        y2={RADIUS + 60}
                        stroke={isAligned ? '#10B981' : '#EF4444'}
                        strokeWidth={3}
                        strokeLinecap="round"
                    />
                </AnimatedG>

                {/* Point central */}
                <Circle
                    cx={RADIUS}
                    cy={RADIUS}
                    r={6}
                    fill={compassColor}
                />
            </Svg>

            {/* Label d'état */}
            <View style={styles.statusContainer}>
                <Text
                    style={[
                        styles.statusText,
                        {
                            color: isAligned ? '#10B981' : (isDark ? '#94A3B8' : '#64748B'),
                        },
                    ]}
                >
                    {isAligned ? '✓ Aligné' : 'Recherche...'}
                </Text>
            </View>
        </Animated.View>
    );
}

// Rendu des marqueurs cardinaux
function renderCardinalMarkers(radius: number, color: string) {
    const labels = ['N', 'E', 'S', 'O'];
    const angles = [0, 90, 180, 270];

    return labels.map((label, index) => {
        const angle = angles[index];
        const radian = (angle - 90) * Math.PI / 180;
        const x = radius + (radius - 20) * Math.cos(radian);
        const y = radius + (radius - 20) * Math.sin(radian);

        return (
            <G key={label}>
                <Circle cx={x} cy={y} r={18} fill={color} opacity={0.2} />
                <SvgText
                    x={x}
                    y={y + 6}
                    fontSize="14"
                    fontWeight="bold"
                    fill={color}
                    textAnchor="middle"
                >
                    {label}
                </SvgText>
            </G>
        );
    });
}

// Rendu des graduations
function renderTicks(radius: number, color: string) {
    const ticks = [];
    for (let i = 0; i < 360; i += 10) {
        const angle = (i - 90) * Math.PI / 180;
        const isMajor = i % 30 === 0;

        const startRadius = radius - (isMajor ? 45 : 40);
        const endRadius = radius - 30;

        const x1 = radius + startRadius * Math.cos(angle);
        const y1 = radius + startRadius * Math.sin(angle);
        const x2 = radius + endRadius * Math.cos(angle);
        const y2 = radius + endRadius * Math.sin(angle);

        ticks.push(
            <Line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth={isMajor ? 2 : 1}
                opacity={isMajor ? 0.8 : 0.4}
            />
        );
    }
    return ticks;
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    glow: {
        position: 'absolute',
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
        elevation: 10,
    },
    statusContainer: {
        marginTop: 16,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    statusText: {
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Plus Jakarta Sans',
    },
});
