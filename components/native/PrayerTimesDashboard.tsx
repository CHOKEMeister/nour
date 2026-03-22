import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Modal, TextInput, ActivityIndicator, Alert, FlatList, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MapPin, Clock, Moon, Sun, Sunrise, Sunset, Search, Navigation, Building2 } from 'lucide-react-native';
import * as Location from 'expo-location';
import { useData } from '../../context/DataContext';
import { PRAYER_NAMES } from '../../constants';

const { width } = Dimensions.get('window');

// Helper to format time
const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

interface Mosque {
    id: number;
    name: string;
    lat: number;
    lon: number;
    distance?: number;
}

export default function PrayerTimesDashboard() {
    const { prayerTimes, location, setLocation } = useData();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [timeToNext, setTimeToNext] = useState('');
    const [nextPrayer, setNextPrayer] = useState<string | null>(null);

    // Location Modal State
    const [modalVisible, setModalVisible] = useState(false);
    const [cityInput, setCityInput] = useState('');
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);

    // Mosques Search State
    const [nearbyMosques, setNearbyMosques] = useState<Mosque[]>([]);
    const [isLoadingMosques, setIsLoadingMosques] = useState(false);

    // Update clock and next prayer every second
    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setCurrentTime(now);

            if (prayerTimes) {
                const prayersList = [
                    { name: 'Fajr', time: prayerTimes.Fajr },
                    { name: 'Shuruq', time: prayerTimes.Sunrise },
                    { name: 'Dhuhr', time: prayerTimes.Dhuhr },
                    { name: 'Asr', time: prayerTimes.Asr },
                    { name: 'Maghrib', time: prayerTimes.Maghrib },
                    { name: 'Isha', time: prayerTimes.Isha },
                ];

                let next = null;
                let minDiff = Infinity;

                // Find next prayer
                for (const p of prayersList) {
                    if (!p.time) continue;
                    const [hours, minutes] = p.time.split(':').map(Number);
                    const pDate = new Date(now);
                    pDate.setHours(hours, minutes, 0, 0);

                    if (pDate <= now) {
                        continue;
                    }

                    const diff = pDate.getTime() - now.getTime();
                    if (diff < minDiff) {
                        minDiff = diff;
                        next = p.name;
                    }
                }

                // If no prayer found today, it's Fajr tomorrow
                if (!next && prayerTimes.Fajr) {
                    next = 'Fajr';
                    const [hours, minutes] = prayerTimes.Fajr.split(':').map(Number);
                    const fajrTomorrow = new Date(now);
                    fajrTomorrow.setDate(fajrTomorrow.getDate() + 1);
                    fajrTomorrow.setHours(hours, minutes, 0, 0);
                    minDiff = fajrTomorrow.getTime() - now.getTime();
                }

                setNextPrayer(next);

                // Format countdown
                const h = Math.floor(minDiff / (1000 * 60 * 60));
                const m = Math.floor((minDiff % (1000 * 60 * 60)) / (1000 * 60));
                const s = Math.floor((minDiff % (1000 * 60)) / 1000);

                setTimeToNext(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [prayerTimes]);

    const handleSearchLocation = async () => {
        if (!cityInput.trim()) return;
        setIsLoadingLocation(true);
        setNearbyMosques([]); // Clear previous results
        try {
            const geocoded = await Location.geocodeAsync(cityInput);
            if (geocoded && geocoded.length > 0) {
                const { latitude, longitude } = geocoded[0];

                // Get city name from coords (reverse geocode) to be sure
                const reverse = await Location.reverseGeocodeAsync({ latitude, longitude });
                const city = reverse[0]?.city || cityInput;
                const country = reverse[0]?.country || '';

                setLocation({
                    city,
                    country,
                    latitude,
                    longitude
                });
                setModalVisible(false);
                setCityInput('');
            } else {
                Alert.alert('Erreur', 'Ville non trouvée');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Erreur', 'Impossible de trouver la localisation');
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const handleUseGPS = async () => {
        setIsLoadingLocation(true);
        setNearbyMosques([]);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission refusée', 'Nous avons besoin de la permission de localisation.');
                setIsLoadingLocation(false);
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            const { latitude, longitude } = location.coords;

            const reverse = await Location.reverseGeocodeAsync({ latitude, longitude });
            const city = reverse[0]?.city || 'Localisation détectée';
            const country = reverse[0]?.country || '';

            setLocation({
                city,
                country,
                latitude,
                longitude
            });
            setModalVisible(false);
        } catch (error) {
            console.error(error);
            Alert.alert('Erreur', 'Impossible de récupérer la localisation GPS');
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const fetchNearbyMosques = async () => {
        setIsLoadingMosques(true);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission refusée', 'Localisation requise pour trouver les mosquées.');
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            const { latitude, longitude } = location.coords;

            const query = `
                [out:json][timeout:25];
                (
                  node(around:10000,${latitude},${longitude})["amenity"="place_of_worship"]["religion"="muslim"];
                  way(around:10000,${latitude},${longitude})["amenity"="place_of_worship"]["religion"="muslim"];
                  node(around:10000,${latitude},${longitude})["name"~"Mosquée|Masjid|Mosque|Culte Musulman",i];
                  way(around:10000,${latitude},${longitude})["name"~"Mosquée|Masjid|Mosque|Culte Musulman",i];
                );
                out center;
            `;

            const fetchOverpass = async (url: string) => {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'User-Agent': 'DeenConnect/1.0',
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    body: 'data=' + encodeURIComponent(query)
                });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return await response.json();
            };

            let data;
            try {
                data = await fetchOverpass('https://overpass-api.de/api/interpreter');
            } catch (e) {
                console.log('Main Overpass server failed, trying fallback...');
                data = await fetchOverpass('https://overpass.kumi.systems/api/interpreter');
            }

            if (data && data.elements) {
                const mosques: Mosque[] = data.elements.map((el: any) => {
                    const lat = el.lat || el.center?.lat;
                    const lon = el.lon || el.center?.lon;
                    return {
                        id: el.id,
                        name: el.tags?.name || 'Mosquée sans nom',
                        lat: lat,
                        lon: lon,
                        distance: lat && lon ? Math.sqrt(Math.pow(lat - latitude, 2) + Math.pow(lon - longitude, 2)) * 111 : 0
                    };
                }).filter((m: Mosque) => m.lat && m.lon);

                mosques.sort((a, b) => (a.distance || 0) - (b.distance || 0));
                const uniqueMosques = Array.from(new Map(mosques.map(item => [item.id, item])).values());

                setNearbyMosques(uniqueMosques);
                if (uniqueMosques.length === 0) {
                    Alert.alert('Info', 'Aucune mosquée trouvée à proximité (10km).');
                }
            }
        } catch (error) {
            console.error('Error fetching mosques:', error);
            Alert.alert('Erreur', 'Impossible de récupérer les mosquées. Vérifiez votre connexion.');
        } finally {
            setIsLoadingMosques(false);
        }
    };

    const handleSelectMosque = async (mosque: Mosque) => {
        try {
            const reverse = await Location.reverseGeocodeAsync({ latitude: mosque.lat, longitude: mosque.lon });
            const city = reverse[0]?.city || mosque.name;
            const country = reverse[0]?.country || '';

            setLocation({
                city: mosque.name,
                country: city,
                latitude: mosque.lat,
                longitude: mosque.lon
            });
            setModalVisible(false);
            setNearbyMosques([]);
        } catch (error) {
            console.error(error);
            setLocation({
                city: mosque.name,
                country: '',
                latitude: mosque.lat,
                longitude: mosque.lon
            });
            setModalVisible(false);
            setNearbyMosques([]);
        }
    };

    if (!prayerTimes) return null;

    const prayers = [
        { name: 'Fajr', time: prayerTimes.Fajr, icon: Moon },
        { name: 'Shuruq', time: prayerTimes.Sunrise, icon: Sunrise },
        { name: 'Dhuhr', time: prayerTimes.Dhuhr, icon: Sun },
        { name: 'Asr', time: prayerTimes.Asr, icon: Sun },
        { name: 'Maghrib', time: prayerTimes.Maghrib, icon: Sunset },
        { name: 'Isha', time: prayerTimes.Isha, icon: Moon },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#1e1b4b', '#312e81', '#4338ca']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.locationContainer}
                        onPress={() => setModalVisible(true)}
                    >
                        <MapPin size={16} color="#94a3b8" />
                        <Text style={styles.locationText}>{location?.city || 'Choisir une ville'}, {location?.country || ''}</Text>
                        <Search size={14} color="#94a3b8" style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                    <Text style={styles.dateText}>{formatDate(currentTime)}</Text>
                    <Text style={styles.hijriDate}>{prayerTimes?.hijriDate || '14 Jumada al-Ula 1446'}</Text>
                </View>

                <View style={styles.mainContent}>
                    <Text style={styles.clockText}>{formatTime(currentTime)}</Text>

                    {nextPrayer && (
                        <View style={styles.nextPrayerContainer}>
                            <Text style={styles.nextPrayerLabel}>
                                {nextPrayer} dans
                            </Text>
                            <Text style={styles.countdownText}>{timeToNext}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.prayersList}>
                    {prayers.map((prayer, index) => {
                        const isNext = prayer.name === nextPrayer;
                        const Icon = prayer.icon;

                        return (
                            <View
                                key={index}
                                style={[
                                    styles.prayerItem,
                                    isNext && styles.activePrayerItem
                                ]}
                            >
                                <Text style={[styles.prayerName, isNext && styles.activeText]}>{prayer.name}</Text>
                                <Text style={[styles.prayerTime, isNext && styles.activeText]}>{prayer.time || '--:--'}</Text>
                                {isNext && <View style={styles.activeIndicator} />}
                            </View>
                        );
                    })}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Jumua: {prayerTimes.Dhuhr}</Text>
                </View>

            </LinearGradient>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Changer de localisation</Text>
                        <Text style={styles.modalSubtitle}>Cherchez une ville ou une mosquée</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Paris, Lyon, Alger..."
                            placeholderTextColor="#94a3b8"
                            value={cityInput}
                            onChangeText={setCityInput}
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.button, styles.cancelButton]}
                                onPress={() => {
                                    setModalVisible(false);
                                    setNearbyMosques([]);
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Annuler</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.button, styles.confirmButton]}
                                onPress={handleSearchLocation}
                                disabled={isLoadingLocation}
                            >
                                {isLoadingLocation ? (
                                    <ActivityIndicator color="white" size="small" />
                                ) : (
                                    <Text style={styles.confirmButtonText}>Rechercher</Text>
                                )}
                            </TouchableOpacity>
                        </View>

                        <View style={styles.divider}>
                            <Text style={styles.dividerText}>OU</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.gpsButton}
                            onPress={handleUseGPS}
                            disabled={isLoadingLocation}
                        >
                            <Navigation size={20} color="#10B981" />
                            <Text style={styles.gpsButtonText}>Utiliser ma position actuelle</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.gpsButton, { marginTop: 12, borderColor: '#6366F1', backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}
                            onPress={fetchNearbyMosques}
                            disabled={isLoadingMosques}
                        >
                            {isLoadingMosques ? (
                                <ActivityIndicator size="small" color="#6366F1" />
                            ) : (
                                <>
                                    <Building2 size={20} color="#6366F1" />
                                    <Text style={[styles.gpsButtonText, { color: '#6366F1' }]}>Mosquées à proximité</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {nearbyMosques.length > 0 && (
                            <View style={styles.mosquesListContainer}>
                                <Text style={styles.mosquesListTitle}>Mosquées trouvées ({nearbyMosques.length})</Text>
                                <FlatList
                                    data={nearbyMosques}
                                    keyExtractor={(item) => item.id.toString()}
                                    style={{ maxHeight: 200, width: '100%' }}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={styles.mosqueItem}
                                            onPress={() => handleSelectMosque(item)}
                                        >
                                            <Building2 size={16} color="#cbd5e1" />
                                            <View style={{ flex: 1 }}>
                                                <Text style={styles.mosqueName} numberOfLines={1}>{item.name}</Text>
                                                <Text style={styles.mosqueDistance}>{item.distance?.toFixed(1)} km</Text>
                                            </View>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        overflow: 'hidden',
        marginHorizontal: 0,
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    gradient: {
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    locationText: {
        color: '#e2e8f0',
        fontSize: 14,
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: '600',
    },
    dateText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Outfit',
        marginTop: 8,
    },
    hijriDate: {
        color: '#cbd5e1',
        fontSize: 14,
        fontFamily: 'Plus Jakarta Sans',
        marginTop: 2,
    },
    mainContent: {
        alignItems: 'center',
        marginBottom: 30,
    },
    clockText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
        fontFamily: 'Outfit',
        letterSpacing: 2,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    nextPrayerContainer: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        marginTop: 8,
        alignItems: 'center',
    },
    nextPrayerLabel: {
        color: '#e2e8f0',
        fontSize: 14,
        marginBottom: 2,
    },
    countdownText: {
        color: '#10B981',
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'Outfit',
    },
    prayersList: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 16,
        padding: 12,
    },
    prayerItem: {
        alignItems: 'center',
        flex: 1,
    },
    activePrayerItem: {
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderRadius: 8,
        marginHorizontal: -4,
        paddingVertical: 4,
    },
    prayerName: {
        color: '#94a3b8',
        fontSize: 12,
        marginBottom: 4,
        fontWeight: '500',
    },
    prayerTime: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    activeText: {
        color: '#10B981',
    },
    activeIndicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#10B981',
        marginTop: 4,
    },
    footer: {
        marginTop: 15,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        paddingTop: 10,
    },
    footerText: {
        color: '#cbd5e1',
        fontSize: 14,
        fontWeight: '500',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#1E293B',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 340,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#334155',
        maxHeight: '80%', // Limit height for list
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#94a3b8',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        backgroundColor: '#0F172A',
        borderRadius: 12,
        padding: 16,
        color: 'white',
        borderWidth: 1,
        borderColor: '#334155',
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    button: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#334155',
    },
    confirmButton: {
        backgroundColor: '#10B981',
    },
    cancelButtonText: {
        color: 'white',
        fontWeight: '600',
    },
    confirmButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    divider: {
        marginVertical: 20,
        width: '100%',
        alignItems: 'center',
    },
    dividerText: {
        color: '#64748b',
        fontSize: 12,
        fontWeight: '600',
    },
    gpsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        width: '100%',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(16, 185, 129, 0.3)',
    },
    gpsButtonText: {
        color: '#10B981',
        fontWeight: '600',
    },
    mosquesListContainer: {
        marginTop: 20,
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: '#334155',
        paddingTop: 10,
    },
    mosquesListTitle: {
        color: '#94a3b8',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
    },
    mosqueItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    mosqueName: {
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
    },
    mosqueDistance: {
        color: '#64748b',
        fontSize: 12,
    }
});
