import React from 'react';
import { TouchableOpacity } from 'react-native';
import { View } from '../ui/View';
import { Text } from '../ui/Text';
import { Dua } from '../../types';
import { Heart, PlayCircle } from 'lucide-react-native';

import { useData } from '../../context/DataContext';

interface DuaCardProps {
    dua: Dua;
    onPress: (dua: Dua) => void;
    onToggleFavorite: (id: number) => void;
}

export const DuaCard: React.FC<DuaCardProps> = ({ dua, onPress, onToggleFavorite }) => {
    const { theme } = useData();
    const isDark = theme === 'dark';

    const cardBg = isDark ? '#1E293B' : '#FFFFFF';
    const borderColor = isDark ? '#334155' : '#F1F5F9';
    const textColor = isDark ? '#F1F5F9' : '#1E293B';
    const subTextColor = isDark ? '#94A3B8' : '#64748B';

    return (
        <TouchableOpacity onPress={() => onPress(dua)} activeOpacity={0.7}>
            <View style={{
                backgroundColor: cardBg,
                padding: 16,
                borderRadius: 12,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: borderColor,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 2
            }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <View style={{ flex: 1, marginRight: 16 }}>
                        <Text variant="h3" numberOfLines={1} style={{ color: textColor }}>{dua.titleFr}</Text>
                        <Text variant="caption" style={{ marginTop: 4, color: subTextColor }}>{dua.categoryId}</Text>
                    </View>
                    <TouchableOpacity onPress={() => onToggleFavorite(dua.id)}>
                        <Heart
                            size={20}
                            color={dua.isFavorite ? "#EF4444" : "#94A3B8"}
                            fill={dua.isFavorite ? "#EF4444" : "none"}
                        />
                    </TouchableOpacity>
                </View>

                <Text style={{
                    textAlign: 'right',
                    fontFamily: 'Amiri',
                    fontSize: 20,
                    marginBottom: 12,
                    color: isDark ? '#E2E8F0' : '#334155'
                }} numberOfLines={2}>
                    {dua.titleAr}
                </Text>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                    {dua.audioUrl && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
                            <PlayCircle size={16} color="#10B981" />
                            <Text variant="small" style={{ marginLeft: 4, color: '#10B981' }}>Audio</Text>
                        </View>
                    )}
                    <Text variant="small" style={{ color: subTextColor }}>
                        Lu {dua.recitedCount} fois
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};
