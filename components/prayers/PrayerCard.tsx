import React from 'react';
import { View } from '../ui/View';
import { Text } from '../ui/Text';
import { Button } from '../ui/Button';
import { Prayer } from '../../types';
import { Check, Clock } from 'lucide-react-native';

interface PrayerCardProps {
    prayer: Prayer;
    onToggle: (id: string) => void;
}

export const PrayerCard: React.FC<PrayerCardProps> = ({ prayer, onToggle }) => {
    return (
        <View className={`flex-row items-center justify-between p-4 rounded-xl mb-3 border ${prayer.completed ? 'bg-primary/10 border-primary/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700'}`}>
            <View className="flex-row items-center gap-3">
                <View className={`w-10 h-10 rounded-full items-center justify-center ${prayer.completed ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-700'}`}>
                    {prayer.completed ? (
                        <Check size={20} color="white" />
                    ) : (
                        <Clock size={20} color="#94A3B8" />
                    )}
                </View>
                <View>
                    <Text variant="h3" className={prayer.completed ? 'text-primary' : ''}>{prayer.name}</Text>
                    <Text variant="caption">{prayer.time}</Text>
                </View>
            </View>

            <Button
                title={prayer.completed ? "Fait" : "Valider"}
                variant={prayer.completed ? "ghost" : "primary"}
                size="sm"
                onPress={() => onToggle(prayer.id || '')}
                className={prayer.completed ? "opacity-50" : ""}
            />
        </View>
    );
};
