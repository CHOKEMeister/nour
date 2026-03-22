import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
    Linking,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import {
    ChevronLeft,
    MapPin,
    Navigation,
    Clock,
    Star,
    Phone,
    ExternalLink,
    RefreshCw,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Mosque {
    id: string;
    name: string;
    address: string;
    distance: number; // in km
    rating?: number;
    phoneNumber?: string;
    prayerTimes?: {
        fajr: string;
        dhuhr: string;
        asr: string;
        maghrib: string;
        isha: string;
        jummah: string;
    };
    features: string[];
    latitude: number;
    longitude: number;
}

// Mock data - En production, utiliser l'API Google Places ou similaire
const MOCK_MOSQUES: Mosque[] = [
    {
        id: '1',
        name: 'Grande Mosquée de Paris',
        address: '2 Place du Puits de l\'Ermite, 75005 Paris',
        distance: 2.3,
        rating: 4.7,
        phoneNumber: '+33 1 45 35 97 33',
        prayerTimes: {
            fajr: '05:30',
            dhuhr: '13:15',
            asr: '16:30',
            maghrib: '19:45',
            isha: '21:15',
            jummah: '13:30',
        },
        features: ['Salle femmes', 'Parking', 'Cours arabe', 'Restaurant'],
        latitude: 48.8422,
        longitude: 2.3551,
    },
    {
        id: '2',
        name: 'Mosquée Al-Fath',
        address: '54 Rue Polonceau, 75018 Paris',
        distance: 3.8,
        rating: 4.5,
        phoneNumber: '+33 1 42 64 97 98',
        prayerTimes: {
            fajr: '05:30',
            dhuhr: '13:15',
            asr: '16:30',
            maghrib: '19:45',
            isha: '21:15',
            jummah: '13:00',
        },
        features: ['Salle femmes', 'Cours Coran'],
        latitude: 48.8866,
        longitude: 2.3499,
    },
    {
        id: '3',
        name: 'Mosquée de Gennevilliers',
        address: '12 Rue des Chevreuils, 92230 Gennevilliers',
        distance: 8.2,
        rating: 4.6,
        features: ['Salle femmes', 'Parking', 'Salle de prière spacieuse'],
        latitude: 48.9282,
        longitude: 2.3031,
    },
];

export default function MosqueFinderScreen() {
    const router = useRouter();
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [loading, setLoading] = useState(true);
    const [mosques, setMosques] = useState<Mosque[]>([]);
    const [selectedMosque, setSelectedMosque] = useState<Mosque | null>(null);

    useEffect(() => {
        requestLocationPermission();
    }, []);

    const requestLocationPermission = async () => {
        setLoading(true);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert(
                    'Permission requise',
                    'L\'accès à votre position est nécessaire pour trouver les mosquées à proximité.',
                    [{ text: 'OK' }]
                );
                setLoading(false);
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            setLocation(location);

            // En production: appeler l'API Google Places ici
            // Pour l'instant, utiliser les données mock
            setMosques(MOCK_MOSQUES);
        } catch (error) {
            console.error('Error getting location:', error);
            Alert.alert('Erreur', 'Impossible d\'obtenir votre position.');
        }
        setLoading(false);
    };

    const openInMaps = (mosque: Mosque) => {
        const scheme = Platform.OS === 'ios' ? 'maps:' : 'geo:';
        const url = Platform.OS === 'ios'
            ? `${scheme}?q=${mosque.name}&ll=${mosque.latitude},${mosque.longitude}`
            : `${scheme}${mosque.latitude},${mosque.longitude}?q=${mosque.name}`;

        Linking.openURL(url);
    };

    const callMosque = (phoneNumber: string) => {
        Linking.openURL(`tel:${phoneNumber}`);
    };

    const renderMosqueCard = (mosque: Mosque) => (
        <TouchableOpacity
            key={mosque.id}
            style={[
                styles.mosqueCard,
                selectedMosque?.id === mosque.id && styles.mosqueCardSelected,
            ]}
            onPress={() => setSelectedMosque(selectedMosque?.id === mosque.id ? null : mosque)}
            activeOpacity={0.8}
        >
            <View style={styles.mosqueHeader}>
                <View style={styles.mosqueIcon}>
                    <Text style={styles.mosqueEmoji}>🕌</Text>
                </View>
                <View style={styles.mosqueInfo}>
                    <Text style={styles.mosqueName}>{mosque.name}</Text>
                    <Text style={styles.mosqueAddress} numberOfLines={1}>{mosque.address}</Text>
                    <View style={styles.mosqueMeta}>
                        <View style={styles.metaItem}>
                            <MapPin size={12} color="#10B981" />
                            <Text style={styles.metaText}>{mosque.distance.toFixed(1)} km</Text>
                        </View>
                        {mosque.rating && (
                            <View style={styles.metaItem}>
                                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                                <Text style={styles.metaText}>{mosque.rating}</Text>
                            </View>
                        )}
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.directionsButton}
                    onPress={() => openInMaps(mosque)}
                >
                    <Navigation size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            {/* Section détails (expanded) */}
            {selectedMosque?.id === mosque.id && (
                <View style={styles.mosqueDetails}>
                    {/* Horaires de prière */}
                    {mosque.prayerTimes && (
                        <View style={styles.prayerTimesSection}>
                            <Text style={styles.detailTitle}>🕐 Horaires de prière</Text>
                            <View style={styles.prayerTimesGrid}>
                                {Object.entries(mosque.prayerTimes).map(([prayer, time]) => (
                                    <View key={prayer} style={styles.prayerTimeItem}>
                                        <Text style={styles.prayerName}>
                                            {prayer === 'jummah' ? 'Joumou\'a' : prayer.charAt(0).toUpperCase() + prayer.slice(1)}
                                        </Text>
                                        <Text style={styles.prayerTime}>{time}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Features */}
                    <View style={styles.featuresSection}>
                        <Text style={styles.detailTitle}>✨ Services</Text>
                        <View style={styles.featuresList}>
                            {mosque.features.map((feature, index) => (
                                <View key={index} style={styles.featureTag}>
                                    <Text style={styles.featureText}>{feature}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Actions */}
                    <View style={styles.actionsRow}>
                        {mosque.phoneNumber && (
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => callMosque(mosque.phoneNumber!)}
                            >
                                <Phone size={16} color="#FFFFFF" />
                                <Text style={styles.actionText}>Appeler</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={[styles.actionButton, styles.actionButtonPrimary]}
                            onPress={() => openInMaps(mosque)}
                        >
                            <ExternalLink size={16} color="#FFFFFF" />
                            <Text style={styles.actionText}>Itinéraire</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#FFFFFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🕌 Mosquées à proximité</Text>
                <TouchableOpacity onPress={requestLocationPermission} style={styles.refreshButton}>
                    <RefreshCw size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Banner */}
                <LinearGradient colors={['#10B981', '#059669']} style={styles.banner}>
                    <MapPin size={40} color="#FFFFFF" />
                    <View style={styles.bannerText}>
                        <Text style={styles.bannerTitle}>Trouvez votre mosquée</Text>
                        <Text style={styles.bannerSubtitle}>
                            {location
                                ? `Position: ${location.coords.latitude.toFixed(4)}, ${location.coords.longitude.toFixed(4)}`
                                : 'Activez la localisation pour commencer'
                            }
                        </Text>
                    </View>
                </LinearGradient>

                {/* Loading state */}
                {loading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#10B981" />
                        <Text style={styles.loadingText}>Recherche des mosquées...</Text>
                    </View>
                )}

                {/* Results */}
                {!loading && (
                    <View style={styles.resultsSection}>
                        <Text style={styles.resultsTitle}>
                            {mosques.length} mosquée{mosques.length > 1 ? 's' : ''} trouvée{mosques.length > 1 ? 's' : ''}
                        </Text>

                        {mosques.map(renderMosqueCard)}
                    </View>
                )}

                {/* Tips */}
                <View style={styles.tipsSection}>
                    <Text style={styles.tipsTitle}>💡 Conseils</Text>
                    <View style={styles.tipCard}>
                        <Text style={styles.tipText}>
                            • Arrivez 10-15 minutes avant l'heure de prière{'\n'}
                            • Vérifiez les horaires avant de vous déplacer{'\n'}
                            • Les horaires peuvent varier selon les saisons
                        </Text>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    refreshButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    banner: {
        marginHorizontal: 24,
        borderRadius: 20,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    bannerText: {
        flex: 1,
    },
    bannerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    bannerSubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
    },
    loadingContainer: {
        padding: 40,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#94A3B8',
    },
    resultsSection: {
        paddingHorizontal: 24,
    },
    resultsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#94A3B8',
        marginBottom: 16,
    },
    mosqueCard: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#334155',
    },
    mosqueCardSelected: {
        borderColor: '#10B981',
    },
    mosqueHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    mosqueIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mosqueEmoji: {
        fontSize: 24,
    },
    mosqueInfo: {
        flex: 1,
    },
    mosqueName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 2,
    },
    mosqueAddress: {
        fontSize: 12,
        color: '#94A3B8',
        marginBottom: 4,
    },
    mosqueMeta: {
        flexDirection: 'row',
        gap: 12,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    directionsButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mosqueDetails: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#334155',
    },
    prayerTimesSection: {
        marginBottom: 16,
    },
    detailTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 12,
    },
    prayerTimesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    prayerTimeItem: {
        width: (width - 80) / 3,
        backgroundColor: '#0F172A',
        borderRadius: 8,
        padding: 8,
        alignItems: 'center',
    },
    prayerName: {
        fontSize: 10,
        color: '#94A3B8',
        marginBottom: 2,
    },
    prayerTime: {
        fontSize: 14,
        fontWeight: '700',
        color: '#10B981',
    },
    featuresSection: {
        marginBottom: 16,
    },
    featuresList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    featureTag: {
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    featureText: {
        fontSize: 12,
        color: '#10B981',
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#334155',
        paddingVertical: 12,
        borderRadius: 12,
    },
    actionButtonPrimary: {
        backgroundColor: '#10B981',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    tipsSection: {
        paddingHorizontal: 24,
        marginTop: 24,
    },
    tipsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 12,
    },
    tipCard: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
    },
    tipText: {
        fontSize: 14,
        color: '#94A3B8',
        lineHeight: 22,
    },
});
