/**
 * Services Supabase pour Nour
 * Gestion centralisée des interactions avec la base de données
 */

import { supabase } from './client';

// Types simplifiés pour éviter les conflits avec les types générés
export interface Profile {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
    is_convert: boolean;
    spiritual_level: 'beginner' | 'intermediate' | 'advanced';
    preferred_language: string;
    timezone: string;
    location_city: string | null;
    location_country: string | null;
    onboarding_completed: boolean;
    partner_id: string | null;
    partner_nickname: string | null;
    app_mode: 'solo' | 'duo' | 'family';
    created_at: string;
    updated_at: string;
}

export interface PrayerLog {
    id: string;
    user_id: string;
    date: string;
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
    supererogatory_prayers: any;
    notes: string | null;
}

export interface QuranProgress {
    id: string;
    user_id: string;
    surah_id: number;
    verses_read: number[];
    last_verse: number;
    status: 'not-started' | 'reading' | 'completed' | 'memorized';
    memorization_progress: number;
    last_read_at: string | null;
}

export interface UserGamification {
    user_id: string;
    level: number;
    total_xp: number;
    current_streak: number;
    best_streak: number;
    last_streak_date: string | null;
    badges: any;
    quests_completed: number;
    skill_points: number;
}

// ============================================
// PROFILE SERVICE
// ============================================
export const profileService = {
    async getProfile(userId: string): Promise<Profile | null> {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (error) {
            console.error('Error fetching profile:', error);
            return null;
        }
        return data as Profile;
    },

    async updateProfile(userId: string, updates: Partial<Profile>): Promise<boolean> {
        const { error } = await supabase
            .from('profiles')
            .update(updates as any)
            .eq('id', userId);

        if (error) {
            console.error('Error updating profile:', error);
            return false;
        }
        return true;
    },

    async completeOnboarding(userId: string, data: {
        spiritualLevel: 'beginner' | 'intermediate' | 'advanced';
        isConvert: boolean;
        appMode: 'solo' | 'duo' | 'family';
    }): Promise<boolean> {
        return this.updateProfile(userId, {
            spiritual_level: data.spiritualLevel,
            is_convert: data.isConvert,
            app_mode: data.appMode,
            onboarding_completed: true,
        });
    },
};

// ============================================
// PRAYER SERVICE
// ============================================
export const prayerService = {
    async getTodayLog(userId: string): Promise<PrayerLog | null> {
        const today = new Date().toISOString().split('T')[0];
        const { data, error } = await supabase
            .from('prayer_logs')
            .select('*')
            .eq('user_id', userId)
            .eq('date', today)
            .single();

        if (error && error.code !== 'PGRST116') {
            console.error('Error fetching prayer log:', error);
        }
        return data as PrayerLog | null;
    },

    async getLogsForRange(userId: string, startDate: string, endDate: string): Promise<PrayerLog[]> {
        const { data, error } = await supabase
            .from('prayer_logs')
            .select('*')
            .eq('user_id', userId)
            .gte('date', startDate)
            .lte('date', endDate)
            .order('date', { ascending: false });

        if (error) {
            console.error('Error fetching prayer logs:', error);
            return [];
        }
        return (data as PrayerLog[]) || [];
    },

    async togglePrayer(userId: string, prayer: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha', completed: boolean): Promise<boolean> {
        const today = new Date().toISOString().split('T')[0];

        const { error } = await supabase
            .from('prayer_logs')
            .upsert({
                user_id: userId,
                date: today,
                [prayer]: completed,
            } as any, { onConflict: 'user_id,date' });

        if (error) {
            console.error('Error toggling prayer:', error);
            return false;
        }
        return true;
    },

    async getStreak(userId: string): Promise<number> {
        const { data, error } = await supabase
            .from('prayer_logs')
            .select('date, fajr, dhuhr, asr, maghrib, isha')
            .eq('user_id', userId)
            .order('date', { ascending: false })
            .limit(100);

        if (error || !data) return 0;

        let streak = 0;
        const today = new Date();
        const logs = data as PrayerLog[];

        for (let i = 0; i < logs.length; i++) {
            const log = logs[i];
            const logDate = new Date(log.date);
            const expectedDate = new Date(today);
            expectedDate.setDate(expectedDate.getDate() - i);

            if (logDate.toISOString().split('T')[0] !== expectedDate.toISOString().split('T')[0]) {
                break;
            }

            if (log.fajr && log.dhuhr && log.asr && log.maghrib && log.isha) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }

        return streak;
    },
};

