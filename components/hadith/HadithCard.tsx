import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Bookmark, Share2, Copy } from 'lucide-react-native';
import { useData } from '../../context/DataContext';
import { Hadith } from '../../lib/data/hadiths';

interface HadithCardProps {
    hadith: Hadith;
}

export default function HadithCard({ hadith }: HadithCardProps) {
    const { theme } = useData();
    const isDark = theme === 'dark';

    return (
        <View style={[
            styles.card,
            {
                backgroundColor: isDark ? '#1E293B' : '#FFFBF0', // Crème pour le mode clair (parchemin)
                borderColor: isDark ? '#334155' : '#E2E8F0'
            }
        ]}>
            {/* Header: Catégorie et Actions */}
            <View style={styles.header}>
                <View style={[styles.categoryBadge, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : '#F0FDF4' }]}>
                    <Text style={[styles.categoryText, { color: isDark ? '#34D399' : '#15803D' }]}>
                        {hadith.category}
                    </Text>
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Copy size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Share2 size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Bookmark size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Contenu du Hadith */}
            <Text style={[styles.hadithText, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                "{hadith.text}"
            </Text>

            {/* Footer: Source et Référence */}
            <View style={[styles.footer, { borderTopColor: isDark ? '#334155' : '#E2E8F0' }]}>
                <Text style={[styles.sourceText, { color: isDark ? '#94A3B8' : '#475569' }]}>
                    {hadith.source}
                </Text>
                <Text style={[styles.referenceText, { color: isDark ? '#64748B' : '#94A3B8' }]}>
                    {hadith.book} #{hadith.number}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        fontFamily: 'Plus Jakarta Sans',
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 4,
    },
    hadithText: {
        fontSize: 18,
        lineHeight: 28,
        marginBottom: 20,
        fontFamily: 'Plus Jakarta Sans', // Idéalement une police serif pour le style parchemin
        fontStyle: 'italic',
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        borderTopWidth: 1,
    },
    sourceText: {
        fontSize: 14,
        fontWeight: '700',
        fontFamily: 'Plus Jakarta Sans',
    },
    referenceText: {
        fontSize: 12,
        fontFamily: 'Plus Jakarta Sans',
    },
});
