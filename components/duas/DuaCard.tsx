import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Dua } from '../../types';
import { Heart, PlayCircle } from 'lucide-react-native';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

interface DuaCardProps {
    dua: Dua;
    onPress: (dua: Dua) => void;
    onToggleFavorite: (id: number) => void;
}

export const DuaCard: React.FC<DuaCardProps> = ({ dua, onPress, onToggleFavorite }) => {
    return (
        <TouchableOpacity onPress={() => onPress(dua)} style={styles.card} activeOpacity={0.8}>
            <View style={styles.headerRow}>
                <View style={styles.titleBlock}>
                    <Text style={styles.title} numberOfLines={1}>{dua.titleFr}</Text>
                    <Text style={styles.category}>{dua.categoryId}</Text>
                </View>
                <TouchableOpacity onPress={() => onToggleFavorite(dua.id)} style={styles.heartBtn}>
                    <Heart
                        size={18}
                        color={dua.isFavorite ? '#EF4444' : darkTheme.textMuted}
                        fill={dua.isFavorite ? '#EF4444' : 'none'}
                    />
                </TouchableOpacity>
            </View>

            <Text style={styles.arabic} numberOfLines={2}>{dua.titleAr}</Text>

            <View style={styles.footer}>
                {dua.audioUrl && (
                    <View style={styles.audioBadge}>
                        <PlayCircle size={14} color={darkTheme.primary} />
                        <Text style={styles.audioText}>Audio</Text>
                    </View>
                )}
                <Text style={styles.countText}>Lu {dua.recitedCount} fois</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: darkTheme.glass,
        borderRadius: radius.xl,
        padding: spacing.lg,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.sm,
    },
    titleBlock: { flex: 1, marginRight: spacing.md },
    title: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    category: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 2 },
    heartBtn: { padding: 4 },
    arabic: {
        textAlign: 'right',
        fontSize: 20,
        lineHeight: 36,
        color: darkTheme.text,
        marginBottom: spacing.md,
    },
    footer: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    audioBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    audioText: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.semibold },
    countText: { fontSize: fs.xs, color: darkTheme.textMuted },
});