// ============================================
// QURAN SERVICE
// ============================================
export const quranService = {
    async getProgress(userId: string, surahId?: number): Promise<QuranProgress[]> {
        let query = supabase
            .from('quran_progress')
            .select('*')
            .eq('user_id', userId);

        if (surahId) {
            query = query.eq('surah_id', surahId);
        }

        const { data, error } = await query.order('surah_id');

        if (error) {
            console.error('Error fetching quran progress:', error);
            return [];
        }
        return (data as QuranProgress[]) || [];
    },

    async updateProgress(userId: string, surahId: number, updates: Partial<QuranProgress>): Promise<boolean> {
        const { error } = await supabase
            .from('quran_progress')
            .upsert({
                user_id: userId,
                surah_id: surahId,
                ...updates,
                last_read_at: new Date().toISOString(),
            } as any, { onConflict: 'user_id,surah_id' });

        if (error) {
            console.error('Error updating quran progress:', error);
            return false;
        }
        return true;
    },

    async markVerseRead(userId: string, surahId: number, verseNumber: number): Promise<boolean> {
        const { data: current } = await supabase
            .from('quran_progress')
            .select('verses_read')
            .eq('user_id', userId)
            .eq('surah_id', surahId)
            .single();

        const versesRead = (current as any)?.verses_read || [];
        if (!versesRead.includes(verseNumber)) {
            versesRead.push(verseNumber);
        }

        return this.updateProgress(userId, surahId, {
            verses_read: versesRead,
            last_verse: Math.max(...versesRead, 0),
            status: 'reading',
        });
    },

    async getOverallStats(userId: string): Promise<{
        totalSurahsStarted: number;
        totalSurahsCompleted: number;
        totalVersesRead: number;
        memorizationProgress: number;
    }> {
        const progress = await this.getProgress(userId);

        return {
            totalSurahsStarted: progress.filter(p => p.status !== 'not-started').length,
            totalSurahsCompleted: progress.filter(p => p.status === 'completed' || p.status === 'memorized').length,
            totalVersesRead: progress.reduce((acc, p) => acc + (p.verses_read?.length || 0), 0),
            memorizationProgress: progress.filter(p => p.status === 'memorized').length,
        };
    },
};

// ============================================
// TASBIH SERVICE
// ============================================
export const tasbihService = {
    async saveSession(userId: string, count: number, dhikrType: string = 'subhanallah'): Promise<boolean> {
        const { error } = await supabase
            .from('tasbih_sessions')
            .insert({
                user_id: userId,
                count,
                dhikr_type: dhikrType,
                session_date: new Date().toISOString().split('T')[0],
            } as any);

        if (error) {
            console.error('Error saving tasbih session:', error);
            return false;
        }
        return true;
    },

    async getTodayCount(userId: string): Promise<number> {
        const today = new Date().toISOString().split('T')[0];
        const { data, error } = await supabase
            .from('tasbih_sessions')
            .select('count')
            .eq('user_id', userId)
            .eq('session_date', today);

        if (error) return 0;
        return (data as any[])?.reduce((acc, s) => acc + s.count, 0) || 0;
    },

    async getLifetimeCount(userId: string): Promise<number> {
        const { data, error } = await supabase
            .from('tasbih_sessions')
            .select('count')
            .eq('user_id', userId);

        if (error) return 0;
        return (data as any[])?.reduce((acc, s) => acc + s.count, 0) || 0;
    },
};

// ============================================
// DUAS SERVICE
// ============================================
export const duasService = {
    async getFavorites(userId: string): Promise<any[]> {
        const { data, error } = await supabase
            .from('favorite_duas')
            .select('*')
            .eq('user_id', userId);

        if (error) return [];
        return data || [];
    },

    async toggleFavorite(userId: string, duaId: number): Promise<boolean> {
        const { data: existing } = await supabase
            .from('favorite_duas')
            .select('id')
            .eq('user_id', userId)
            .eq('dua_id', duaId)
            .single();

        if (existing) {
            const { error } = await supabase
                .from('favorite_duas')
                .delete()
                .eq('id', (existing as any).id);
            return !error;
        } else {
            const { error } = await supabase
                .from('favorite_duas')
                .insert({ user_id: userId, dua_id: duaId } as any);
            return !error;
        }
    },

    async incrementRecitation(userId: string, duaId: number): Promise<boolean> {
        const { data: existing } = await supabase
            .from('favorite_duas')
            .select('recitation_count')
            .eq('user_id', userId)
            .eq('dua_id', duaId)
            .single();

        if (existing) {
            const { error } = await supabase
                .from('favorite_duas')
                .update({ recitation_count: ((existing as any).recitation_count || 0) + 1 } as any)
                .eq('user_id', userId)
                .eq('dua_id', duaId);
            return !error;
        }
        return false;
    },
};

