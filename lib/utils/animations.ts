/**
 * Bibliothèque d'animations réutilisables pour Nour
 * Presets d'animation, hooks, et utilitaires
 */
import { useRef, useEffect, useCallback } from 'react';
import { Animated, Easing, AccessibilityInfo } from 'react-native';

// ─── Animation Presets ────────────────────────────────────────
// Chaque preset retourne une config Animated.timing/spring prête à l'emploi

export const AnimationPresets = {
    /** Fondu d'entrée classique */
    fadeIn: (value: Animated.Value, duration = 400, delay = 0): Animated.CompositeAnimation =>
        Animated.timing(value, {
            toValue: 1,
            duration,
            delay,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }),

    /** Fondu de sortie */
    fadeOut: (value: Animated.Value, duration = 300, delay = 0): Animated.CompositeAnimation =>
        Animated.timing(value, {
            toValue: 0,
            duration,
            delay,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
        }),

    /** Glissement vers le haut avec fondu */
    slideUp: (translateY: Animated.Value, duration = 500, delay = 0): Animated.CompositeAnimation =>
        Animated.timing(translateY, {
            toValue: 0,
            duration,
            delay,
            easing: Easing.out(Easing.back(1.2)),
            useNativeDriver: true,
        }),

    /** Glissement vers le bas (sortie) */
    slideDown: (translateY: Animated.Value, toValue = 100, duration = 300): Animated.CompositeAnimation =>
        Animated.timing(translateY, {
            toValue,
            duration,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
        }),

    /** Zoom d'entrée avec rebond (spring) */
    scaleIn: (value: Animated.Value, tension = 65, friction = 7): Animated.CompositeAnimation =>
        Animated.spring(value, {
            toValue: 1,
            tension,
            friction,
            useNativeDriver: true,
        }),

    /** Pulse continu (loop) */
    pulse: (value: Animated.Value, minScale = 0.95, maxScale = 1.05, duration = 1200): Animated.CompositeAnimation =>
        Animated.loop(
            Animated.sequence([
                Animated.timing(value, {
                    toValue: maxScale,
                    duration: duration / 2,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(value, {
                    toValue: minScale,
                    duration: duration / 2,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
            ])
        ),

    /** Shimmer/glow continu */
    shimmer: (value: Animated.Value, duration = 2000): Animated.CompositeAnimation =>
        Animated.loop(
            Animated.sequence([
                Animated.timing(value, {
                    toValue: 1,
                    duration,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(value, {
                    toValue: 0,
                    duration,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
            ])
        ),

    /** Rebond (attention getter) */
    bounce: (value: Animated.Value, toValue = -12, duration = 600): Animated.CompositeAnimation =>
        Animated.sequence([
            Animated.timing(value, {
                toValue,
                duration: duration * 0.4,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.spring(value, {
                toValue: 0,
                tension: 120,
                friction: 4,
                useNativeDriver: true,
            }),
        ]),
};

// ─── Stagger Utility ──────────────────────────────────────────

/**
 * Anime une liste d'éléments en cascade
 * @param values - Array d'Animated.Value (un par élément)
 * @param staggerDelay - Délai entre chaque élément (ms)
 * @param animation - Fonction qui crée l'animation pour chaque valeur
 */
export function stagger(
    values: Animated.Value[],
    staggerDelay: number = 80,
    animation: (value: Animated.Value, index: number) => Animated.CompositeAnimation = (v) => AnimationPresets.fadeIn(v)
): Animated.CompositeAnimation {
    return Animated.stagger(
        staggerDelay,
        values.map((v, i) => animation(v, i))
    );
}

/**
 * Anime entrée combinée (fade + slide) en parallèle
 */
export function combinedEntrance(
    opacity: Animated.Value,
    translateY: Animated.Value,
    duration = 500,
    delay = 0
): Animated.CompositeAnimation {
    return Animated.parallel([
        AnimationPresets.fadeIn(opacity, duration, delay),
        AnimationPresets.slideUp(translateY, duration, delay),
    ]);
}

/**
 * Anime entrée combinée (fade + scale) en parallèle
 */
export function popIn(
    opacity: Animated.Value,
    scale: Animated.Value,
    delay = 0
): Animated.CompositeAnimation {
    return Animated.parallel([
        AnimationPresets.fadeIn(opacity, 300, delay),
        AnimationPresets.scaleIn(scale),
    ]);
}

// ─── Hooks ────────────────────────────────────────────────────

/**
 * Hook pour animation d'entrée au montage
 * @returns { opacity, translateY, style } — spread dans votre Animated.View
 */
export function useAnimatedMount(duration = 500, delay = 0, slideDistance = 30) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(slideDistance)).current;

    useEffect(() => {
        combinedEntrance(opacity, translateY, duration, delay).start();
    }, []);

    return {
        opacity,
        translateY,
        style: {
            opacity,
            transform: [{ translateY }],
        },
    };
}

/**
 * Hook pour animer une liste d'éléments en cascade
 * @param count - Nombre d'éléments à animer
 * @param staggerDelay - Délai entre chaque élément
 */
export function useStaggeredMount(count: number, staggerDelay = 80) {
    const values = useRef(
        Array.from({ length: count }, () => new Animated.Value(0))
    ).current;

    const translateValues = useRef(
        Array.from({ length: count }, () => new Animated.Value(20))
    ).current;

    useEffect(() => {
        Animated.stagger(
            staggerDelay,
            values.map((v, i) =>
                Animated.parallel([
                    AnimationPresets.fadeIn(v, 400),
                    AnimationPresets.slideUp(translateValues[i], 400),
                ])
            )
        ).start();
    }, []);

    return values.map((opacity, i) => ({
        opacity,
        style: {
            opacity,
            transform: [{ translateY: translateValues[i] }],
        },
    }));
}

/**
 * Hook pour pulse continu (ex: icône de prière)
 */
export function usePulse(minScale = 0.95, maxScale = 1.05, duration = 1200) {
    const scale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        AnimationPresets.pulse(scale, minScale, maxScale, duration).start();
        return () => scale.stopAnimation();
    }, []);

    return {
        scale,
        style: { transform: [{ scale }] },
    };
}

/**
 * Hook pour shimmer/glow
 */
export function useShimmer(duration = 2000) {
    const value = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        AnimationPresets.shimmer(value, duration).start();
        return () => value.stopAnimation();
    }, []);

    const opacity = value.interpolate({
        inputRange: [0, 1],
        outputRange: [0.4, 1],
    });

    return { value, opacity };
}

/**
 * Hook pour vérifier si l'utilisateur préfère les mouvements réduits
 */
export function useReducedMotion() {
    const isReduced = useRef(false);

    useEffect(() => {
        const listener = AccessibilityInfo.addEventListener(
            'reduceMotionChanged',
            (reduceMotionEnabled) => {
                isReduced.current = reduceMotionEnabled;
            }
        );

        AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
            isReduced.current = enabled;
        });

        return () => listener.remove();
    }, []);

    return isReduced;
}

// ─── Timing Constants ─────────────────────────────────────────

export const TIMING = {
    instant: 100,
    fast: 200,
    normal: 400,
    slow: 600,
    verySlow: 1000,
    stagger: 80,
} as const;

export const SPRING = {
    gentle: { tension: 40, friction: 7 },
    snappy: { tension: 100, friction: 8 },
    bouncy: { tension: 120, friction: 4 },
    default: { tension: 65, friction: 7 },
} as const;
