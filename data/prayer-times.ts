
// FIX: Changed import path to be explicit.
import { PrayerTimes, PrayerTimeSettings } from '../types';

export const fetchPrayerTimes = async (
    city: string,
    country: string,
    settings: PrayerTimeSettings
): Promise<PrayerTimes | null> => {
    try {
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${settings.method}`);
        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }
        const data = await response.json();
        if (data.code === 200 && data.data.timings) {
            const { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha } = data.data.timings;

            let hijriDate = '';
            if (data.data.date && data.data.date.hijri) {
                const h = data.data.date.hijri;
                hijriDate = `${h.day} ${h.month.en} ${h.year}`;
            }

            return { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha, hijriDate };
        }
        console.warn('Prayer time API did not return valid data:', data);
        return null;
    } catch (error) {
        console.error("Error fetching prayer times:", error);
        return null;
    }
};