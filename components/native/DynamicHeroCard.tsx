import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useData } from '../../context/DataContext';

export const gradients = {
    dawn: ['#FEF3C7', '#FDE68A', '#FCA5A5'] as const,      // Jaune/Rose aube
    day: ['#DBEAFE', '#93C5FD', '#60A5FA'] as const,       // Bleu ciel
    dusk: ['#FDE68A', '#FB923C', '#DC2626'] as const,      // Orange/Rouge crépuscule
    night: ['#4F46E5', '#3730A3', '#1E1B4B'] as const,     // Violet foncé nuit
};

interface DynamicHeroCardProps {
    userName: string;
    partner?: any;
    partnerReadyState?: string | null;
    partnerCompletedCount?: number;
}

export default function DynamicHeroCard({
    userName,
    partner,
    partnerReadyState,
    partnerCompletedCount
}: DynamicHeroCardProps) {
    const { prayerTimes } = useData();

    // Déterminer human gradient selon l'heure
    const getTimeBasedGradient = () => {
        if (!prayerTimes) return gradients.night;

        const now = new Date();
        const currentHour = now.getHours();
        const currentMinutes = now.getMinutes();
        const currentTime = currentHour * 60 + currentMinutes;

        // Parser les heures de prière
        const parseTime = (timeStr: string) => {
            const [hours, minutes] = timeStr.split(':').map(Number);
            return hours * 60 + minutes;
        };

        const fajrTime = parseTime(prayerTimes.Fajr);
        const sunriseTime = fajrTime + 90; // Approximation: Sunrise ~90min après Fajr
        const maghribTime = parseTime(prayerTimes.Maghrib);
        const ishaTime = parseTime(prayerTimes.Isha);

        // Logique des périodes
        if (currentTime >= fajrTime && currentTime < sunriseTime) {
            return gradients.dawn; // Aube
        } else if (currentTime >= sunriseTime && currentTime < maghribTime) {
            return gradients.day; // Jour
        } else if (currentTime >= maghribTime && currentTime < ishaTime) {
            return gradients.dusk; // Crépuscule
        } else {
            return gradients.night; // Nuit
        }
    };

    // Calculer le temps avant la prochaine prière
    const getNextPrayer = () => {
        if (!prayerTimes) return null;

        const now = new Date();
        const prayerNames = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

        for (const prayer of prayerNames) {
            const [hours, minutes] = prayerTimes[prayer].split(':').map(Number);
            const prayerTime = new Date();
            prayerTime.setHours(hours, minutes, 0, 0);

            if (prayerTime > now) {
                const diff = prayerTime.getTime() - now.getTime();
                const minutesLeft = Math.floor(diff / 60000);
                const hoursLeft = Math.floor(minutesLeft / 60);
                const minsLeft = minutesLeft % 60;

                if (hoursLeft > 0) {
                    return { name: prayer, time: `${hoursLeft}h ${minsLeft}min` };
                } else {
                    return { name: prayer, time: `${minsLeft}min` };
                }
            }
        }

        // Si aucune prière aujourd'hui, retourner Fajr de demain
        return { name: 'Fajr', time: 'demain' };
    };

    const currentGradient = getTimeBasedGradient();
    const nextPrayer = getNextPrayer();

    return (
        <LinearGradient
            colors={currentGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
        >
            <View style={styles.heroHeader}>
                <Text style={styles.heroDate}>
                    🌙 {new Date().toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long'
                    })}
                </Text>
            </View>

            <Text style={styles.heroTitle}>As-salamu alaykum,</Text>
            <Text style={styles.heroName}>{userName}</Text>

            {nextPrayer && (
                <View style={styles.nextPrayerContainer}>
                    <Text style={styles.nextPrayerLabel}>Prochaine prière</Text>
                    <Text style={styles.nextPrayerText}>
                        {nextPrayer.name} dans {nextPrayer.time}
                    </Text>
                </View>
            )}

            {partner && (
                <View style={styles.partnerStatusContainer}>
                    <Text style={styles.heroSubtitle}>
                        {partnerReadyState
                            ? `👋 ${partner.fullName} est prêt pour ${partnerReadyState} !`
                            : `${partner.fullName} a prié ${partnerCompletedCount || 0} fois aujourd'hui.`}
                    </Text>
                </View>
            )}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    heroCard: {
        borderRadius: 24,
        padding: 24,
        minHeight: 200,
        position: 'relative',
        overflow: 'hidden',
    },
    heroHeader: {
        marginBottom: 8,
    },
    heroDate: {
        color: 'rgba(255,255,255,0.95)',
        fontSize: 14,
        fontWeight: '600',
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'Outfit',
        lineHeight: 30,
    },
    heroName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'Outfit',
        marginBottom: 16,
    },
    nextPrayerContainer: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.25)',
    },
    nextPrayerLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    nextPrayerText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    heroSubtitle: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.95)',
        fontWeight: '500',
    },
    partnerStatusContainer: {
        marginTop: 8,
    },
});
