import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GraduationCap, Book, Headphones, History, ChevronRight, Droplets } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function KnowledgeScreen() {
    const router = useRouter();

    const modules = [
        {
            id: 'academy',
            title: 'Académie Arabe',
            subtitle: 'Apprenez l\'alphabet et la lecture',
            icon: GraduationCap,
            color: '#10B981',
            gradient: ['#10B981', '#059669'],
            route: '/academy'
        },
        {
            id: 'hadith',
            title: 'Salle des Hadiths',
            subtitle: 'Sagesse prophétique',
            icon: Book,
            color: '#F59E0B',
            gradient: ['#F59E0B', '#D97706'],
            route: '/hadith'
        },
        {
            id: 'podcasts',
            title: 'Podcasts & Audio',
            subtitle: 'Seerah, Tafsir et rappels',
            icon: Headphones,
            color: '#6366F1',
            gradient: ['#6366F1', '#4F46E5'],
            route: '/podcasts'
        },
        {
            id: 'history',
            title: 'Musée de l\'Histoire',
            subtitle: 'Chronologie de l\'Islam',
            icon: History,
            color: '#EC4899',
            gradient: ['#EC4899', '#DB2777'],
            route: '/history'
        },
        {
            id: 'tutorials',
            title: 'Guide de Prière',
            subtitle: 'Ablutions et Salat étape par étape',
            icon: Droplets,
            color: '#3B82F6',
            gradient: ['#3B82F6', '#2563EB'],
            route: '/tutorials'
        }
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Savoir</Text>
                    <Text style={styles.headerSubtitle}>Enrichissez votre âme par la connaissance</Text>
                </View>

                {/* Featured Card */}
                <TouchableOpacity style={styles.featuredCard} activeOpacity={0.9}>
                    <LinearGradient
                        colors={['#1E293B', '#334155']}
                        style={styles.featuredGradient}
                    >
                        <View style={styles.featuredContent}>
                            <View style={styles.featuredBadge}>
                                <Text style={styles.featuredBadgeText}>NOUVEAU</Text>
                            </View>
                            <Text style={styles.featuredTitle}>La Vie du Prophète</Text>
                            <Text style={styles.featuredSubtitle}>Découvrez la Seerah en 10 épisodes immersifs.</Text>
                            <View style={styles.featuredButton}>
                                <Text style={styles.featuredButtonText}>Commencer</Text>
                                <ChevronRight size={16} color="#FFFFFF" />
                            </View>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Modules Grid */}
                <Text style={styles.sectionTitle}>Explorer</Text>
                <View style={styles.grid}>
                    {modules.map((module) => (
                        <TouchableOpacity
                            key={module.id}
                            style={styles.card}
                            onPress={() => router.push(module.route as any)}
                            activeOpacity={0.8}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: `${module.color}15` }]}>
                                <module.icon size={32} color={module.color} />
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{module.title}</Text>
                                <Text style={styles.cardSubtitle}>{module.subtitle}</Text>
                            </View>
                            <View style={styles.cardArrow}>
                                <ChevronRight size={20} color="#64748B" />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Daily Wisdom */}
                <View style={styles.wisdomCard}>
                    <Text style={styles.wisdomIcon}>💡</Text>
                    <Text style={styles.wisdomText}>
                        "Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis."
                    </Text>
                    <Text style={styles.wisdomSource}>Rapporté par Muslim</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Dark Mode
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
    },
    header: {
        marginBottom: 32,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
        fontFamily: 'Outfit',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#94A3B8',
        fontFamily: 'Plus Jakarta Sans',
    },
    featuredCard: {
        height: 200,
        borderRadius: 24,
        marginBottom: 40,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    featuredGradient: {
        flex: 1,
        borderRadius: 24,
        padding: 24,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#334155',
    },
    featuredContent: {
        maxWidth: '80%',
    },
    featuredBadge: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        alignSelf: 'flex-start',
        marginBottom: 16,
    },
    featuredBadgeText: {
        color: '#10B981',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    featuredTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    featuredSubtitle: {
        fontSize: 14,
        color: '#94A3B8',
        marginBottom: 24,
        lineHeight: 20,
    },
    featuredButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    featuredButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 20,
        fontFamily: 'Outfit',
    },
    grid: {
        gap: 16,
        marginBottom: 40,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B', // Dark Card
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#334155',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 2,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
        fontFamily: 'Plus Jakarta Sans',
    },
    cardSubtitle: {
        fontSize: 13,
        color: '#94A3B8',
        fontFamily: 'Plus Jakarta Sans',
    },
    cardArrow: {
        marginLeft: 16,
    },
    wisdomCard: {
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(16, 185, 129, 0.2)',
    },
    wisdomIcon: {
        fontSize: 32,
        marginBottom: 16,
    },
    wisdomText: {
        fontSize: 16,
        color: '#10B981',
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 26,
        marginBottom: 12,
        fontFamily: 'Amiri',
    },
    wisdomSource: {
        fontSize: 12,
        color: '#059669',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});
