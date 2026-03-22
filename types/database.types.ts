/**
 * Types de base de données Supabase pour Nour
 * Générés à partir du schéma SQL
 */

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type SpiritualLevel = 'beginner' | 'intermediate' | 'advanced';
export type AppMode = 'solo' | 'duo' | 'family';
export type SurahStatus = 'not-started' | 'reading' | 'completed' | 'memorized';
export type DhikrType = 'subhanallah' | 'alhamdulillah' | 'allahuakbar' | 'la_ilaha_illallah' | 'custom';
export type MoodType = 'grateful' | 'peaceful' | 'hopeful' | 'struggling' | 'sad' | 'anxious' | 'motivated';
export type PartnershipStatus = 'pending' | 'active' | 'declined' | 'ended';
export type FamilyRole = 'admin' | 'member' | 'child';
export type MessageType = 'text' | 'verse' | 'dua' | 'audio' | 'system';
export type ThemeType = 'light' | 'dark' | 'system';
export type AccentTheme = 'default' | 'ramadan' | 'calm' | 'energy' | 'spirituality';

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string | null
                    full_name: string | null
                    avatar_url: string | null
                    is_convert: boolean
                    spiritual_level: SpiritualLevel
                    preferred_language: string
                    timezone: string
                    location_city: string | null
                    location_country: string | null
                    onboarding_completed: boolean
                    partner_id: string | null
                    partner_nickname: string | null
                    app_mode: AppMode
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    is_convert?: boolean
                    spiritual_level?: SpiritualLevel
                    preferred_language?: string
                    timezone?: string
                    location_city?: string | null
                    location_country?: string | null
                    onboarding_completed?: boolean
                    partner_id?: string | null
                    partner_nickname?: string | null
                    app_mode?: AppMode
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    is_convert?: boolean
                    spiritual_level?: SpiritualLevel
                    preferred_language?: string
                    timezone?: string
                    location_city?: string | null
                    location_country?: string | null
                    onboarding_completed?: boolean
                    partner_id?: string | null
                    partner_nickname?: string | null
                    app_mode?: AppMode
                    created_at?: string
                    updated_at?: string
                }
            }
            prayer_logs: {
                Row: {
                    id: string
                    user_id: string
                    date: string
                    fajr: boolean
                    dhuhr: boolean
                    asr: boolean
                    maghrib: boolean
                    isha: boolean
                    fajr_time: string | null
                    dhuhr_time: string | null
                    asr_time: string | null
                    maghrib_time: string | null
                    isha_time: string | null
                    supererogatory_prayers: Json
                    notes: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    date: string
                    fajr?: boolean
                    dhuhr?: boolean
                    asr?: boolean
                    maghrib?: boolean
                    isha?: boolean
                    fajr_time?: string | null
                    dhuhr_time?: string | null
                    asr_time?: string | null
                    maghrib_time?: string | null
                    isha_time?: string | null
                    supererogatory_prayers?: Json
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    date?: string
                    fajr?: boolean
                    dhuhr?: boolean
                    asr?: boolean
                    maghrib?: boolean
                    isha?: boolean
                    fajr_time?: string | null
                    dhuhr_time?: string | null
                    asr_time?: string | null
                    maghrib_time?: string | null
                    isha_time?: string | null
                    supererogatory_prayers?: Json
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            quran_progress: {
                Row: {
                    id: string
                    user_id: string
                    surah_id: number
                    verses_read: number[]
                    last_verse: number
                    status: SurahStatus
                    memorization_progress: number
                    last_read_at: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    surah_id: number
                    verses_read?: number[]
                    last_verse?: number
                    status?: SurahStatus
                    memorization_progress?: number
                    last_read_at?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    surah_id?: number
                    verses_read?: number[]
                    last_verse?: number
                    status?: SurahStatus
                    memorization_progress?: number
                    last_read_at?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            tasbih_sessions: {
                Row: {
                    id: string
                    user_id: string
                    count: number
                    dhikr_type: DhikrType
                    custom_text: string | null
                    session_date: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    count: number
                    dhikr_type?: DhikrType
                    custom_text?: string | null
                    session_date?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    count?: number
                    dhikr_type?: DhikrType
                    custom_text?: string | null
                    session_date?: string
                    created_at?: string
                }
            }
            favorite_duas: {
                Row: {
                    id: string
                    user_id: string
                    dua_id: number
                    notes: string | null
                    recitation_count: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    dua_id: number
                    notes?: string | null
                    recitation_count?: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    dua_id?: number
                    notes?: string | null
                    recitation_count?: number
                    created_at?: string
                }
            }
            spiritual_journal: {
                Row: {
                    id: string
                    user_id: string
                    entry_date: string
                    mood: MoodType | null
                    gratitude_notes: string | null
                    goals: string | null
                    reflections: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    entry_date?: string
                    mood?: MoodType | null
                    gratitude_notes?: string | null
                    goals?: string | null
                    reflections?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    entry_date?: string
                    mood?: MoodType | null
                    gratitude_notes?: string | null
                    goals?: string | null
                    reflections?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            user_gamification: {
                Row: {
                    user_id: string
                    level: number
                    total_xp: number
                    current_streak: number
                    best_streak: number
                    last_streak_date: string | null
                    badges: Json
                    quests_completed: number
                    skill_points: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    user_id: string
                    level?: number
                    total_xp?: number
                    current_streak?: number
                    best_streak?: number
                    last_streak_date?: string | null
                    badges?: Json
                    quests_completed?: number
                    skill_points?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    user_id?: string
                    level?: number
                    total_xp?: number
                    current_streak?: number
                    best_streak?: number
                    last_streak_date?: string | null
                    badges?: Json
                    quests_completed?: number
                    skill_points?: number
                    created_at?: string
                    updated_at?: string
                }
            }
            ai_conversations: {
                Row: {
                    id: string
                    user_id: string
                    messages: Json
                    topic: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    messages?: Json
                    topic?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    messages?: Json
                    topic?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            partnerships: {
                Row: {
                    id: string
                    user1_id: string
                    user2_id: string
                    status: PartnershipStatus
                    user1_nickname: string | null
                    user2_nickname: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user1_id: string
                    user2_id: string
                    status?: PartnershipStatus
                    user1_nickname?: string | null
                    user2_nickname?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user1_id?: string
                    user2_id?: string
                    status?: PartnershipStatus
                    user1_nickname?: string | null
                    user2_nickname?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            family_groups: {
                Row: {
                    id: string
                    name: string
                    created_by: string | null
                    invite_code: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    created_by?: string | null
                    invite_code?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    created_by?: string | null
                    invite_code?: string
                    created_at?: string
                }
            }
            family_members: {
                Row: {
                    group_id: string
                    user_id: string
                    role: FamilyRole
                    joined_at: string
                }
                Insert: {
                    group_id: string
                    user_id: string
                    role?: FamilyRole
                    joined_at?: string
                }
                Update: {
                    group_id?: string
                    user_id?: string
                    role?: FamilyRole
                    joined_at?: string
                }
            }
            chat_messages: {
                Row: {
                    id: string
                    sender_id: string
                    receiver_id: string
                    content: string
                    message_type: MessageType
                    metadata: Json | null
                    is_read: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    sender_id: string
                    receiver_id: string
                    content: string
                    message_type?: MessageType
                    metadata?: Json | null
                    is_read?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    sender_id?: string
                    receiver_id?: string
                    content?: string
                    message_type?: MessageType
                    metadata?: Json | null
                    is_read?: boolean
                    created_at?: string
                }
            }
            notification_settings: {
                Row: {
                    user_id: string
                    prayer_notifications: boolean
                    prayer_reminder_minutes: number
                    adhkar_morning: boolean
                    adhkar_evening: boolean
                    quran_reminder: boolean
                    quran_reminder_time: string
                    streak_reminder: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    user_id: string
                    prayer_notifications?: boolean
                    prayer_reminder_minutes?: number
                    adhkar_morning?: boolean
                    adhkar_evening?: boolean
                    quran_reminder?: boolean
                    quran_reminder_time?: string
                    streak_reminder?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    user_id?: string
                    prayer_notifications?: boolean
                    prayer_reminder_minutes?: number
                    adhkar_morning?: boolean
                    adhkar_evening?: boolean
                    quran_reminder?: boolean
                    quran_reminder_time?: string
                    streak_reminder?: boolean
                    created_at?: string
                    updated_at?: string
                }
            }
            user_settings: {
                Row: {
                    user_id: string
                    theme: ThemeType
                    accent_theme: AccentTheme
                    language: string
                    default_reciter_id: number
                    calculation_method: number
                    asr_calculation: 'Standard' | 'Hanafi'
                    child_mode: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    user_id: string
                    theme?: ThemeType
                    accent_theme?: AccentTheme
                    language?: string
                    default_reciter_id?: number
                    calculation_method?: number
                    asr_calculation?: 'Standard' | 'Hanafi'
                    child_mode?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    user_id?: string
                    theme?: ThemeType
                    accent_theme?: AccentTheme
                    language?: string
                    default_reciter_id?: number
                    calculation_method?: number
                    asr_calculation?: 'Standard' | 'Hanafi'
                    child_mode?: boolean
                    created_at?: string
                    updated_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}

// Types utilitaires pour faciliter l'utilisation
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type PrayerLog = Database['public']['Tables']['prayer_logs']['Row'];
export type PrayerLogInsert = Database['public']['Tables']['prayer_logs']['Insert'];
export type PrayerLogUpdate = Database['public']['Tables']['prayer_logs']['Update'];

export type QuranProgress = Database['public']['Tables']['quran_progress']['Row'];
export type QuranProgressInsert = Database['public']['Tables']['quran_progress']['Insert'];
export type QuranProgressUpdate = Database['public']['Tables']['quran_progress']['Update'];

export type TasbihSession = Database['public']['Tables']['tasbih_sessions']['Row'];
export type TasbihSessionInsert = Database['public']['Tables']['tasbih_sessions']['Insert'];

export type FavoriteDua = Database['public']['Tables']['favorite_duas']['Row'];
export type FavoriteDuaInsert = Database['public']['Tables']['favorite_duas']['Insert'];

export type SpiritualJournal = Database['public']['Tables']['spiritual_journal']['Row'];
export type SpiritualJournalInsert = Database['public']['Tables']['spiritual_journal']['Insert'];

export type UserGamification = Database['public']['Tables']['user_gamification']['Row'];
export type UserGamificationUpdate = Database['public']['Tables']['user_gamification']['Update'];

export type AIConversation = Database['public']['Tables']['ai_conversations']['Row'];
export type AIConversationInsert = Database['public']['Tables']['ai_conversations']['Insert'];

export type Partnership = Database['public']['Tables']['partnerships']['Row'];
export type PartnershipInsert = Database['public']['Tables']['partnerships']['Insert'];

export type FamilyGroup = Database['public']['Tables']['family_groups']['Row'];
export type FamilyMember = Database['public']['Tables']['family_members']['Row'];

export type ChatMessage = Database['public']['Tables']['chat_messages']['Row'];
export type ChatMessageInsert = Database['public']['Tables']['chat_messages']['Insert'];

export type NotificationSettings = Database['public']['Tables']['notification_settings']['Row'];
export type UserSettings = Database['public']['Tables']['user_settings']['Row'];
