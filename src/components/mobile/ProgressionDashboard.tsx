
import React from 'react';
import { View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useData } from '@/core/context/DataContext';
import { Text } from '@/components/ui/Text';
import { SacredGeometry } from '../shared/SacredGeometry'; // Note: Adapt if needed for pure native, but works for web-view

const { width } = Dimensions.get('window');

export const ProgressionDashboardMobile: React.FC = () => {
    const { gamification, streak } = useData();
    const progress = (gamification.xp / gamification.xpToNextLevel) * 100;

    return (
        <View className="flex-1 bg-[#F8FAFC] dark:bg-slate-900">
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                
                {/* Hero Section */}
                <View className="items-center pt-8 pb-8">
                    <SacredGeometry level={gamification.level} progress={progress} size={width * 0.7} />
                    <Text className="mt-6 text-slate-500 dark:text-slate-400 text-center px-10">
                        "La lumière de la foi grandit avec chaque acte sincère."
                    </Text>
                </View>

                {/* Stats Grid */}
                <View className="flex-row flex-wrap justify-between px-4 gap-4">
                    <View className="w-[48%] bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <Text className="text-2xl font-bold text-amber-500">{streak.currentDays}</Text>
                        <Text className="text-xs text-slate-400 uppercase font-bold mt-1">Jours de Série</Text>
                    </View>
                    <View className="w-[48%] bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <Text className="text-2xl font-bold text-emerald-500">{gamification.totalDeeds}</Text>
                        <Text className="text-xs text-slate-400 uppercase font-bold mt-1">Bonnes Actions</Text>
                    </View>
                </View>

                {/* Next Milestone */}
                <View className="mx-4 mt-6 bg-indigo-600 rounded-2xl p-6 shadow-lg relative overflow-hidden">
                    <View className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10" />
                    <Text className="text-white font-bold text-lg mb-1">Prochain Palier</Text>
                    <Text className="text-indigo-200 text-sm mb-4">Il vous manque {gamification.xpToNextLevel - gamification.xp} points pour atteindre le niveau {gamification.level + 1}.</Text>
                    <View className="h-2 bg-indigo-900 rounded-full w-full">
                        <View className="h-full bg-white rounded-full" style={{ width: `${progress}%` }} />
                    </View>
                </View>

            </ScrollView>
        </View>
    );
};
