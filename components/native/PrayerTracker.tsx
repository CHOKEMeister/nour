import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useData } from '../../context/DataContext';
import { PRAYER_NAMES, PrayerName, SupererogatoryPrayerName } from '../../types';

interface PrayerTrackerProps {
    userId?: string;
    readOnly?: boolean;
}

const PrayerTracker: React.FC<PrayerTrackerProps> = ({ userId, readOnly = false }) => {
    const {
        getPrayerLogForDate,
        togglePrayer,
        currentUser,
        prayerTimes,
        prayerReadyStates,
        togglePrayerReady,
        supererogatorySettings,
        toggleSupererogatoryPrayer
    } = useData();

    const targetUserId = userId || currentUser.id;
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000 * 60);
        return () => clearInterval(timer);
    }, []);

    const today = new Date().toISOString().split('T')[0];
    const prayerLog = getPrayerLogForDate(targetUserId, today);
    const userReadyFor = prayerReadyStates[targetUserId];

    const parseTimeToDate = (timeStr: string) => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        const date = new Date();
        date.setHours(hours, minutes, 0, 0);
        return date;
    };

    const renderPrayerRow = (name: string, isSupererogatory = false) => {
        // Safe access to supererogatory prayers with fallback
        const isCompleted = isSupererogatory
            ? (prayerLog.supererogatory_prayers || []).includes(name as SupererogatoryPrayerName)
            : prayerLog.prayers[name as PrayerName] || false;

        // Cast name for indexing prayerTimes safely
        const prayerNameKey = name as PrayerName;
        const prayerTimeStr = !isSupererogatory && prayerTimes ? prayerTimes[prayerNameKey] : '--:--';
        const prayerTime = !isSupererogatory && prayerTimes ? parseTimeToDate(prayerTimeStr) : null;
        const hasPrayerTimePassed = prayerTime ? currentTime > prayerTime : false;
        const isReady = userReadyFor === (name as PrayerName);

        return (
            <View
                key={name}
                style={[
                    styles.row,
                    isCompleted && styles.rowCompleted
                ]}
            >
                <View style={styles.prayerInfo}>
                    <Text style={[styles.prayerName, isCompleted && styles.textCompleted]}>
                        {name} {isSupererogatory && <Text style={styles.superTag}>(Sunnah)</Text>}
                    </Text>
                    {!isSupererogatory && <Text style={styles.prayerTime}>{prayerTimeStr}</Text>}
                </View>

                <View style={styles.actionContainer}>
                    {isCompleted ? (
                        <View style={styles.completedBadge}>
                            <Text style={styles.checkMark}>✓</Text>
                            <Text style={styles.completedText}>Accomplie</Text>
                        </View>
                    ) : readOnly ? (
                        <View style={styles.pendingBadge}>
                            <Text style={styles.pendingText}>En attente</Text>
                        </View>
                    ) : (
                        <>
                            {(!isSupererogatory && !hasPrayerTimePassed) ? (
                                <TouchableOpacity
                                    onPress={() => togglePrayerReady(name as PrayerName)}
                                    style={[
                                        styles.button,
                                        isReady ? styles.buttonReady : styles.buttonPrepare
                                    ]}
                                >
                                    <Text style={[styles.buttonText, !isReady && styles.textDark]}>
                                        {isReady ? '✓ Prêt(e)' : 'Me préparer'}
                                    </Text>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity
                                    onPress={() => isSupererogatory ? toggleSupererogatoryPrayer(name as SupererogatoryPrayerName) : togglePrayer(name as PrayerName)}
                                    style={[styles.button, styles.buttonValidate]}
                                >
                                    <Text style={styles.buttonText}>Valider</Text>
                                </TouchableOpacity>
                            )}
                        </>
                    )}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerIcon}>{readOnly ? '👀' : '✅'}</Text>
                <Text style={styles.title}>
                    {readOnly ? 'Suivi Partenaire' : 'Suivi des Prières'}
                </Text>
            </View>

            <View style={styles.list}>
                {PRAYER_NAMES.map(name => renderPrayerRow(name))}

                {/* Supererogatory Section */}
                {supererogatorySettings.enabled && Object.entries(supererogatorySettings.prayers)
                    .filter(([_, enabled]) => enabled)
                    .map(([name]) => renderPrayerRow(name, true))
                }
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 6,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        gap: 10,
    },
    headerIcon: {
        fontSize: 22,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    list: {
        gap: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: 14,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    rowCompleted: {
        backgroundColor: '#F0FDF4',
        borderColor: '#BBF7D0',
    },
    prayerInfo: {
        flex: 1,
    },
    prayerName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#334155',
        marginBottom: 2,
    },
    superTag: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: 'normal',
    },
    textCompleted: {
        color: '#059669',
    },
    prayerTime: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },
    actionContainer: {
        minWidth: 110,
        alignItems: 'flex-end',
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#10B981',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
        gap: 4,
    },
    pendingBadge: {
        backgroundColor: '#E2E8F0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    pendingText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    checkMark: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    completedText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    button: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
    },
    buttonValidate: {
        backgroundColor: '#0EA5E9',
    },
    buttonReady: {
        backgroundColor: '#10B981',
    },
    buttonPrepare: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#CBD5E1',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    textDark: {
        color: '#475569',
    },
});

export default PrayerTracker;
