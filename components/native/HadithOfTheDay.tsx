import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share, ImageBackground } from 'react-native';
import { BookOpen, Share2, RefreshCw } from 'lucide-react-native';
import { HADITHS } from '../../data/hadith-data';

import { useData } from '../../context/DataContext';

const HadithOfTheDay: React.FC = () => {
    const { theme } = useData();
    const isDark = theme === 'dark';

    const getDayOfYear = () => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
        const oneDay = 1000 * 60 * 60 * 24;
        return Math.floor(diff / oneDay);
    };

    const initialHadith = useMemo(() => {
        const dayOfYear = getDayOfYear();
        const index = dayOfYear % HADITHS.length;
        return HADITHS[index];
    }, []);

    const [hadith, setHadith] = useState(initialHadith);

    const handleNewHadith = () => {
        let newHadith;
        do {
            newHadith = HADITHS[Math.floor(Math.random() * HADITHS.length)];
        } while (newHadith.id === hadith.id);
        setHadith(newHadith);
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `"${hadith.text}" - ${hadith.source}`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const containerStyle = {
        backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
        borderColor: isDark ? '#334155' : '#F1F5F9',
    };

    const iconButtonStyle = {
        backgroundColor: isDark ? '#334155' : '#F1F5F9',
    };

    const quoteContainerStyle = {
        backgroundColor: isDark ? '#334155' : '#FFFBEB',
    };

    const textStyle = {
        color: isDark ? '#F1F5F9' : '#1E293B',
    };

    const quoteMarkColor = isDark ? '#475569' : '#E0F2FE';

    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <BookOpen size={20} color="#10B981" />
                    <Text style={styles.title}>Hadith du Jour</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity onPress={handleShare} style={[styles.iconButton, iconButtonStyle]}>
                        <Share2 size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleNewHadith} style={[styles.iconButton, iconButtonStyle]}>
                        <RefreshCw size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                </View>
            </View>

            <ImageBackground
                source={require('../../assets/images/quran_bg.png')}
                style={[styles.quoteContainer, quoteContainerStyle]}
                imageStyle={{ borderRadius: 12, opacity: isDark ? 0.1 : 0.3 }}
            >
                <View style={styles.quoteContent}>
                    <View style={styles.quoteMark}>
                        <Text style={[styles.quoteMarkText, { color: quoteMarkColor }]}>"</Text>
                    </View>
                    <Text style={[styles.text, textStyle]}>{hadith.text}</Text>
                    <Text style={styles.source}>— {hadith.source}</Text>
                </View>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 6,
        marginBottom: 20,
        borderWidth: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#10B981',
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quoteContainer: {
        position: 'relative',
        borderRadius: 12,
        overflow: 'hidden',
    },
    quoteContent: {
        padding: 16,
    },
    quoteMark: {
        position: 'absolute',
        top: -10,
        left: -5,
    },
    quoteMarkText: {
        fontSize: 60,
        fontWeight: 'bold',
        opacity: 0.5,
    },
    text: {
        fontSize: 17,
        fontStyle: 'italic',
        lineHeight: 26,
        marginBottom: 16,
    },
    source: {
        textAlign: 'right',
        fontSize: 14,
        fontWeight: '700',
        color: '#10B981',
    },
});

export default HadithOfTheDay;
