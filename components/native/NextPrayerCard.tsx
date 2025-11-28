import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useData } from '../../context/DataContext';
import { PRAYER_NAMES, PrayerName } from '../../types';

const StatusIndicator: React.FC<{ name: string, isReady: boolean }> = ({ name, isReady }) => (
    <View style={styles.statusRow}>
        <Text style={styles.statusName}>{name}</Text>
        <View style={styles.statusBadge}>
            <View style={[styles.statusIndicator, { backgroundColor: isReady ? "#10B981" : "#CBD5E1" }]} />
            <Text style={[styles.statusText, { color: isReady ? "#10B981" : "#94A3B8" }]}>
                {isReady ? 'Prêt(e)' : 'Pas prêt'}
            </Text>
        </View>
    </View>
);

const NextPrayerCard: React.FC = () => {
    const { prayerTimes, currentUser, partner, prayerReadyStates } = useData();
    const [nextPrayer, setNextPrayer] = useState<{ name: PrayerName; time: string; diff: number } | null>(null);

    useEffect(() => {
        if (!prayerTimes) return;

        const calculateNextPrayer = () => {
            const now = new Date();
            let next: { name: PrayerName, time: string, diff: number } | null = null;

            for (const name of PRAYER_NAMES) {
                const prayerTime = new Date();
                const [h, m] = prayerTimes[name].split(':').map(Number);
                prayerTime.setHours(h, m, 0, 0);

                if (prayerTime > now) {
                    const diff = prayerTime.getTime() - now.getTime();
                    if (!next || diff < next.diff) {
                        next = { name, time: prayerTimes[name], diff };
                    }
                }
            }

            if (!next) {
                const tomorrowFajr = new Date();
                tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
                const [h, m] = prayerTimes.Fajr.split(':').map(Number);
                tomorrowFajr.setHours(h, m, 0, 0);
                next = { name: "Fajr", time: prayerTimes.Fajr, diff: tomorrowFajr.getTime() - now.getTime() };
            }

            setNextPrayer(next);
        };

        calculateNextPrayer();
        const interval = setInterval(calculateNextPrayer, 1000);

        return () => clearInterval(interval);
    }, [prayerTimes]);

    const formatDiff = (ms: number) => {
        if (ms < 0) return '00:00:00';
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    if (!prayerTimes) {
        return (
            <View style={styles.container}>
                <Text style={styles.loadingText}>Définissez votre localisation...</Text>
            </View>
        );
    }

    if (!nextPrayer) {
        return (
            <View style={styles.container}>
                <Text style={styles.loadingText}>Calcul...</Text>
            </View>
        );
    }

    const myReadyStatus = prayerReadyStates[currentUser.id] === nextPrayer.name;
    const partnerReadyStatus = partner ? prayerReadyStates[partner.id] === nextPrayer.name : false;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.imageHeader}>
                    <Image source={require('../../assets/images/mosque_header.png')} style={styles.headerImage} resizeMode="contain" />
                </View>
                <View style={styles.headerTop}>
                    <Text style={styles.label}>PROCHAINE PRIÈRE</Text>
                    <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveText}>LIVE</Text>
                    </View>
                </View>

                <View style={styles.mainInfo}>
                    <View>
                        <Text style={styles.prayerName}>{nextPrayer.name}</Text>
                        <Text style={styles.prayerTime}>{nextPrayer.time}</Text>
                    </View>
                    <View style={styles.countdownContainer}>
                        <Text style={styles.countdownLabel}>DANS</Text>
                        <Text style={styles.countdown}>{formatDiff(nextPrayer.diff)}</Text>
                    </View>
                </View>
            </View>

            {partner && (
                <View style={styles.footer}>
                    <StatusIndicator name="Vous" isReady={myReadyStatus} />
                    <View style={styles.verticalDivider} />
                    <StatusIndicator name={partner.displayName || 'Partenaire'} isReady={partnerReadyStatus} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    header: {
        marginBottom: 20,
    },
    imageHeader: {
        alignItems: 'center',
        marginBottom: 10,
    },
    headerImage: {
        width: '100%',
        height: 80,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    label: {
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '700',
        letterSpacing: 1,
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF2F2',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#EF4444',
        marginRight: 6,
    },
    liveText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#EF4444',
    },
    mainInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    prayerName: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    prayerTime: {
        fontSize: 18,
        fontWeight: '600',
        color: '#64748B',
    },
    countdownContainer: {
        alignItems: 'flex-end',
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
    },
    countdownLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#10B981',
        marginBottom: 2,
        letterSpacing: 0.5,
    },
    countdown: {
        fontSize: 20,
        fontFamily: 'monospace',
        fontWeight: '700',
        color: '#10B981',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    verticalDivider: {
        width: 1,
        height: 24,
        backgroundColor: '#E2E8F0',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusName: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
        marginRight: 4,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    statusIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    loadingText: {
        textAlign: 'center',
        color: '#64748B',
        fontSize: 16,
    },
});

export default NextPrayerCard;
