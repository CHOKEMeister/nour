/**
 * 🔔 Nour - Système de Notifications Intelligent
 * Gère les rappels de prière, streaks, et notifications contextuelles
 */

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { PrayerName, PrayerTimes } from '../../types';

// Notification preferences type
export interface NotificationPreferences {
    enabled: boolean;
    prayerReminders: Record<PrayerName, boolean>;
    reminderMinutesBefore: number; // 5, 10, 15, 30
    streakReminder: boolean;
    dailyVerse: boolean;
    dailyVerseTime: string; // "08:00"
    sound: 'azan' | 'notification' | 'silent';
}

// Default preferences
export const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
    enabled: true,
    prayerReminders: {
        Fajr: true,
        Dhuhr: true,
        Asr: true,
        Maghrib: true,
        Isha: true,
    },
    reminderMinutesBefore: 15,
    streakReminder: true,
    dailyVerse: true,
    dailyVerseTime: '08:00',
    sound: 'notification',
};

// Encouraging messages per prayer
const PRAYER_MESSAGES: Record<PrayerName, string[]> = {
    Fajr: [
        '🌅 Le Fajr approche ! Le meilleur moment pour commencer la journée avec Allah.',
        '🌄 As-salatu khayrun min an-nawm — La prière est meilleur que le sommeil.',
        '☀️ Les anges du Fajr vous attendent. Soyez présent !',
    ],
    Dhuhr: [
        '🕐 C\'est l\'heure du Dhuhr ! Une pause pour se reconnecter.',
        '☀️ Le soleil est au zénith — prenez un moment pour Allah.',
        '🤲 Le Dhuhr vous invite à la tranquillité intérieure.',
    ],
    Asr: [
        '🌤️ L\'Asr approche ! Ne laissez pas la journée vous distraire.',
        '⏰ Gardez votre prière d\'Asr avant que le soleil ne se couche.',
        '🕌 Le Prophète ﷺ a insisté sur l\'importance de l\'Asr.',
    ],
    Maghrib: [
        '🌅 Le soleil se couche — place au Maghrib !',
        '🌇 Le Maghrib est un rendez-vous avec le coucher du soleil.',
        '🤲 Profitez de ce moment béni entre le jour et la nuit.',
    ],
    Isha: [
        '🌙 La nuit tombe, le moment de l\'Isha est arrivé.',
        '⭐ Terminez votre journée en beauté avec la prière de l\'Isha.',
        '🌌 Le calme de la nuit est parfait pour se rapprocher d\'Allah.',
    ],
};

/**
 * Register for push notifications
 */
export async function registerForPushNotificationsAsync(): Promise<string | undefined> {
    let token: string | undefined;

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#10B981',
        });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    if (finalStatus !== 'granted') {
        console.warn('Push notification permissions not granted');
        return undefined;
    }

    try {
        token = (await Notifications.getExpoPushTokenAsync()).data;
    } catch (error) {
        console.error('Error getting push token:', error);
    }

    return token;
}

/**
 * Parse a time string "HH:MM" to Date for today
 */
function parseTimeToDate(timeStr: string): Date {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
}

/**
 * Get a random encouraging message for a prayer
 */
function getRandomMessage(prayer: PrayerName): string {
    const messages = PRAYER_MESSAGES[prayer];
    return messages[Math.floor(Math.random() * messages.length)];
}

/**
 * Schedule all prayer notifications for today based on prayer times
 */
export async function schedulePrayerNotifications(
    prayerTimes: PrayerTimes,
    preferences: NotificationPreferences
): Promise<void> {
    if (!preferences.enabled) return;

    // Cancel existing prayer notifications first
    await cancelAllNotifications();

    const now = new Date();
    const prayerNames: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    for (const prayer of prayerNames) {
        if (!preferences.prayerReminders[prayer]) continue;

        const timeStr = prayerTimes[prayer];
        if (!timeStr) continue;

        const prayerDate = parseTimeToDate(timeStr);

        // Schedule reminder X minutes before
        const reminderDate = new Date(prayerDate.getTime() - preferences.reminderMinutesBefore * 60 * 1000);

        if (reminderDate > now) {
            try {
                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: `🕌 ${prayer} dans ${preferences.reminderMinutesBefore} min`,
                        body: getRandomMessage(prayer),
                        sound: preferences.sound === 'silent' ? undefined : 'default',
                        data: { type: 'prayer-reminder', prayer },
                    },
                    trigger: { type: 'timeInterval', seconds: Math.max(1, Math.floor((reminderDate.getTime() - Date.now()) / 1000)), repeats: false } as any,
                });
            } catch (error) {
                console.error(`Error scheduling ${prayer} notification:`, error);
            }
        }
    }
}

/**
 * Schedule a streak reminder notification
 */
export async function scheduleStreakReminder(
    ishaTime: string,
    currentStreak: number
): Promise<void> {
    const ishaDate = parseTimeToDate(ishaTime);
    const reminderDate = new Date(ishaDate.getTime() + 30 * 60 * 1000);
    const now = new Date();

    if (reminderDate <= now) return;

    try {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: `🔥 Ne perdez pas votre streak de ${currentStreak} jours !`,
                body: 'Il vous reste des prières à valider. Continuez votre belle série !',
                sound: 'default',
                data: { type: 'streak-reminder' },
            },
            trigger: { type: 'timeInterval', seconds: Math.max(1, Math.floor((reminderDate.getTime() - Date.now()) / 1000)), repeats: false } as any,
        });
    } catch (error) {
        console.error('Error scheduling streak reminder:', error);
    }
}

/**
 * Cancel all notifications
 */
export async function cancelAllNotifications(): Promise<void> {
    try {
        await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
        console.error('Error cancelling notifications:', error);
    }
}

/**
 * Schedule a one-time notification (backward-compatible)
 */
export async function schedulePrayerNotification(
    title: string,
    body: string,
    date: Date
): Promise<void> {
    if (date <= new Date()) return;

    await Notifications.scheduleNotificationAsync({
        content: {
            title,
            body,
            sound: 'default',
        },
        trigger: { type: 'timeInterval', seconds: Math.max(1, Math.floor((date.getTime() - Date.now()) / 1000)), repeats: false } as any,
    });
}