// ============================================
// GAMIFICATION SERVICE
// ============================================
export const gamificationService = {
    async getStats(userId: string): Promise<UserGamification | null> {
        const { data, error } = await supabase
            .from('user_gamification')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) return null;
        return data as UserGamification;
    },

    async addXP(userId: string, amount: number): Promise<UserGamification | null> {
        const stats = await this.getStats(userId);
        if (!stats) return null;

        const newXP = stats.total_xp + amount;
        const newLevel = Math.floor(newXP / 1000) + 1;

        const { data, error } = await supabase
            .from('user_gamification')
            .update({
                total_xp: newXP,
                level: newLevel,
            } as any)
            .eq('user_id', userId)
            .select()
            .single();

        if (error) {
            console.error('Error adding XP:', error);
            return null;
        }

        return data as UserGamification;
    },

    async updateStreak(userId: string): Promise<void> {
        const stats = await this.getStats(userId);
        if (!stats) return;

        const today = new Date().toISOString().split('T')[0];
        const lastDate = stats.last_streak_date;

        let newStreak = stats.current_streak;

        if (lastDate) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (lastDate === yesterdayStr) {
                newStreak += 1;
            } else if (lastDate !== today) {
                newStreak = 1;
            }
        } else {
            newStreak = 1;
        }

        await supabase
            .from('user_gamification')
            .update({
                current_streak: newStreak,
                best_streak: Math.max(newStreak, stats.best_streak),
                last_streak_date: today,
            } as any)
            .eq('user_id', userId);
    },

    async awardBadge(userId: string, badgeId: string): Promise<boolean> {
        const stats = await this.getStats(userId);
        if (!stats) return false;

        const badges = (stats.badges as string[]) || [];
        if (badges.includes(badgeId)) return false;

        badges.push(badgeId);

        const { error } = await supabase
            .from('user_gamification')
            .update({ badges } as any)
            .eq('user_id', userId);

        return !error;
    },
};

// ============================================
// AI CONVERSATIONS SERVICE
// ============================================
export const aiService = {
    async getConversations(userId: string): Promise<any[]> {
        const { data, error } = await supabase
            .from('ai_conversations')
            .select('*')
            .eq('user_id', userId)
            .order('updated_at', { ascending: false });

        if (error) return [];
        return data || [];
    },

    async saveConversation(userId: string, messages: any[], topic?: string): Promise<string | null> {
        const { data, error } = await supabase
            .from('ai_conversations')
            .insert({
                user_id: userId,
                messages,
                topic,
            } as any)
            .select('id')
            .single();

        if (error) {
            console.error('Error saving conversation:', error);
            return null;
        }
        return (data as any).id;
    },

    async updateConversation(conversationId: string, messages: any[]): Promise<boolean> {
        const { error } = await supabase
            .from('ai_conversations')
            .update({ messages } as any)
            .eq('id', conversationId);

        return !error;
    },
};

// ============================================
// SETTINGS SERVICE
// ============================================
export const settingsService = {
    async getUserSettings(userId: string): Promise<any | null> {
        const { data, error } = await supabase
            .from('user_settings')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) return null;
        return data;
    },

    async updateUserSettings(userId: string, settings: any): Promise<boolean> {
        const { error } = await supabase
            .from('user_settings')
            .update(settings)
            .eq('user_id', userId);

        return !error;
    },

    async getNotificationSettings(userId: string): Promise<any | null> {
        const { data, error } = await supabase
            .from('notification_settings')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) return null;
        return data;
    },

    async updateNotificationSettings(userId: string, settings: any): Promise<boolean> {
        const { error } = await supabase
            .from('notification_settings')
            .update(settings)
            .eq('user_id', userId);

        return !error;
    },
};

// Export all services
export const dbServices = {
    profile: profileService,
    prayers: prayerService,
    quran: quranService,
    tasbih: tasbihService,
    duas: duasService,
    gamification: gamificationService,
    ai: aiService,
    settings: settingsService,
};
