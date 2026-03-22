
// types.ts
// FIX: Import ReactNode to use it as a type.
import type { ReactNode } from 'react';

export type SyncMode = 'solo' | 'couple' | 'family';
export type Theme = 'light' | 'dark' | 'system';
export type AccentTheme = 'default' | 'ramadan' | 'calm' | 'energy' | 'spirituality';

// Navigation view type - used for app navigation
export type View = 'dashboard' | 'quran-quest' | 'quran-read' | 'dua' | 'tasbih' | 'qibla' | 'learn' | 'guide' | 'chat' | 'coach' | 'ummah' | 'calendar' | 'gamification' | 'premium' | 'profile' | 'insights' | 'learning-hub' | 'hadith' | 'podcast' | 'sadaqah' | 'apple-watch' | 'widget' | 'notifications-concept' | 'ai-art-generator' | 'share-inspiration' | 'spiritual-therapy' | 'history-museum';


export type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
export const PRAYER_NAMES: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

export type SupererogatoryPrayerName = 'Salat Duha' | 'Qiyam al-Layl' | 'Rawatib';
export const SUPEREROGATORY_PRAYER_NAMES: SupererogatoryPrayerName[] = ['Salat Duha', 'Qiyam al-Layl', 'Rawatib'];

export interface Prayer {
    id?: string; // Added
    name: PrayerName;
    time?: string; // Added
    completed: boolean;
}

export interface SupererogatoryPrayer {
    name: SupererogatoryPrayerName;
    completed: boolean;
}

export interface PrayerLog {
    date: string;
    prayers: Record<PrayerName, boolean>;
    supererogatoryPrayers?: SupererogatoryPrayer[];
    supererogatory_prayers?: SupererogatoryPrayerName[]; // For Supabase compatibility
}

export interface TasbihLog {
    id?: string; // Added
    date: string;
    count: number;
}

// ... (lines 41-213 unchanged)

export interface GlobalChallenge {
    id: string;
    title: string;
    description: string;
    goal: number;
    target?: number;
    currentProgress: number;
    endDate?: string; // Added
}

export interface Reciter {
    id: string;
    name: string;
    style?: string;
}

export interface Dua {
    id: number;
    themeId: number;
    categoryId?: string; // Added
    arabic: string;
    transliteration: string;
    translation: string;
    titleFr?: string; // Added
    titleAr?: string; // Added
    source?: string;
    audioSrc?: string; // URL for audio playback
    audioUrl?: string; // Added alias
    tags?: string[]; // e.g., 'morning', 'evening', 'stress', 'protection'
    context?: string; // When to say it (e.g., "Before sleeping")
    isFavorite?: boolean; // Added
    recitedCount?: number; // Added
}

export interface DuaTheme {
    id: number;
    name: string;
    icon: string;
    colorClass?: string; // For UI gradients
}

// Gamification types
export interface GamificationData {
    level: number;
    xp: number;
    xpToNextLevel: number;
    skillPoints: number;
    totalDeeds: number;
}

export type QuestType = 'daily' | 'weekly' | 'monthly';
export type QuestStatus = 'incomplete' | 'complete' | 'claimed';

export interface Quest {
    id: string;
    type: QuestType;
    title: string;
    description: string;
    xpReward: number;
    status: QuestStatus;
    progress: number;
    goal: number;
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    icon: string;
    cost: number;
    isUnlocked: boolean;
    dependencies: string[];
    position: { x: number; y: number };
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    isEarned: boolean;
}

// Tajwid Checker types
export interface TajwidAnalysisResult {
    overallScore: number;
    detailedFeedback: {
        rule: string;
        status: 'Excellent' | 'Bon' | 'À améliorer';
        feedback: string;
    }[];
}

// Prayer Guide types
export interface AblutionStep {
    id: number;
    title: string;
    repetition: string;
    description: string;
    icon: string;
    details?: {
        text: string;
        note?: string;
        audio?: {
            arabic: string;
            transliteration: string;
            src: string;
        };
    };
    commonError?: string;
    tip?: string;
    checklist?: string[];
}

export interface SalatRecitation {
    title: string;
    isObligatory?: boolean;
    repetition?: string;
    arabic: string;
    transliteration: string;
    translation: string;
    audioSrc?: string;
    source?: string;
}

export interface SalatStep {
    id: number;
    title: string;
    position: string;
    icon: string;
    illustrationUrl?: string;
    gesture?: string;
    postureNotes?: string[];
    commonError?: string;
    tip?: string;
    recitations: SalatRecitation[];
}

