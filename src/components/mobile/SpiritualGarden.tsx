
import React, { useState, useEffect, useRef } from 'react';
import { View, Animated, Easing, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from '@/components/ui/Text'; // Utilisation du composant UI mobile
import { useMockGamificationData } from '@/core/hooks/useMockGamificationData';
import { Droplets, Cloud, Leaf } from 'lucide-react-native'; // Icones natives
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

// Composant Arbre Mobile (View-based pour perf native)
const NativeTree = ({ level, scaleAnim }: { level: number, scaleAnim: any }) => {
    return (
        <Animated.View style={{ transform: [{ scale: scaleAnim }], alignItems: 'center', justifyContent: 'flex-end' }}>
            {/* Feuillage */}
            <View className="absolute -top-32 w-40 h-40 bg-emerald-500 rounded-full shadow-sm z-10" />
            <View className="absolute -top-24 -left-12 w-28 h-28 bg-emerald-400 rounded-full shadow-sm z-0" />
            <View className="absolute -top-24 -right-12 w-28 h-28 bg-emerald-600 rounded-full shadow-sm z-0" />
            
            {/* Fruits (Vues natives simples) */}
            {level > 5 && <View className="absolute -top-20 right-4 w-4 h-4 bg-red-500 rounded-full z-20 border border-red-700" />}
            {level > 10 && <View className="absolute -top-28 left-2 w-4 h-4 bg-red-500 rounded-full z-20 border border-red-700" />}

            {/* Tronc */}
            <View className="w-10 h-40 bg-amber-800 rounded-lg border-l-4 border-amber-900/30" />
        </Animated.View>
    );
};

export const SpiritualGardenMobile: React.FC = () => {
    const { gamificationData } = useMockGamificationData();
    const [isWatering, setIsWatering] = useState(false);
    
    // Animations natives
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rainAnim = useRef(new Animated.Value(0)).current;

    const handleWater = () => {
        if (isWatering) return;
        
        setIsWatering(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

        // Séquence d'animation
        Animated.parallel([
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 1.05, duration: 200, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
            ]),
            Animated.sequence([
                Animated.timing(rainAnim, { toValue: 1, duration: 0, useNativeDriver: true }),
                Animated.timing(rainAnim, { toValue: 0, duration: 1000, easing: Easing.linear, useNativeDriver: true }),
            ])
        ]).start(() => setIsWatering(false));
    };

    // Interpolation pour la pluie
    const rainTranslateY = rainAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [200, -50] // Tombe vers le bas
    });

    return (
        <View className="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-md w-full">
            <View className="flex-row justify-between items-center mb-4">
                <View>
                    <Text variant="h2" className="text-slate-800 dark:text-white">Mon Jardin</Text>
                    <Text className="text-slate-500 dark:text-slate-400 text-xs">Version Mobile Native</Text>
                </View>
                <View className="bg-emerald-100 px-3 py-1 rounded-full">
                    <Text className="text-emerald-700 font-bold text-xs">Niv. {gamificationData.level}</Text>
                </View>
            </View>

            {/* Scène Mobile */}
            <View className="h-80 w-full bg-sky-200 rounded-2xl overflow-hidden relative items-center justify-end border-2 border-white dark:border-slate-700">
                
                {/* Ciel */}
                <View className="absolute top-4 right-4 opacity-80">
                    <Cloud color="white" size={40} fill="white" />
                </View>
                <View className="absolute top-12 left-8 opacity-60">
                    <Cloud color="white" size={30} fill="white" />
                </View>

                {/* Arbre */}
                <View className="mb-6 z-10">
                    <NativeTree level={gamificationData.level} scaleAnim={scaleAnim} />
                </View>

                {/* Sol */}
                <View className="absolute bottom-0 w-full h-16 bg-emerald-600" />

                {/* Pluie (Animated View) */}
                <Animated.View 
                    style={{ 
                        position: 'absolute', 
                        top: 0, left: 0, right: 0, bottom: 0, 
                        opacity: rainAnim,
                        transform: [{ translateY: rainTranslateY }],
                        zIndex: 20,
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    pointerEvents="none"
                >
                    <Droplets color="#60A5FA" size={64} />
                </Animated.View>

                {/* Bouton Action */}
                <TouchableOpacity 
                    onPress={handleWater}
                    activeOpacity={0.8}
                    className="absolute bottom-4 right-4 w-14 h-14 bg-blue-500 rounded-full items-center justify-center shadow-lg z-30"
                >
                    <Droplets color="white" size={24} fill="white" />
                </TouchableOpacity>
            </View>

            {/* Stats Mobile */}
            <View className="flex-row mt-4 gap-2">
                <View className="flex-1 bg-slate-50 dark:bg-slate-700 p-3 rounded-xl items-center">
                    <Text className="font-bold text-xl text-slate-800 dark:text-white">12</Text>
                    <Text className="text-[10px] text-slate-400 uppercase">Série</Text>
                </View>
                <View className="flex-1 bg-slate-50 dark:bg-slate-700 p-3 rounded-xl items-center">
                    <Text className="font-bold text-xl text-emerald-600">{gamificationData.xp}</Text>
                    <Text className="text-[10px] text-slate-400 uppercase">XP</Text>
                </View>
            </View>
        </View>
    );
};
