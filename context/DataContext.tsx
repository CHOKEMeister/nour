import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback, useRef } from 'react';
import { User, Group, PrayerLog, PrayerName, Streak, SurahProgress, SurahStatus, DuaUserData, LessonItem, PrayerTimes, Location, PrayerTimeSettings, ChatMessage, CoachMessage, GlobalChallenge, SupererogatoryPrayerName, SupererogatoryPrayerSettings, SyncMode, TextMessage, SharedVerseMessage, SharedDuaMessage, AudioMessage, SystemMessage, Theme, AccentTheme, TasbihLog, SharedDhikr, JournalEntry, SurahData, UserSettings, AppMode } from '../types';
import { useColorScheme } from 'nativewind';
import { fetchPrayerTimes } from '../data/prayer-times';
import { SURAHS, PRAYER_NAMES } from '../constants/index';
import { storage } from '../utils/storage';
import { supabase } from '../lib/supabase';


// MOCK DATA
const MOCK_USERS: User[] = [
    { id: 'user1', fullName: 'You', email: 'you@example.com', partnerId: 'user2', createdAt: new Date().toISOString() },
    { id: 'user2', fullName: 'Aisha', email: 'aisha@example.com', partnerId: 'user1', createdAt: new Date().toISOString() },
    { id: 'user3', fullName: 'Omar', email: 'omar@example.com', createdAt: new Date().toISOString() },
];

const MOCK_GROUP: Group = {
    id: 'group1',
    name: "Famille & Amis",
    members: ['user1', 'user2', 'user3'],
};

const createInitialPrayerLog = (date: string): PrayerLog => ({
    date,
    prayers: { Fajr: false, Dhuhr: false, Asr: false, Maghrib: false, Isha: false },
    supererogatoryPrayers: [],
});

// Helper to calculate streak based on logs
const calculateStreakForUser = (userLogs: PrayerLog[]): number => {
    const isComplete = (log: PrayerLog) => {
        // Check if the log has all 5 prayers and all are completed
        if (!log.prayers) return false;
        return PRAYER_NAMES.every(name => log.prayers[name as PrayerName] === true);
    };

    const logsMap = new Map<string, PrayerLog>();
    userLogs.forEach(l => logsMap.set(l.date, l));

    const checkDate = (date: Date) => {
        const dateStr = date.toISOString().split('T')[0];
        return logsMap.has(dateStr) && isComplete(logsMap.get(dateStr)!);
    };

    const today = new Date();

    if (checkDate(today)) {
        // Today is done. Count backwards from today.
        let streak = 0;
        let d = new Date(today);
        while (checkDate(d)) {
            streak++;
            d.setDate(d.getDate() - 1);
        }
        return streak;
    } else {
        // Today is not done. Check yesterday.
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (checkDate(yesterday)) {
            // Streak is active but pending today. Count backwards from yesterday.
            let streak = 0;
            let d = new Date(yesterday);
            while (checkDate(d)) {
                streak++;
                d.setDate(d.getDate() - 1);
            }
            return streak;
        } else {
            // Streak broken or new user.
            return 0;
        }
    }
};

const usePersistentState = <T,>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void, boolean] => {
    const [storedValue, setStoredValue] = useState<T>(initialValue);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const load = async () => {
            const item = await storage.getItem(key);
            if (isMounted) {
                if (item) {
                    try {
                        setStoredValue(JSON.parse(item));
                    } catch (e) {
                        console.error("Failed to parse stored value for key", key, e);
                    }
                }
                setLoading(false);
            }
        };
        load();
        return () => { isMounted = false; };
    }, [key]);

    const setValue = (value: T | ((val: T) => T)) => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        storage.setItem(key, JSON.stringify(valueToStore));
    };

    return [storedValue, setValue, loading];
};

