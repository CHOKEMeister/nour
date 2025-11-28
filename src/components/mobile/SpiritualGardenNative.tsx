
import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Animated, Easing, Image } from 'react-native';
import { Text } from '../../../components/ui/Text';
import { useData } from '../../../context/DataContext';
import { useMockGamificationData } from '../../../hooks/useMockGamificationData';
import { Cloud, Droplets, Trophy, Flame, Leaf } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

// Composant Arbre Simplifié pour Mobile (En prod, utiliser un SVG via react-native-svg)
const TreeNative = ({ level, scaleAnim }: { level: number, scaleAnim: any }) => (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], alignItems: 'center' }}>
        {/* Feuillage */}
        <View className="w-32 h-32 bg-emerald-500 rounded-full shadow-lg absolute -top-20 z-10" />
        <View className="w-24 h-24 bg-emerald-400 rounded-full shadow-sm absolute -top-24 -left-10 z-10 opacity-80" />
        <View className="w-24 h-24 bg-emerald-600 rounded-full shadow-sm absolute -top-24 -right-10 z-10 opacity-80" />
        
        {/* Fruits (Conditionnels) */}
        {level > 5 && <View className="w-4 h-4 bg-red-400 rounded-full absolute -top-16 right-0 z-20" />}
        {level > 10 && <View className="w-4 h-4 bg-red-400 rounded-full absolute -top-24 left-0 z-20" />}

        {/* Tronc */}
        <View className="w-8 h-32 bg-amber-800 rounded-lg" />
    </Animated.View>
);

export const SpiritualGardenNative = () => {
    const { gamificationData } = useMockGamificationData();
    const [isWatering, setIsWatering] = useState(false);
    
    // Animations Values
    const scaleAnim = new Animated.Value(1);
    const rainAnim = new Animated.Value(0);

    const handleWater = () => {
        if (isWatering) return;
        setIsWatering(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

        // Animation séquence
        Animated.parallel([
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 1.1, duration: 200, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            ]),
            Animated.sequence([
                Animated.timing(rainAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
                Animated.timing(rainAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
            ])
        ]).start(() => setIsWatering(false));
    };

    return (
        <View className="w-full">
            {/* Scène du Jardin */}
            <View className="h-80 w-full rounded-3xl bg-sky-200 overflow-hidden relative items-center justify-end shadow-sm mb-6 border-4 border-white">
                {/* Ciel / Soleil */}
                <View className="absolute top-6 right-6 w-16 h-16 bg-yellow-300 rounded-full opacity-80" />
                <View className="absolute top-10 left-10 opacity-60"><Cloud size={40} color="white" /></View>
                
                {/* Arbre */}
                <View className="mb-4 z-10">
                    <TreeNative level={gamificationData.level} scaleAnim={scaleAnim} />
                </View>

                {/* Sol */}
                <View className="absolute bottom-0 w-full h-12 bg-emerald-600" />

                {/* Pluie Overlay */}
                <Animated.View 
                    style={{ 
                        position: 'absolute', inset: 0, opacity: rainAnim, 
                        backgroundColor: 'rgba(59, 130, 246, 0.1)', 
                        alignItems: 'center', paddingTop: 40 
                    }}
                    pointerEvents="none"
                >
                    <Droplets size={60} color="#60A5FA" />
                </Animated.View>

                {/* Bouton Arroser Flottant */}
                <TouchableOpacity 
                    onPress={handleWater}
                    activeOpacity={0.8}
                    className="absolute -bottom-8 w-16 h-16 bg-blue-500 rounded-full border-4 border-white shadow-lg items-center justify-center z-50"
                >
                    <Droplets size={28} color="white" fill="white" />
                </TouchableOpacity>
            </View>

            {/* Stats Cards (Native Style) */}
            <View className="flex-row justify-between mt-8 gap-3">
                <View className="flex-1 bg-white p-3 rounded-2xl items-center shadow-sm border border-slate-100">
                    <View className="w-8 h-8 bg-orange-100 rounded-full items-center justify-center mb-2">
                        <Flame size={16} color="#EA580C" />
                    </View>
                    <Text className="font-bold text-lg text-slate-800">12</Text>
                    <Text className="text-[10px] font-bold text-slate-400 uppercase">Série</Text>
                </View>
                <View className="flex-1 bg-white p-3 rounded-2xl items-center shadow-sm border border-slate-100">
                    <View className="w-8 h-8 bg-emerald-100 rounded-full items-center justify-center mb-2">
                        <Leaf size={16} color="#059669" />
                    </View>
                    <Text className="font-bold text-lg text-slate-800">{gamificationData.xp}</Text>
                    <Text className="text-[10px] font-bold text-slate-400 uppercase">XP</Text>
                </View>
                <View className="flex-1 bg-white p-3 rounded-2xl items-center shadow-sm border border-slate-100">
                    <View className="w-8 h-8 bg-yellow-100 rounded-full items-center justify-center mb-2">
                        <Trophy size={16} color="#CA8A04" />
                    </View>
                    <Text className="font-bold text-lg text-slate-800">5</Text>
                    <Text className="text-[10px] font-bold text-slate-400 uppercase">Niveau</Text>
                </View>
            </View>
        </View>
    );
};
