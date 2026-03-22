import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Quote } from 'lucide-react-native';
import { Hadith } from '../../lib/data/hadiths';

interface FeaturedHadithProps {
    hadith: Hadith;
}

export default function FeaturedHadith({ hadith }: FeaturedHadithProps) {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#10B981', '#059669']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.label}>Hadith du Jour</Text>
                        <Quote size={24} color="rgba(255,255,255,0.6)" fill="rgba(255,255,255,0.2)" />
                    </View>

                    <Text style={styles.text} numberOfLines={4}>
                        "{hadith.text}"
                    </Text>

                    <View style={styles.footer}>
                        <Text style={styles.source}>{hadith.source}</Text>
                        <View style={styles.tag}>
                            <Text style={styles.tagText}>{hadith.category}</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    gradient: {
        padding: 24,
    },
    content: {
        gap: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        fontFamily: 'Outfit',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 30,
        fontFamily: 'Plus Jakarta Sans',
        fontStyle: 'italic',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    source: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '500',
    },
    tag: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
    },
    tagText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
});