export interface SalatPillar {
    id: number;
    title: string;
    description: string;
    importance: 'Obligatoire';
    whatIfForgotten: string;
}

export interface FaqItem {
    question: string;
    answer: string;
    videoLink?: string;
    resourceLink?: string;
}

export interface FaqCategory {
    title: string;
    icon: string;
    questions: FaqItem[];
}

export type HadithCategory = 'faith' | 'manners' | 'worship' | 'family' | 'heart' | 'knowledge';

export interface Hadith {
    id: number;
    text: string;
    arabic?: string; // Added arabic text
    source: string;
    grade?: string; // e.g., "Sahih"
    category?: HadithCategory;
    tags?: string[];
}

export interface IslamicEvent {
    month: number;
    day: number;
    name: string;
    icon: string;
}

// Podcast Player types
export interface TranscriptLine {
    timestamp: number; // in seconds
    text: string;
}

export interface Episode {
    id: string;
    title: string;
    duration: number; // in seconds
    audioSrc: string;
    transcript: TranscriptLine[];
}

export interface PodcastSeries {
    id: string;
    title: string;
    author: string;
    coverArt: string;
    description: string;
    episodes: Episode[];
}

export interface Bookmark {
    time: number;
    note: string;
}

export interface HistoricalEvent {
    id: string;
    eraId: string;
    year: string;
    title: string;
    description: string;
    icon: string;
    image?: string;
}

export interface HistoricalEra {
    id: string;
    title: string;
    period: string;
    summary: string;
    colorClass: string;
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

export interface JournalEntry {
    mood: string | null;
}

// Merged from app.types.ts
export interface UserSettings {
    notifications: boolean;
    theme: 'light' | 'dark' | 'system';
    language: string;
    childMode?: boolean; // Mode enfant pour Coran Quest
}

export interface SurahData {
    id: number;
    name: string;
    nameArabic: string;
    nameTransliteration: string;
    nameTranslation: string;
    versesCount: number;
    revelationPlace: 'Mecca' | 'Medina';
    status: SurahStatus;
}

export type AppMode = 'solo' | 'duo' | 'family';


export interface User {
    id: string;
    fullName: string;
    email?: string;
    avatarUrl?: string;
    partnerId?: string;
    createdAt: string;
}

export interface Group {
    id: string;
    name: string;
    members: string[];
}

export interface Streak {
    currentDays: number;
    bestDays: number;
    lastUpdate: string;
}

export type SurahStatus = 'not-started' | 'not_started' | 'reading' | 'completed';

// Alias for backwards compatibility
export type Surah = SurahData;

export interface SurahProgress {
    surahId: number;
    versesRead: number[];
    lastRead: string;
    status: SurahStatus;
}

export interface DuaUserData {
    isFavorite: boolean;
    note?: string;
    count: number;
}

export interface LessonItem {
    id: string;
    title: string;
    completed: boolean;
}

export interface PrayerTimes {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
    hijriDate?: string;
    [key: string]: string | undefined;
}

export interface Location {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
}

export interface PrayerTimeSettings {
    method: number;
    calculationMethod: string;
    asrMethod: 'Standard' | 'Hanafi';
    adjustments: Record<PrayerName, number>;
}

export type MessageType = 'text' | 'verse' | 'dua' | 'audio' | 'system';

export interface ChatMessage {
    id: string;
    senderId: string;
    content: string;
    timestamp: number;
    type: MessageType;
    role?: string;
    read?: boolean;
    metadata?: any;
}

export interface CoachMessage {
    id: string;
    role: 'user' | 'model';
    content: string;
    createdAt: string;
}

export interface SupererogatoryPrayerSettings {
    enabled: boolean;
    notifications: boolean;
    // Allow indexing by string for flexibility, or map specific names
    [key: string]: boolean | Record<string, boolean>;
    prayers: Record<SupererogatoryPrayerName, boolean>;
}

export interface TextMessage extends ChatMessage { type: 'text'; }
export interface SharedVerseMessage extends ChatMessage { type: 'verse'; verseId: string; }
export interface SharedDuaMessage extends ChatMessage { type: 'dua'; duaId: number; }
export interface AudioMessage extends ChatMessage { type: 'audio'; audioUrl: string; duration: number; }
export interface SystemMessage extends ChatMessage { type: 'system'; }

export interface SharedDhikr {
    id: string;
    text: string;
    phraseIndex: number;
    count: number;
}
