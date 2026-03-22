import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useData } from '../../context/DataContext';
import { PRAYER_NAMES, PrayerName, SupererogatoryPrayerName } from '../../types';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';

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
        const isCompleted = isSupererogatory
            ? (prayerLog.supererogatory_prayers || []).includes(name as SupererogatoryPrayerName)
            : prayerLog.prayers[name as PrayerName] || false;

        const prayerNameKey = name as PrayerName;
        const prayerTimeStr = !isSupererogatory && prayerTimes ? prayerTimes[prayerNameKey] : '--:--';
        const prayerTime = !isSupererogatory && prayerTimes ? parseTimeToDate(prayerTimeStr) : null;
        const hasPrayerTimePassed = prayerTime ? currentTime > prayerTime : false;
        const isReady = userReadyFor === (name as PrayerName);

        return (
            <View
                key={name}
                style={[styles.row, isCompleted && styles.rowCompleted]}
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
                                    <Text style={[styles.buttonText, !isReady && styles.textPrepare]}>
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
        backgroundColor: darkTheme.glass,
        borderRadius: radius['2xl'],
        padding: spacing.xl,
        marginBottom: spacing.xl,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xl,
        gap: spacing.md,
    },
    headerIcon: {
        fontSize: 22,
    },
    title: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
    },
    list: {
        gap: spacing.md,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
        borderRadius: radius.xl,
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    rowCompleted: {
        backgroundColor: 'rgba(16,185,129,0.1)',
        borderColor: 'rgba(16,185,129,0.3)',
    },
    prayerInfo: {
        flex: 1,
    },
    prayerName: {
        fontSize: fs.base,
        fontWeight: fw.bold,
        color: darkTheme.text,
        marginBottom: 2,
    },
    superTag: {
        fontSize: fs.xs,
        color: darkTheme.textMuted,
        fontWeight: fw.normal,
    },
    textCompleted: {
        color: '#10B981',
    },
    prayerTime: {
        fontSize: fs.sm,
        color: darkTheme.textMuted,
        fontWeight: fw.medium,
    },
    actionContainer: {
        minWidth: 110,
        alignItems: 'flex-end',
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#10B981',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radius.lg,
        gap: 4,
    },
    pendingBadge: {
        backgroundColor: darkTheme.glass,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radius.lg,
    },
    pendingText: {
        color: darkTheme.textMuted,
        fontSize: fs.xs,
        fontWeight: fw.semibold,
    },
    checkMark: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: fw.bold,
    },
    completedText: {
        color: '#FFFFFF',
        fontSize: fs.xs,
        fontWeight: fw.bold,
    },
    button: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radius.lg,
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
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: fs.sm,
        fontWeight: fw.bold,
    },
    textPrepare: {
        color: darkTheme.textMuted,
    },
});

export default PrayerTracker;
