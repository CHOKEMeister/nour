import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import { ChevronLeft, Calendar, MapPin, ArrowRight, BookOpen } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HistoryScreen() {
    const router = useRouter();
    const { theme } = useData();
    const isDark = theme === 'dark';

    const events = [
        {
            id: 1,
            year: '570',
            title: 'Naissance du Prophète ﷺ',
            description: 'Muhammad ﷺ naît à La Mecque, orphelin de père. Une lumière illumine les palais de Syrie.',
            image: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=1000&auto=format&fit=crop',
            location: 'La Mecque'
        },
        {
            id: 2,
            year: '610',
            title: 'La Révélation (Hira)',
            description: 'Première révélation du Coran par l\'ange Jibril dans la grotte de Hira. "Iqra" (Lis !).',
            image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000&auto=format&fit=crop',
            location: 'Mont Hira'
        },
        {
            id: 3,
            year: '622',
            title: 'L\'Hégire (Hijra)',
            description: 'Migration vers Médine, marquant le début du calendrier islamique et la fondation de l\'État.',
            image: 'https://images.unsplash.com/photo-1565552629477-0df6011416c9?q=80&w=1000&auto=format&fit=crop',
            location: 'Médine'
        },
        {
            id: 4,
            year: '630',
            title: 'Conquête de La Mecque',
            description: 'Retour pacifique à La Mecque. Le Prophète ﷺ pardonne à ses anciens ennemis.',
            image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000&auto=format&fit=crop',
            location: 'La Mecque'
        }
    ];

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <ChevronLeft size={24} color={isDark ? '#F1F5F9' : '#1E293B'} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Musée de l'Histoire</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <View style={styles.heroContainer}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=1000&auto=format&fit=crop' }}
                        style={styles.heroImage}
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.heroGradient}
                    >
                        <View style={styles.heroContent}>
                            <View style={styles.heroBadge}>
                                <BookOpen size={14} color="#FFFFFF" />
                                <Text style={styles.heroBadgeText}>À la une</Text>
                            </View>
                            <Text style={styles.heroTitle}>L'Âge d'Or de l'Islam</Text>
                            <Text style={styles.heroSubtitle}>Découvrez les avancées scientifiques et culturelles.</Text>
                        </View>
                    </LinearGradient>
                </View>

                {/* Timeline */}
                <View style={styles.timelineContainer}>
                    {events.map((event, index) => (
                        <View key={event.id} style={styles.timelineItem}>
                            {/* Line Connector */}
                            {index !== events.length - 1 && <View style={[styles.timelineLine, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]} />}

                            {/* Year Bubble */}
                            <View style={[styles.yearBubble, { backgroundColor: '#10B981', borderColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                                <Text style={styles.yearText}>{event.year}</Text>
                            </View>

                            {/* Content Card */}
                            <TouchableOpacity activeOpacity={0.9} style={[styles.eventCard, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : 'transparent' }]}>
                                <Image source={{ uri: event.image }} style={styles.eventImage} />
                                <View style={styles.eventContent}>
                                    <View style={styles.eventHeader}>
                                        <Text style={[styles.eventTitle, textStyle]}>{event.title}</Text>
                                        <View style={styles.locationBadge}>
                                            <MapPin size={12} color="#94A3B8" />
                                            <Text style={styles.locationText}>{event.location}</Text>
                                        </View>
                                    </View>
                                    <Text style={[styles.eventDesc, subTextStyle]} numberOfLines={3}>
                                        {event.description}
                                    </Text>
                                    <View style={styles.readMore}>
                                        <Text style={styles.readMoreText}>Lire l'histoire</Text>
                                        <ArrowRight size={14} color="#10B981" />
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        paddingBottom: 40,
    },
    heroContainer: {
        height: 240,
        marginBottom: 32,
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '100%',
        justifyContent: 'flex-end',
        padding: 20,
    },
    heroContent: {
        gap: 8,
    },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#10B981',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        alignSelf: 'flex-start',
        gap: 6,
    },
    heroBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },
    heroSubtitle: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 16,
    },
    timelineContainer: {
        paddingHorizontal: 20,
    },
    timelineItem: {
        paddingLeft: 24,
        marginBottom: 32,
        position: 'relative',
    },
    timelineLine: {
        position: 'absolute',
        left: 0,
        top: 24,
        bottom: -32,
        width: 2,
        marginLeft: 23, // Center with bubble
    },
    yearBubble: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 48,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
        borderWidth: 4,
    },
    yearText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    eventCard: {
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
        borderWidth: 1,
    },
    eventImage: {
        width: '100%',
        height: 140,
    },
    eventContent: {
        padding: 16,
    },
    eventHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
        marginRight: 8,
    },
    locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    locationText: {
        fontSize: 12,
        color: '#94A3B8',
    },
    eventDesc: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    readMore: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    readMoreText: {
        color: '#10B981',
        fontSize: 14,
        fontWeight: '600',
    },
});
