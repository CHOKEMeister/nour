/**
 * 🕌 Nour - Domain Hooks
 * Thin wrappers around DataContext for cleaner component code.
 * 
 * Instead of importing useData() and destructuring 10+ values,
 * components can import focused hooks like usePrayer() or useTasbih().
 */

import { useData } from '../context/DataContext';
import { PrayerName } from '../types';

// ─── Prayer Hook ────────────────────────────────────────────
export function usePrayer() {
    const {
        prayerLogs,
        getPrayerLogForDate,
        togglePrayer,
        prayerTimes,
        isLoadingPrayerTimes,
        prayerTimeSettings,
        setPrayerTimeSettings,
        location,
        setLocation,
        togglePrayerReady,
        prayerReadyStates,
        supererogatorySettings,
        getSupererogatorySettings,
        setSupererogatorySettings,
        toggleSupererogatoryPrayer,
        currentUser,
    } = useData();

    const today = new Date().toISOString().split('T')[0];
    const todayLog = getPrayerLogForDate(currentUser.id, today);

    const completedCount = Object.values(todayLog.prayers).filter(Boolean).length;
    const totalPrayers = 5;
    const completionPercent = Math.round((completedCount / totalPrayers) * 100);
    const allCompleted = completedCount === totalPrayers;

    return {
        prayerLogs,
        getPrayerLogForDate,
        togglePrayer,
        prayerTimes,
        isLoadingPrayerTimes,
        prayerTimeSettings,
        setPrayerTimeSettings,
        location,
        setLocation,
        togglePrayerReady,
        prayerReadyStates,
        supererogatorySettings,
        getSupererogatorySettings,
        setSupererogatorySettings,
        toggleSupererogatoryPrayer,
        todayLog,
        completedCount,
        totalPrayers,
        completionPercent,
        allCompleted,
        userId: currentUser.id,
    };
}

// ─── Tasbih Hook ────────────────────────────────────────────
export function useTasbih() {
    const {
        tasbihLogs,
        incrementTasbih,
        getTasbihCountForDate,
        getTasbihCountForWeek,
        getLifetimeTasbihCount,
        resetLifetimeTasbih,
        sharedDhikr,
        incrementSharedDhikr,
        changeSharedDhikrPhrase,
        resetSharedDhikr,
        currentUser,
    } = useData();

    const today = new Date().toISOString().split('T')[0];

    return {
        tasbihLogs,
        incrementTasbih,
        todayCount: getTasbihCountForDate(currentUser.id, today),
        weekCount: getTasbihCountForWeek(currentUser.id),
        lifetimeCount: getLifetimeTasbihCount(currentUser.id),
        resetLifetimeTasbih,
        sharedDhikr,
        incrementSharedDhikr,
        changeSharedDhikrPhrase,
        resetSharedDhikr,
    };
}

// ─── Quran Hook ─────────────────────────────────────────────
export function useQuran() {
    const {
        surahProgress,
        getSurahProgress,
        updateSurahStatus,
        quranCompletion,
        defaultReciterId,
        setDefaultReciterId,
        currentUser,
    } = useData();

    return {
        surahProgress,
        getSurahProgress: (surahId: number) => getSurahProgress(currentUser.id, surahId),
        updateSurahStatus,
        completionPercent: quranCompletion(currentUser.id),
        defaultReciterId,
        setDefaultReciterId,
    };
}

// ─── Streak Hook ────────────────────────────────────────────
export function useStreak() {
    const { streaks, getStreak, getHistory, currentUser } = useData();

    const streak = getStreak(currentUser.id);
    const isMilestone = [3, 7, 14, 30, 40, 100, 365].includes(streak.currentDays);

    return {
        streak,
        currentDays: streak.currentDays,
        bestDays: streak.bestDays,
        isMilestone,
        history: (days: number) => getHistory(currentUser.id, days),
    };
}

// ─── Dua Hook ───────────────────────────────────────────────
export function useDua() {
    const {
        duaUserData,
        isDuaFavorite,
        toggleFavoriteDua,
        getDuaNote,
        updateDuaNote,
    } = useData();

    return {
        duaUserData,
        isDuaFavorite,
        toggleFavoriteDua,
        getDuaNote,
        updateDuaNote,
    };
}

// ─── Learning Hook ──────────────────────────────────────────
export function useLearning() {
    const {
        completedLessons,
        isLessonCompleted,
        toggleLessonCompleted,
        completeAllLessonsInLevel,
        uncompleteAllLessonsInLevel,
    } = useData();

    return {
        completedLessons,
        isLessonCompleted,
        toggleLessonCompleted,
        completeAllLessonsInLevel,
        uncompleteAllLessonsInLevel,
    };
}

// ─── Partner Hook ───────────────────────────────────────────
export function usePartner() {
    const {
        partner,
        isPartnerOnline,
        updatePartnerNickname,
        messages,
        sendMessage,
        currentUser,
        group,
        groupMembers,
        allGroupMembers,
        getUser,
    } = useData();

    return {
        partner,
        isPartnerOnline,
        updatePartnerNickname,
        messages,
        sendMessage,
        currentUser,
        group,
        groupMembers,
        allGroupMembers,
        getUser,
        hasPartner: !!partner,
    };
}

// ─── Theme Hook ─────────────────────────────────────────────
export function useAppTheme() {
    const {
        theme,
        setTheme,
        accentTheme,
        setAccentTheme,
        illustratedMode,
        setIllustratedMode,
        isKidsMode,
        setIsKidsMode,
        isHighContrast,
        setIsHighContrast,
    } = useData();

    const isDark = theme === 'dark';

    return {
        theme,
        setTheme,
        isDark,
        accentTheme,
        setAccentTheme,
        illustratedMode,
        setIllustratedMode,
        isKidsMode,
        setIsKidsMode,
        isHighContrast,
        setIsHighContrast,
    };
}

// ─── User Profile Hook ─────────────────────────────────────
export function useProfile() {
    const {
        currentUser,
        updateCurrentUser,
        appMode,
        setAppMode,
        notificationsEnabled,
        toggleNotifications,
    } = useData();

    return {
        user: currentUser,
        updateUser: updateCurrentUser,
        appMode,
        setAppMode,
        notificationsEnabled,
        toggleNotifications,
    };
}