interface DataContextType {
    currentUser: User;
    updateCurrentUser: (updates: Partial<User>) => void;
    partner: User | undefined;
    group: Group;
    groupMembers: User[];
    allGroupMembers: User[];
    prayerLogs: Record<string, PrayerLog[]>;
    getPrayerLogForDate: (userId: string, date: string) => PrayerLog;
    togglePrayer: (prayerName: PrayerName) => void;
    streaks: Record<string, Streak>;
    getStreak: (userId: string) => Streak;
    getHistory: (userId: string, days: number) => PrayerLog[];
    surahProgress: Record<string, SurahProgress[]>;
    getSurahProgress: (userId: string, surahId: number) => SurahProgress | undefined;
    updateSurahStatus: (surahId: number, status: SurahStatus) => void;
    quranCompletion: (userId: string) => number;
    duaUserData: Record<string, Record<number, DuaUserData>>;
    isDuaFavorite: (duaId: number) => boolean;
    toggleFavoriteDua: (duaId: number) => void;
    getDuaNote: (duaId: number) => string;
    updateDuaNote: (duaId: number, note: string) => void;
    completedLessons: Record<string, string[]>;
    isLessonCompleted: (lessonId: string) => boolean;
    toggleLessonCompleted: (lessonId: string) => void;
    completeAllLessonsInLevel: (lessonIds: string[]) => void;
    uncompleteAllLessonsInLevel: (lessonIds: string[]) => void;
    location: Location | null;
    setLocation: (location: Location) => void;
    prayerTimeSettings: PrayerTimeSettings;
    setPrayerTimeSettings: (settings: PrayerTimeSettings) => void;
    prayerTimes: PrayerTimes | null;
    isLoadingPrayerTimes: boolean;
    messages: ChatMessage[];
    sendMessage: (messageData: any) => Promise<void>;
    coachMessages: CoachMessage[];
    setCoachMessages: React.Dispatch<React.SetStateAction<CoachMessage[]>>;
    globalChallenges: GlobalChallenge[];
    getUser: (userId: string) => User | undefined;
    supererogatorySettings: Record<string, SupererogatoryPrayerSettings>;
    getSupererogatorySettings: (userId?: string) => SupererogatoryPrayerSettings;
    setSupererogatorySettings: (settings: SupererogatoryPrayerSettings) => void;
    toggleSupererogatoryPrayer: (prayerName: SupererogatoryPrayerName) => void;
    syncMode: SyncMode;
    setSyncMode: (mode: SyncMode) => void;
    theme: Theme;
    setTheme: (theme: Theme) => void;
    accentTheme: AccentTheme;
    setAccentTheme: (theme: AccentTheme) => void;
    illustratedMode: boolean;
    setIllustratedMode: (enabled: boolean) => void;
    notificationsEnabled: boolean;
    toggleNotifications: () => Promise<void>;
    tasbihLogs: Record<string, TasbihLog[]>;
    incrementTasbih: () => void;
    getTasbihCountForDate: (userId: string, date: string) => number;
    getTasbihCountForWeek: (userId: string) => number;
    getLifetimeTasbihCount: (userId: string) => number;
    resetLifetimeTasbih: () => void;
    sharedDhikr: SharedDhikr;
    incrementSharedDhikr: () => void;
    changeSharedDhikrPhrase: (direction: 'next' | 'prev') => void;
    resetSharedDhikr: () => void;
    prayerReadyStates: Record<string, PrayerName | null>;
    togglePrayerReady: (prayerName: PrayerName) => void;
    isKidsMode: boolean;
    setIsKidsMode: (enabled: boolean) => void;
    isHighContrast: boolean;
    setIsHighContrast: (enabled: boolean) => void;
    isPartnerOnline: boolean;
    updatePartnerNickname: (nickname: string) => Promise<void>;
    // User Settings
    getUserSettings: (userId: string) => UserSettings | undefined;
    updateUserSettings: (userId: string, settings: Partial<UserSettings>) => void;
    // New additions for Journey
    journalEntries: JournalEntry[];
    addJournalEntry: (entry: JournalEntry) => void;
    readHadithIds: number[];
    markHadithAsRead: (id: number) => void;
    listenedPodcastIds: string[];
    markPodcastAsListened: (id: string) => void;
    appMode: AppMode | null;
    setAppMode: (mode: AppMode) => void;
    defaultReciterId: number;
    setDefaultReciterId: (id: number) => void;
    isLoadingData: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const parseTimeToDate = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
};

