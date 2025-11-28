
import type { ReactNode } from 'react';

// --- User & Auth ---
export interface User {
    id: string;
    displayName: string;
    email: string;
    partnerId?: string;
    profilePicture?: string;
    bio?: string;
    preferredReciterId?: string;
    isPremium?: boolean;
}

// --- Prayer & Worship ---
export type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
export const PRAYER_NAMES: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

export interface PrayerLog {
    date: string;
    prayers: { name: PrayerName; completed: boolean }[];
    supererogatoryPrayers: { name: string; completed: boolean }[];
}

export interface PrayerTimes {
    Fajr: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
}

// --- Gamification (New Concept: Light & Geometry) ---
export interface GamificationData {
    level: number;
    xp: number;
    xpToNextLevel: number;
    totalDeeds: number; // Total des bonnes actions
}

export interface Streak {
    currentDays: number;
    bestDays: number;
    lastUpdate: string;
}

export interface JourneyStep {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    isUnlocked: boolean;
    isCompleted: boolean;
    challenges: {
        id: string;
        text: string;
        target: number;
        current: number;
        unit: string;
    }[];
}

// --- Quran & Content ---
export interface Surah {
    id: number;
    name: string;
    arabicName: string;
    ayahCount: number;
    benefits?: string;
    recommendation?: string;
}

export interface SurahProgress {
    surahId: number;
    status: 'not_started' | 'in_progress' | 'done';
    completedAyahs: number;
}

// --- Misc ---
export type Theme = 'light' | 'dark' | 'system';
export type AccentTheme = 'default' | 'ramadan' | 'calm' | 'energy' | 'spirituality';
export type View = 'dashboard' | 'progression' | 'quran' | 'profile' | 'settings'; // Simplified for core
