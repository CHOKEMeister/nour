import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MapPin, Navigation, Info, RefreshCw } from 'lucide-react-native';
import * as Location from 'expo-location';
import { Magnetometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { useData } from '../../context/DataContext';
import QiblaCompass from '../../components/qibla/QiblaCompass';
import {
    calculateQiblaDirection,
    calculateMagneticQiblaDirection,
    calculateDistanceToMecca,
    isAligned,
    getCardinalDirection,
    formatDistance,
} from '../../lib/utils/qibla';

export default function QiblaScreen() {
    const router = useRouter();
    const { theme } = useData();
    const isDark = theme === 'dark';

    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [currentHeading, setCurrentHeading] = useState(0);
    const [qiblaDirection, setQiblaDirection] = useState(0);
    const [distance, setDistance] = useState(0);
    const [city, setCity] = useState('');
    const [loading, setLoading] = useState(true);
    const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | 'pending'>('pending');
    const [magnetometerAvailable, setMagnetometerAvailable] = useState(true);

    const lastAlignedRef = useRef(false);
    const magnetometerSubscription = useRef<any>(null);

    // Demander les permissions et obtenir la position
    useEffect(() => {
        requestLocationPermission();
        checkMagnetometer();

        return () => {
            if (magnetometerSubscription.current) {
                magnetometerSubscription.current.remove();
            }
        };
    }, []);

    const checkMagnetometer = async () => {
        const available = await Magnetometer.isAvailableAsync();
        setMagnetometerAvailable(available);
        if (!available) {
            Alert.alert(
                'Capteur non disponible',
                'Le magnétomètre n\'est pas disponible sur cet appareil. La boussole ne fonctionnera pas correctement.'
            );
        }
    };

    const requestLocationPermission = async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setPermissionStatus('denied');
                setLoading(false);
                Alert.alert(
                    'Permission refusée',
                    'L\'accès à la localisation est nécessaire pour calculer la direction de la Qibla.'
                );
                return;
            }

            setPermissionStatus('granted');
            await getCurrentLocation();
        } catch (error) {
            console.error('Error requesting location permission:', error);
            setLoading(false);
        }
    };

    const getCurrentLocation = async () => {
        try {
            setLoading(true);
            const loc = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });

            setLocation(loc);

            // Calculer la direction et distance Qibla
            // Utiliser la direction MAGNÉTIQUE pour aligner avec le magnétomètre
            const direction = calculateMagneticQiblaDirection(loc.coords.latitude, loc.coords.longitude);
            const dist = calculateDistanceToMecca(loc.coords.latitude, loc.coords.longitude);

            setQiblaDirection(direction);
            setDistance(dist);

            // Obtenir le nom de la ville
            await reverseGeocode(loc.coords.latitude, loc.coords.longitude);

            // Démarrer le magnétomètre
            if (magnetometerAvailable) {
                startMagnetometer();
            }

            setLoading(false);
        } catch (error) {
            console.error('Error getting location:', error);
            setLoading(false);
            Alert.alert('Erreur', 'Impossible d\'obtenir votre position.');
        }
    };

    const reverseGeocode = async (lat: number, lon: number) => {
        try {
            const [result] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
            if (result) {
                const cityName = result.city || result.subregion || result.region || 'Localisation inconnue';
                const countryName = result.country || '';
                setCity(`${cityName}, ${countryName}`);
            }
        } catch (error) {
            console.error('Error reverse geocoding:', error);
            setCity('Localisation inconnue');
        }
    };

    const startMagnetometer = () => {
        // Configurer la fréquence de mise à jour (100ms = 10 FPS)
        Magnetometer.setUpdateInterval(100);

        magnetometerSubscription.current = Magnetometer.addListener((data: { x: number; y: number; z: number }) => {
            const { x, y } = data;

            // Calculer l'angle du magnétomètre
            let angle = Math.atan2(y, x) * (180 / Math.PI);

            // Normaliser entre 0 et 360
            angle = (angle + 360) % 360;

            setCurrentHeading(angle);
        });
    };

    // Vérifier l'alignement et déclencher haptic feedback
    useEffect(() => {
        if (location && qiblaDirection) {
            const aligned = isAligned(currentHeading, qiblaDirection, 5);

            // Trigger haptic uniquement lors du passage à "aligné"
            if (aligned && !lastAlignedRef.current) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }

            lastAlignedRef.current = aligned;
        }
    }, [currentHeading, qiblaDirection]);

    const handleRefresh = () => {
        getCurrentLocation();
    };

    const showCalibrationInfo = () => {
        Alert.alert(
            'Calibration de la boussole',
            'Si la boussole semble imprécise, effectuez un mouvement en forme de "8" avec votre téléphone pour calibrer le magnétomètre.',
            [{ text: 'OK' }]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color="#10B981" />
                    <Text style={[styles.loadingText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        Recherche de votre position...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (permissionStatus === 'denied') {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <MapPin size={64} color="#EF4444" />
                    <Text style={[styles.errorTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                        Permission refusée
                    </Text>
                    <Text style={[styles.errorText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        Veuillez autoriser l'accès à la localisation dans les paramètres de votre appareil.
                    </Text>
                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={requestLocationPermission}
                    >
                        <Text style={styles.retryButtonText}>Réessayer</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const aligned = location ? isAligned(currentHeading, qiblaDirection, 5) : false;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                    Trouver la Qibla
                </Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity onPress={showCalibrationInfo} style={styles.iconButton}>
                        <Info size={22} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleRefresh} style={styles.iconButton}>
                        <RefreshCw size={22} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Boussole */}
            <View style={styles.compassContainer}>
                {location && (
                    <QiblaCompass
                        qiblaDirection={qiblaDirection}
                        currentHeading={currentHeading}
                        isAligned={aligned}
                    />
                )}
            </View>

            {/* Informations */}
            <View style={[styles.infoContainer, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
                {/* Localisation */}
                <View style={styles.infoRow}>
                    <MapPin size={20} color="#10B981" />
                    <View style={styles.infoTextContainer}>
                        <Text style={[styles.infoLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            Votre position
                        </Text>
                        <Text style={[styles.infoValue, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                            {city || 'Chargement...'}
                        </Text>
                    </View>
                </View>

                {/* Direction */}
                <View style={styles.infoRow}>
                    <Navigation size={20} color="#10B981" />
                    <View style={styles.infoTextContainer}>
                        <Text style={[styles.infoLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            Direction Qibla
                        </Text>
                        <Text style={[styles.infoValue, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                            {Math.round(qiblaDirection)}° {getCardinalDirection(qiblaDirection)}
                        </Text>
                    </View>
                </View>

                {/* Distance */}
                <View style={styles.infoRow}>
                    <MapPin size={20} color="#10B981" />
                    <View style={styles.infoTextContainer}>
                        <Text style={[styles.infoLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            Distance vers La Mecque
                        </Text>
                        <Text style={[styles.infoValue, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                            {formatDistance(distance)}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Instructions */}
            <View style={styles.instructionsContainer}>
                <Text style={[styles.instructionsText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                    {aligned
                        ? '✓ Vous êtes aligné avec la Qibla'
                        : 'Tournez lentement votre téléphone jusqu\'à ce que la boussole devienne verte'}
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        fontFamily: 'Plus Jakarta Sans',
    },
    errorTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    errorText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 24,
        fontFamily: 'Plus Jakarta Sans',
    },
    retryButton: {
        backgroundColor: '#10B981',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Plus Jakarta Sans',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'Outfit',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 12,
    },
    iconButton: {
        padding: 8,
    },
    compassContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 32,
    },
    infoContainer: {
        marginHorizontal: 24,
        marginBottom: 16,
        padding: 20,
        borderRadius: 20,
        gap: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        fontWeight: '500',
        marginBottom: 2,
        fontFamily: 'Plus Jakarta Sans',
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    instructionsContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    instructionsText: {
        fontSize: 14,
        textAlign: 'center',
        fontFamily: 'Plus Jakarta Sans',
    },
});