import { useAuthStore } from '../stores/authStore';

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user: authUser } = useAuthStore();
    const [currentUser, setCurrentUser] = useState<User>(() => {
        if (authUser) {
            return {
                id: authUser.id,
                email: authUser.email || '',
                fullName: authUser.user_metadata?.full_name || 'Utilisateur',
                createdAt: authUser.created_at,
                partnerId: undefined // Will be loaded from partnerships
            };
        }
        return MOCK_USERS[0];
    });

    // Sync with Auth Store
    useEffect(() => {
        if (authUser) {
            setCurrentUser(prev => ({
                ...prev,
                id: authUser.id,
                email: authUser.email || prev.email,
                fullName: authUser.user_metadata?.full_name || prev.fullName,
            }));
        }
    }, [authUser]);

    const [partner, setPartner] = useState<User | undefined>(undefined);
    const [isPartnerOnline, setIsPartnerOnline] = useState(false);

    // Load Partner
    useEffect(() => {
        const loadPartner = async () => {
            if (!authUser) return;

            try {
                // Try fetching with nicknames first
                let { data: partnershipData, error } = await supabase
                    .from('partnerships')
                    .select('id, user_id_1, user_id_2, nickname_1, nickname_2')
                    .or(`user_id_1.eq.${authUser.id},user_id_2.eq.${authUser.id}`)
                    .single();

                // If error (likely missing columns), try fetching without nicknames
                if (error) {
                    console.log('Error fetching with nicknames, trying fallback:', error.message);
                    const { data: fallbackData, error: fallbackError } = await supabase
                        .from('partnerships')
                        .select('id, user_id_1, user_id_2')
                        .or(`user_id_1.eq.${authUser.id},user_id_2.eq.${authUser.id}`)
                        .single();

                    if (fallbackError) throw fallbackError;
                    partnershipData = fallbackData as any;
                }

                if (partnershipData) {
                    const partnerId = partnershipData.user_id_1 === authUser.id ? partnershipData.user_id_2 : partnershipData.user_id_1;
                    setCurrentUser(prev => ({ ...prev, partnerId }));

                    let displayNickname = null;
                    // Check if nickname columns exist in the data before accessing
                    if ('nickname_1' in partnershipData) {
                        if (authUser.id === partnershipData.user_id_1) {
                            displayNickname = partnershipData.nickname_1;
                        } else {
                            displayNickname = partnershipData.nickname_2;
                        }
                    }

                    // Fetch partner profile for real name
                    const { data: profileData } = await supabase
                        .from('profiles')
                        .select('full_name, email')
                        .eq('id', partnerId)
                        .single();

                    // Create partner object for display
                    setPartner({
                        id: partnerId,
                        email: profileData?.email || '',
                        fullName: displayNickname || profileData?.full_name || 'Partenaire',
                        createdAt: new Date().toISOString() // Mock, not critical
                    });

                    // Fetch partner presence
                    const { data: presenceData } = await supabase
                        .from('user_presence')
                        .select('is_online')
                        .eq('user_id', partnerId)
                        .single();

                    if (presenceData) {
                        setIsPartnerOnline(presenceData.is_online);
                    }
                }
            } catch (e) {
                console.log('No partnership found or error loading partner:', e);
            }
        };
        loadPartner();
    }, [authUser]);

    const updatePartnerNickname = async (nickname: string) => {
        if (!currentUser.partnerId || !authUser) return;

        try {
            const { data: partnershipData } = await supabase
                .from('partnerships')
                .select('id, user_id_1, user_id_2')
                .or(`user_id_1.eq.${authUser.id},user_id_2.eq.${authUser.id}`)
                .single();

            if (!partnershipData) return;

            const updateField = authUser.id === partnershipData.user_id_1 ? 'nickname_1' : 'nickname_2';

            const { error } = await supabase
                .from('partnerships')
                .update({ [updateField]: nickname })
                .eq('id', partnershipData.id);

            if (error) throw error;

            // Update local state
            setPartner(prev => prev ? { ...prev, fullName: nickname || prev.fullName } : undefined);

        } catch (error) {
            console.error('Error updating nickname:', error);
            throw error;
        }
    };

    const [allUsers] = useState<User[]>(MOCK_USERS);
    const [group] = useState<Group>(MOCK_GROUP);
    const [prayerLogs, setPrayerLogs, l2] = usePersistentState<Record<string, PrayerLog[]>>('prayerLogs', { 'user1': [], 'user2': [], 'user3': [] });
    const [tasbihLogs, setTasbihLogs, l3] = usePersistentState<Record<string, TasbihLog[]>>('tasbihLogs', {});

    // Initial streaks can be 0 or fetched from local storage.
    const [streaks, setStreaks, l4] = usePersistentState<Record<string, Streak>>('streaks', {
        'user1': { currentDays: 0, bestDays: 0, lastUpdate: '' },
        'user2': { currentDays: 0, bestDays: 0, lastUpdate: '' },
        'user3': { currentDays: 0, bestDays: 0, lastUpdate: '' },
    });

    const [surahProgress, setSurahProgress, l5] = usePersistentState<Record<string, SurahProgress[]>>('surahProgress', {});
    const [duaUserData, setDuaUserData, l6] = usePersistentState<Record<string, Record<number, DuaUserData>>>('duaUserData', {});
    const [completedLessons, setCompletedLessons, l7] = usePersistentState<Record<string, string[]>>('completedLessons', {});
    const [location, setLocation, l8] = usePersistentState<Location | null>('location', { city: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522 });
    const [prayerTimeSettings, setPrayerTimeSettings, l9] = usePersistentState<PrayerTimeSettings>('prayerTimeSettings', { method: 2, calculationMethod: 'MWL', asrMethod: 'Standard', adjustments: { Fajr: 0, Dhuhr: 0, Asr: 0, Maghrib: 0, Isha: 0 } });
    const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
    const [isLoadingPrayerTimes, setIsLoadingPrayerTimes] = useState(true);
    const [messages, setMessages, l10] = usePersistentState<ChatMessage[]>('chatMessages', []);



    // Load messages from Supabase
    const loadMessages = async () => {
        if (!currentUser.partnerId) return;
        try {
            const { data, error } = await supabase
                .from('chat_messages')
                .select('*')
                .or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`)
                .order('created_at', { ascending: true })
                .limit(50);

            if (error) throw error;

            if (data) {
                const loadedMessages: ChatMessage[] = data.map((msg: any) => ({
                    id: msg.id,
                    senderId: msg.sender_id,
                    content: msg.content,
                    type: msg.type || 'text',
                    timestamp: new Date(msg.created_at).getTime(),
                    // Add other fields based on type if needed
                } as ChatMessage));
                setMessages(loadedMessages);
            }
        } catch (error) {
            console.error('Error loading messages:', error);
        }
    };

    // Initial load
    useEffect(() => {
        loadMessages();
    }, [currentUser.id, currentUser.partnerId]);

    const sendMessage = async (messageData: any) => {
        if (!currentUser.partnerId) return;

        const newMessage: ChatMessage = {
            id: Date.now().toString(), // Temporary ID
            senderId: currentUser.id,
            timestamp: Date.now(),
            role: 'user',
            ...messageData
        };

        // Optimistic update
        setMessages(prev => [...prev, newMessage]);

        try {
            const payload = {
                sender_id: currentUser.id,
                receiver_id: currentUser.partnerId,
                content: messageData.content || '',
                type: messageData.type || 'text',
                role: 'user',
                read: false
            };
            console.log('Sending message payload:', payload);

            const { error } = await supabase
                .from('chat_messages')
                .insert(payload);

            if (error) throw error;
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const [coachMessages, setCoachMessages, l11] = usePersistentState<CoachMessage[]>('coachMessages', [{ id: 'cm1', createdAt: new Date().toISOString(), role: 'model', content: "As-salamu alaykum! Je suis Nour, votre coach spirituel. Comment puis-je vous aider aujourd'hui ?" }]);
    const [supererogatorySettings, setSupererogatorySettings, l12] = usePersistentState<Record<string, SupererogatoryPrayerSettings>>('supererogatorySettings', {
        'user1': { enabled: true, notifications: true, 'Salat Duha': true, 'Qiyam al-Layl': true, 'Rawatib': false, prayers: { 'Salat Duha': false, 'Qiyam al-Layl': false, 'Rawatib': false } }
    });
    const [syncMode, setSyncMode, l13] = usePersistentState<SyncMode>('syncMode', 'couple');
    const [theme, setTheme, l14] = usePersistentState<Theme>('theme', 'dark');
    const [accentTheme, setAccentTheme, l15] = usePersistentState<AccentTheme>('accentTheme', 'default');
    const [illustratedMode, setIllustratedMode, l16] = usePersistentState<boolean>('illustratedMode', false);
    const [isKidsMode, setIsKidsMode, l17] = usePersistentState<boolean>('isKidsMode', false);
    const [isHighContrast, setIsHighContrast, l18] = usePersistentState<boolean>('isHighContrast', false);
    const [notificationsEnabled, setNotificationsEnabled, l19] = usePersistentState<boolean>('notificationsEnabled', false);
    const [sharedDhikr, setSharedDhikr, l20] = usePersistentState<SharedDhikr>('sharedDhikr', { id: 'sd1', text: 'SubhanAllah', phraseIndex: 0, count: 0 });
    // Realtime Subscriptions
    useEffect(() => {
        if (!currentUser.partnerId) return;

        const channel = supabase
            .channel('partner-updates')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'prayer_logs',
                    filter: `user_id=eq.${currentUser.partnerId}`,
                },
                (payload: any) => {
                    console.log('Partner prayer update:', payload);
                    // Refresh partner logs logic here
                    // In a real app, we would fetch the updated log or merge payload.new
                }
            )
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'surah_progress',
                    filter: `user_id=eq.${currentUser.partnerId}`,
                },
                (payload: any) => {
                    console.log('Partner surah update:', payload);
                }
            )
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'notifications',
                    filter: `receiver_id=eq.${currentUser.id}`,
                },
                (payload) => {
                    const notif = payload.new as any;
                    if (notif.type === 'ready_to_pray') {
                        // Show in-app notification
                        alert("👋 Votre partenaire est prêt à prier !");
                        setPrayerReadyStates(prev => ({ ...prev, [currentUser.partnerId!]: notif.payload.prayerName }));
                    }
                }
            )
            .subscribe();

        // Presence Subscription
        const presenceChannel = supabase
            .channel(`presence:${currentUser.partnerId}`)
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'user_presence', filter: `user_id=eq.${currentUser.partnerId}` },
                (payload) => {
                    if (payload.new && typeof payload.new === 'object' && 'is_online' in payload.new) {
                        const newData = payload.new as { is_online: boolean };
                        setIsPartnerOnline(!!newData.is_online);
                    }
                }
            )
            .subscribe();

        // Messages Subscription
        const messageChannel = supabase
            .channel('public:messages')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `receiver_id=eq.${currentUser.id}`,
                },
                (payload) => {
                    const newMsg = payload.new;
                    const message: ChatMessage = {
                        id: newMsg.id,
                        senderId: newMsg.sender_id,
                        content: newMsg.content,
                        type: newMsg.type || 'text',
                        timestamp: new Date(newMsg.created_at).getTime(),
                    } as ChatMessage;
                    setMessages(prev => [...prev, message]);
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
            supabase.removeChannel(messageChannel);
            supabase.removeChannel(presenceChannel);
        };
    }, [currentUser.partnerId]);

    const [prayerReadyStates, setPrayerReadyStates, l21] = usePersistentState<Record<string, PrayerName | null>>('prayerReadyStates', {});

    // New LocalStorage Hooks
    const [journalEntries, setJournalEntries, l22] = usePersistentState<JournalEntry[]>('journalEntries', []);
    const [readHadithIds, setReadHadithIds, l23] = usePersistentState<number[]>('readHadithIds', []);
    const [listenedPodcastIds, setListenedPodcastIds, l24] = usePersistentState<string[]>('listenedPodcastIds', []);
    const [appMode, setAppMode, l25] = usePersistentState<AppMode | null>('appMode', null);
    const [defaultReciterId, setDefaultReciterId, l26] = usePersistentState<number>('defaultReciterId', 7); // 7 = Mishary Rashid Alafasy

    const isLoadingData = l2 || l3 || l4 || l5 || l6 || l7 || l8 || l9 || l10 || l11 || l12 || l13 || l14 || l15 || l16 || l17 || l18 || l19 || l20 || l21 || l22 || l23 || l24 || l25 || l26;

    const prayerTimeouts = useRef<number[]>([]);

    const updateCurrentUser = (updates: Partial<User>) => {
        setCurrentUser(prev => ({ ...prev, ...updates }));
    };

    // Special Modes Effect (Kids, High Contrast)
    useEffect(() => {
        if (typeof document !== 'undefined') {
            const root = document.documentElement;
            root.classList.toggle('kids-mode', isKidsMode);
            root.classList.toggle('high-contrast', isHighContrast);
        }
    }, [isKidsMode, isHighContrast]);

    // Illustrated Mode Effect
    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('illustrated', illustratedMode);
        }
    }, [illustratedMode]);

    // Theming Effect
    const { colorScheme, setColorScheme } = useColorScheme();

    useEffect(() => {
        let isDarkMode = false;

        // Calculate desired mode
        if (theme === 'dark') {
            isDarkMode = true;
        } else if (theme === 'light') {
            isDarkMode = false;
        } else if (theme === 'system') {
            if (prayerTimes) {
                const now = new Date();
                const maghribTime = parseTimeToDate(prayerTimes.Maghrib);
                let fajrTime = parseTimeToDate(prayerTimes.Fajr);

                // Handle case where Fajr is on the next day
                if (fajrTime < maghribTime) {
                    if (now < fajrTime) { // Before Fajr in the morning
                        isDarkMode = true;
                    } else if (now >= maghribTime) { // After Maghrib in the evening
                        isDarkMode = true;
                    } else {
                        isDarkMode = false;
                    }
                } else { // Fajr and Maghrib are on the same day
                    isDarkMode = now >= maghribTime || now < fajrTime;
                }
            } else {
                // Fallback to system preference if no prayer times
                // On web we can check matchMedia, on native useColorScheme handles system automatically if we don't override
                if (typeof window !== 'undefined') {
                    isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
                }
            }
        }

        // Apply mode
        const newScheme = isDarkMode ? 'dark' : 'light';
        setColorScheme(newScheme);

        // Web specific handling for data-theme attribute
        if (typeof document !== 'undefined') {
            const root = document.documentElement;
            root.setAttribute('data-theme', accentTheme);
            root.classList.toggle('dark', isDarkMode);
        }
    }, [theme, accentTheme, prayerTimes, setColorScheme]);

    // Notification Scheduling Effect
    const scheduleNotifications = useCallback(() => {
        prayerTimeouts.current.forEach(clearTimeout);
        prayerTimeouts.current = [];

        if (!notificationsEnabled || !prayerTimes || (typeof Notification !== 'undefined' && Notification.permission !== 'granted')) {
            return;
        }

        const now = new Date();
        PRAYER_NAMES.forEach(name => {
            const timeStr = prayerTimes[name];
            if (!timeStr) return;

            const prayerTime = parseTimeToDate(timeStr);
            const timeUntilPrayer = prayerTime.getTime() - now.getTime();

            if (timeUntilPrayer > 0) {
                const timeoutId = setTimeout(() => {
                    if (typeof navigator !== 'undefined' && navigator.serviceWorker) {
                        navigator.serviceWorker.ready.then(registration => {
                            registration.showNotification(`Heure de la prière de ${name} `, {
                                body: "Il est temps de prier. Qu'Allah accepte.",
                                icon: '/logo192.png',
                                badge: '/logo72.png'
                            });
                        });
                    }
                }, timeUntilPrayer);
                prayerTimeouts.current.push(timeoutId as unknown as number);
            }
        });
    }, [notificationsEnabled, prayerTimes]);

    useEffect(() => {
        scheduleNotifications();
        return () => {
            prayerTimeouts.current.forEach(clearTimeout);
        };
    }, [scheduleNotifications]);

    const toggleNotifications = async () => {
        if (!notificationsEnabled) {
            if (typeof Notification !== 'undefined') {
                const permission = await Notification.requestPermission();
                if (permission === 'granted') {
                    setNotificationsEnabled(true);
                } else {
                    alert("Les notifications ont été bloquées. Veuillez les autoriser dans les paramètres de votre navigateur.");
                }
            }
        } else {
            setNotificationsEnabled(false);
        }
    };


    // Derived state
    // const partner = allUsers.find(u => u.id === currentUser.partnerId); // Removed duplicate

    const groupMembers = allUsers.filter(u => group.members.includes(u.id) && u.id !== currentUser.id);
    const allGroupMembers = allUsers.filter(u => group.members.includes(u.id));

    const getUser = (userId: string) => allUsers.find(u => u.id === userId);

    const getPrayerLogForDate = useCallback((userId: string, date: string): PrayerLog => {
        const userLogs = prayerLogs[userId] || [];
        const log = userLogs.find(l => l.date === date);
        return log || createInitialPrayerLog(date);
    }, [prayerLogs]);

    // Save prayer log to Supabase
    const savePrayerLog = async (log: PrayerLog) => {
        try {
            const { error } = await supabase
                .from('prayer_logs')
                .upsert({
                    user_id: currentUser.id,
                    date: log.date,
                    prayers: log.prayers,
                    supererogatory_prayers: log.supererogatory_prayers || []
                }, {
                    onConflict: 'user_id,date'
                });

            if (error) throw error;
        } catch (error) {
            console.error('Error saving prayer log:', error);
        }
    };

    // Load prayer logs from Supabase
    const loadPrayerLogs = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('prayer_logs')
                .select('*')
                .eq('user_id', userId)
                .order('date', { ascending: false })
                .limit(90); // Last 90 days

            if (error) throw error;

            if (data) {
                const logs: PrayerLog[] = data.map((row: any) => ({
                    date: row.date,
                    prayers: row.prayers,
                    supererogatory_prayers: row.supererogatory_prayers || [],
                    supererogatoryPrayers: [] // Legacy/Unused for now
                }));

                setPrayerLogs(prev => ({
                    ...prev,
                    [userId]: logs
                }));

                // Recalculate streak
                const currentStreak = calculateStreakForUser(logs);
                setStreaks(prev => {
                    const oldStreak = prev[userId] || { bestDays: 0, currentDays: 0, lastUpdate: '' };
                    return {
                        ...prev,
                        [userId]: {
                            currentDays: currentStreak,
                            bestDays: Math.max(oldStreak.bestDays, currentStreak),
                            lastUpdate: new Date().toISOString().split('T')[0]
                        }
                    };
                });
            }
        } catch (error) {
            console.error('Error loading prayer logs:', error);
        }
    };

    const togglePrayer = async (prayerName: PrayerName) => {
        const today = new Date().toISOString().split('T')[0];

        setPrayerLogs(prev => {
            const newLogs = { ...prev };
            const userLogs = newLogs[currentUser.id] ? [...newLogs[currentUser.id]] : [];

            let logIndex = userLogs.findIndex(l => l.date === today);
            let todayLog: PrayerLog;

            if (logIndex === -1) {
                todayLog = createInitialPrayerLog(today);
                todayLog.prayers[prayerName] = !todayLog.prayers[prayerName];
                userLogs.push(todayLog);
            } else {
                todayLog = {
                    ...userLogs[logIndex],
                    prayers: {
                        ...userLogs[logIndex].prayers,
                        [prayerName]: !userLogs[logIndex].prayers[prayerName]
                    }
                };
                userLogs[logIndex] = todayLog;
            }

            newLogs[currentUser.id] = userLogs;

            // Save to Supabase
            savePrayerLog(todayLog);

            // Recalculate Streak
            const currentStreak = calculateStreakForUser(userLogs);

            setStreaks(prevStreaks => {
                const oldStreak = prevStreaks[currentUser.id] || { bestDays: 0, currentDays: 0, lastUpdate: '' };
                return {
                    ...prevStreaks,
                    [currentUser.id]: {
                        currentDays: currentStreak,
                        bestDays: Math.max(oldStreak.bestDays, currentStreak),
                        lastUpdate: today
                    }
                };
            });

            return newLogs;
        });
    };

    const toggleSupererogatoryPrayer = (prayerName: SupererogatoryPrayerName) => {
        const today = new Date().toISOString().split('T')[0];
        setPrayerLogs(prev => {
            const newLogs = { ...prev };
            const userLogs = newLogs[currentUser.id] || [];
            let todayLog = userLogs.find(l => l.date === today);

            if (!todayLog) {
                todayLog = createInitialPrayerLog(today);
                userLogs.push(todayLog);
            }

            if (todayLog.supererogatory_prayers) {
                const existingIndex = todayLog.supererogatory_prayers.indexOf(prayerName);
                if (existingIndex >= 0) {
                    todayLog.supererogatory_prayers.splice(existingIndex, 1);
                } else {
                    todayLog.supererogatory_prayers.push(prayerName);
                }
            } else {
                todayLog.supererogatory_prayers = [prayerName];
            }

            newLogs[currentUser.id] = [...userLogs.filter(l => l.date !== today), todayLog];
            return newLogs;
        });
    };

    const incrementTasbih = () => {
        const todayStr = new Date().toISOString().split('T')[0];
        setTasbihLogs(prev => {
            const userLogs = prev[currentUser.id] || [];
            let todayLog = userLogs.find(l => l.date === todayStr);
            if (todayLog) {
                todayLog.count++;
                return { ...prev, [currentUser.id]: [...userLogs] };
            } else {
                const newLog: TasbihLog = { id: Date.now().toString(), date: todayStr, count: 1 };
                return { ...prev, [currentUser.id]: [...userLogs, newLog] };
            }
        });
    };

    const getTasbihCountForDate = (userId: string, date: string): number => {
        const userLogs = tasbihLogs[userId] || [];
        return userLogs.find(l => l.date === date)?.count || 0;
    };

    const getTasbihCountForWeek = (userId: string): number => {
        const userLogs = tasbihLogs[userId] || [];
        let weeklyCount = 0;
        const today = new Date();
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            weeklyCount += userLogs.find(l => l.date === dateStr)?.count || 0;
        }
        return weeklyCount;
    };

    const getLifetimeTasbihCount = (userId: string): number => {
        const userLogs = tasbihLogs[userId] || [];
        return userLogs.reduce((total, log) => total + log.count, 0);
    };

    const resetLifetimeTasbih = () => {
        if (typeof window !== 'undefined' && window.confirm("Êtes-vous sûr de vouloir réinitialiser le total absolu de votre tasbih ? Cette action est irréversible.")) {
            setTasbihLogs(prev => ({ ...prev, [currentUser.id]: [] }));
        }
    };

    const incrementSharedDhikr = () => {
        setSharedDhikr(prev => ({ ...prev, count: prev.count + 1 }));
    };

    const changeSharedDhikrPhrase = (direction: 'next' | 'prev') => {
        setSharedDhikr(prev => {
            if (!prev) return prev;
            const totalPhrases = 10; // Assuming 10 tasbihs available
            let newIndex = (prev.phraseIndex || 0);
            if (direction === 'next') {
                newIndex = (newIndex + 1) % totalPhrases;
            } else {
                newIndex = (newIndex - 1 + totalPhrases) % totalPhrases;
            }
            return { ...prev, phraseIndex: newIndex, count: 0 };
        });

    };

    const resetSharedDhikr = () => {
        setSharedDhikr(prev => ({ ...prev, count: 0 }));
    };

    const togglePrayerReady = async (prayerName: PrayerName) => {
        if (!currentUser.partnerId) return;

        const currentState = prayerReadyStates[currentUser.id];
        const newState = currentState === prayerName ? null : prayerName;

        setPrayerReadyStates(prev => ({
            ...prev,
            [currentUser.id]: newState
        }));

        // Send real notification to Supabase
        if (newState) {
            try {
                const { error } = await supabase
                    .from('notifications')
                    .insert({
                        sender_id: currentUser.id,
                        receiver_id: currentUser.partnerId,
                        type: 'ready_to_pray',
                        payload: { prayerName: newState },
                        read: false
                    });

                if (error) throw error;
            } catch (error) {
                console.error('Error sending notification:', error);
            }
        }
    };


    const getStreak = (userId: string) => streaks[userId] || { currentDays: 0, bestDays: 0, lastUpdate: '' };

    const getHistory = (userId: string, days: number): PrayerLog[] => {
        const history: PrayerLog[] = [];
        for (let i = 0; i < days; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            history.push(getPrayerLogForDate(userId, dateStr));
        }
        return history.reverse();
    };

    const getSurahProgress = (userId: string, surahId: number) => {
        return (surahProgress[userId] || []).find(p => p.surahId === surahId);
    };


    // Save Surah progress to Supabase
    const updateSurahStatus = async (surahId: number, status: SurahStatus) => {
        // Optimistic update
        setSurahProgress(prev => {
            const userProgress = prev[currentUser.id] || [];
            const existingIndex = userProgress.findIndex(p => p.surahId === surahId);

            let newProgress = [...userProgress];
            if (existingIndex >= 0) {
                newProgress[existingIndex] = { ...newProgress[existingIndex], status, lastRead: new Date().toISOString() };
            } else {
                newProgress.push({ surahId, status, versesRead: [], lastRead: new Date().toISOString() });
            }

            return { ...prev, [currentUser.id]: newProgress };
        });

        try {
            const { error } = await supabase
                .from('surah_progress')
                .upsert({
                    user_id: currentUser.id,
                    surah_id: surahId,
                    status: status,
                    last_read_at: new Date().toISOString()
                }, {
                    onConflict: 'user_id,surah_id'
                });

            if (error) throw error;
        } catch (error) {
            console.error('Error saving surah progress:', error);
        }
    };

    const loadSurahProgress = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('surah_progress')
                .select('*')
                .eq('user_id', userId);

            if (error) throw error;

            if (data) {
                const progress: SurahProgress[] = data.map((row: any) => ({
                    surahId: row.surah_id,
                    status: row.status as SurahStatus,
                    versesRead: row.verses_read || [],
                    lastRead: row.last_read_at,
                    completedAyahs: row.completed_ayahs || []
                }));

                setSurahProgress(prev => ({
                    ...prev,
                    [userId]: progress
                }));
            }
        } catch (error) {
            console.error('Error loading surah progress:', error);
        }
    };

    const quranCompletion = (userId: string): number => {
        const userProgress = surahProgress[userId] || [];
        const doneCount = userProgress.filter(p => p.status === 'completed').length;
        return (doneCount / SURAHS.length) * 100;
    };

    const isDuaFavorite = (duaId: number) => duaUserData[currentUser.id]?.[duaId]?.isFavorite || false;

    const toggleFavoriteDua = (duaId: number) => {
        setDuaUserData(prev => {
            const userData = prev[currentUser.id] || {};
            const duaData = userData[duaId] || { isFavorite: false, note: '' };
            duaData.isFavorite = !duaData.isFavorite;
            return { ...prev, [currentUser.id]: { ...userData, [duaId]: duaData } };
        });
    };

    const getDuaNote = (duaId: number) => duaUserData[currentUser.id]?.[duaId]?.note || '';

    const updateDuaNote = (duaId: number, note: string) => {
        setDuaUserData(prev => {
            const userData = prev[currentUser.id] || {};
            const duaData = userData[duaId] || { isFavorite: false, note: '' };
            duaData.note = note;
            return { ...prev, [currentUser.id]: { ...userData, [duaId]: duaData } };
        });
    };

    const isLessonCompleted = (lessonId: string) => (completedLessons[currentUser.id] || []).includes(lessonId);

    const toggleLessonCompleted = (lessonId: string) => {
        setCompletedLessons(prev => {
            const userLessons = prev[currentUser.id] || [];
            const newLessons = userLessons.includes(lessonId)
                ? userLessons.filter(id => id !== lessonId)
                : [...userLessons, lessonId];
            return { ...prev, [currentUser.id]: newLessons };
        });
    };

    const completeAllLessonsInLevel = (lessonIds: string[]) => {
        setCompletedLessons(prev => {
            const userLessons = prev[currentUser.id] || [];
            const newLessons = [...new Set([...userLessons, ...lessonIds])];
            return { ...prev, [currentUser.id]: newLessons };
        });
    };

    const uncompleteAllLessonsInLevel = (lessonIds: string[]) => {
        setCompletedLessons(prev => {
            const userLessons = prev[currentUser.id] || [];
            const newLessons = userLessons.filter(id => !lessonIds.includes(id));
            return { ...prev, [currentUser.id]: newLessons };
        });
    };

    const getSupererogatorySettings = (userId: string = currentUser.id) => {
        return supererogatorySettings[userId] || { 'Salat Duha': false, 'Qiyam al-Layl': false, 'Rawatib': false };
    };

    const setSupererogatorySettings_ = (settings: SupererogatoryPrayerSettings) => {
        setSupererogatorySettings(prev => ({ ...prev, [currentUser.id]: settings }));
    };

    useEffect(() => {
        if (location && location.city && location.country) {
            setIsLoadingPrayerTimes(true);
            fetchPrayerTimes(location.city, location.country, prayerTimeSettings)
                .then(times => {
                    setPrayerTimes(times);
                    setIsLoadingPrayerTimes(false);
                });
        } else {
            setIsLoadingPrayerTimes(false);
        }
    }, [location, prayerTimeSettings]);



    const globalChallenges: GlobalChallenge[] = [
        { id: 'gc1', title: "Khatam Ramadan", description: "Lire le Coran en entier", target: 100, currentProgress: 45, endDate: '2024-04-09', goal: 100 },
        { id: 'gc2', title: "1000 Salawats", description: "Prières sur le Prophète", target: 1000, currentProgress: 340, endDate: '2024-03-15', goal: 1000 },
    ];

    // New helper methods
    const addJournalEntry = (entry: JournalEntry) => {
        setJournalEntries(prev => [entry, ...prev]);
    };

    const markHadithAsRead = (id: number) => {
        if (!readHadithIds.includes(id)) {
            setReadHadithIds(prev => [...prev, id]);
        }
    };

    const markPodcastAsListened = (id: string) => {
        if (!listenedPodcastIds.includes(id)) {
            setListenedPodcastIds(prev => [...prev, id]);
        }
    };


    // Load initial data
    useEffect(() => {
        loadPrayerLogs(currentUser.id);
        loadSurahProgress(currentUser.id);
        if (currentUser.partnerId) {
            loadPrayerLogs(currentUser.partnerId);
            loadSurahProgress(currentUser.partnerId);
        }
    }, [currentUser.id, currentUser.partnerId]);

    const value: DataContextType = {
        currentUser,
        updateCurrentUser,
        partner,
        group,
        groupMembers,
        allGroupMembers,
        prayerLogs,
        getPrayerLogForDate,
        togglePrayer,
        streaks,
        getStreak,
        getHistory,
        surahProgress,
        getSurahProgress,
        updateSurahStatus,
        quranCompletion,
        duaUserData,
        isDuaFavorite,
        toggleFavoriteDua,
        getDuaNote,
        updateDuaNote,
        completedLessons,
        isLessonCompleted,
        toggleLessonCompleted,
        completeAllLessonsInLevel,
        uncompleteAllLessonsInLevel,
        location,
        setLocation,
        prayerTimeSettings,
        setPrayerTimeSettings,
        prayerTimes,
        isLoadingPrayerTimes,
        messages,
        sendMessage,
        coachMessages,
        setCoachMessages,
        globalChallenges,
        getUser,
        supererogatorySettings,
        getSupererogatorySettings,
        setSupererogatorySettings: setSupererogatorySettings_,
        toggleSupererogatoryPrayer,
        syncMode,
        setSyncMode,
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
        notificationsEnabled,
        toggleNotifications,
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
        prayerReadyStates,
        togglePrayerReady,
        isPartnerOnline,
        updatePartnerNickname,
        journalEntries,
        addJournalEntry,
        readHadithIds,
        markHadithAsRead,
        listenedPodcastIds,
        markPodcastAsListened,
        appMode,
        setAppMode,
        defaultReciterId,
        setDefaultReciterId,
        isLoadingData,
        getUserSettings: (userId: string) => ({ notifications: true, theme: 'system', language: 'fr' }), // Mock implementation
        updateUserSettings: (userId: string, settings: any) => { }, // Mock implementation
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
