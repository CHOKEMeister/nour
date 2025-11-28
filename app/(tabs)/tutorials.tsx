import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight, Droplets, User, HelpCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function TutorialsTab() {
    const router = useRouter();

    const guides = [
        {
            id: 'ablutions',
            title: 'Les Ablutions (Wudu)',
            subtitle: 'La clé de la prière',
            description: 'Apprenez à effectuer vos ablutions correctement étape par étape.',
            icon: Droplets,
            color: '#3B82F6',
            gradient: ['#3B82F6', '#2563EB'],
            route: '/tutorials/ablutions'
        },
        {
            id: 'salat',
            title: 'La Prière (Salat)',
            subtitle: 'Le pilier de la foi',
            description: 'Guide complet pour accomplir la prière rituelle avec concentration.',
            icon: User,
            color: '#10B981',
            gradient: ['#10B981', '#059669'],
            route: '/tutorials/salat'
        },
        {
            id: 'faq',
            title: 'Questions Fréquentes',
            subtitle: 'Réponses à vos doutes',
            description: 'Voyage, maladie, travail... Trouvez des réponses à vos questions.',
            icon: HelpCircle,
            color: '#F59E0B',
            gradient: ['#F59E0B', '#D97706'],
            route: '/tutorials/faq'
        }
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Guide de Prière</Text>
                <Text style={styles.headerSubtitle}>Apprenez les piliers de votre foi</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={styles.heroCard}>
                    <LinearGradient
                        colors={['#1E293B', '#0F172A']}
                        style={styles.heroGradient}
                    >
                        <Text style={styles.heroTitle}>Apprenez à Prier</Text>
                        <Text style={styles.heroSubtitle}>
                            "La prière est le premier acte sur lequel le serviteur sera interrogé au Jour du Jugement."
                        </Text>
                    </LinearGradient>
                </View>

                {/* Guides List */}
                <View style={styles.guidesList}>
                    {guides.map((guide) => (
                        <TouchableOpacity
                            key={guide.id}
                            style={styles.guideCard}
                            onPress={() => router.push(guide.route as any)}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={guide.gradient as [string, string, ...string[]]}
                                style={styles.iconContainer}
                            >
                                <guide.icon size={32} color="#FFFFFF" />
                            </LinearGradient>

                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{guide.title}</Text>
                                <Text style={styles.cardSubtitle}>{guide.subtitle}</Text>
                                <Text style={styles.cardDescription}>{guide.description}</Text>
                            </View>

                            <View style={styles.arrowContainer}>
                                <ChevronRight size={20} color="#94A3B8" />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        padding: 20,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1E293B',
        fontFamily: 'Outfit',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#64748B',
        fontFamily: 'Plus Jakarta Sans',
    },
    content: {
        padding: 20,
        paddingBottom: 100, // Extra padding for tab bar
    },
    heroCard: {
        height: 160,
        borderRadius: 24,
        marginBottom: 32,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    heroGradient: {
        flex: 1,
        borderRadius: 24,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 12,
        fontFamily: 'Outfit',
    },
    heroSubtitle: {
        fontSize: 14,
        color: '#94A3B8',
        textAlign: 'center',
        fontStyle: 'italic',
        maxWidth: '90%',
        lineHeight: 22,
    },
    guidesList: {
        gap: 20,
    },
    guideCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 4,
        fontFamily: 'Plus Jakarta Sans',
    },
    cardSubtitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
        textTransform: 'uppercase',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    cardDescription: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
    },
    arrowContainer: {
        marginLeft: 12,
    },
});
