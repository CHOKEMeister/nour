-- ============================================
-- 🌙 NOUR - SCHÉMA DE BASE DE DONNÉES COMPLET
-- ============================================
-- À exécuter dans Supabase SQL Editor
-- https://hntexkiovdbjgavugvge.supabase.co
-- ============================================
-- ⚠️ EXÉCUTEZ D'ABORD: supabase_reset.sql
-- ============================================

-- ===========================================
-- 1. TABLE PROFILES (Utilisateurs étendus)
-- ===========================================
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    avatar_url TEXT,
    is_convert BOOLEAN DEFAULT false,
    spiritual_level TEXT DEFAULT 'beginner' CHECK (spiritual_level IN ('beginner', 'intermediate', 'advanced')),
    preferred_language TEXT DEFAULT 'fr',
    timezone TEXT DEFAULT 'Europe/Paris',
    location_city TEXT,
    location_country TEXT,
    onboarding_completed BOOLEAN DEFAULT false,
    partner_id UUID,
    partner_nickname TEXT,
    app_mode TEXT DEFAULT 'solo' CHECK (app_mode IN ('solo', 'duo', 'family')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour recherche rapide
CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_profiles_partner ON public.profiles(partner_id);

-- ===========================================
-- 2. TABLE PRAYER_LOGS (Suivi des prières)
-- ===========================================
CREATE TABLE public.prayer_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL,
    fajr BOOLEAN DEFAULT false,
    dhuhr BOOLEAN DEFAULT false,
    asr BOOLEAN DEFAULT false,
    maghrib BOOLEAN DEFAULT false,
    isha BOOLEAN DEFAULT false,
    fajr_time TIMESTAMPTZ,
    dhuhr_time TIMESTAMPTZ,
    asr_time TIMESTAMPTZ,
    maghrib_time TIMESTAMPTZ,
    isha_time TIMESTAMPTZ,
    supererogatory_prayers JSONB DEFAULT '[]',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, date)
);

CREATE INDEX idx_prayer_logs_user_date ON public.prayer_logs(user_id, date DESC);

-- ===========================================
-- 3. TABLE QURAN_PROGRESS (Progression Coran)
-- ===========================================
CREATE TABLE public.quran_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    surah_id INT NOT NULL CHECK (surah_id >= 1 AND surah_id <= 114),
    verses_read INT[] DEFAULT '{}',
    last_verse INT DEFAULT 0,
    status TEXT DEFAULT 'not-started' CHECK (status IN ('not-started', 'reading', 'completed', 'memorized')),
    memorization_progress INT DEFAULT 0 CHECK (memorization_progress >= 0 AND memorization_progress <= 100),
    last_read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, surah_id)
);

CREATE INDEX idx_quran_progress_user ON public.quran_progress(user_id);

-- ===========================================
-- 4. TABLE TASBIH_SESSIONS (Compteur Tasbih)
-- ===========================================
CREATE TABLE public.tasbih_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    count INT NOT NULL DEFAULT 0,
    dhikr_type TEXT DEFAULT 'subhanallah' CHECK (dhikr_type IN ('subhanallah', 'alhamdulillah', 'allahuakbar', 'la_ilaha_illallah', 'custom')),
    custom_text TEXT,
    session_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_tasbih_user_date ON public.tasbih_sessions(user_id, session_date DESC);

-- ===========================================
-- 5. TABLE FAVORITE_DUAS (Duas favorites)
-- ===========================================
CREATE TABLE public.favorite_duas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    dua_id INT NOT NULL,
    notes TEXT,
    recitation_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, dua_id)
);

CREATE INDEX idx_favorite_duas_user ON public.favorite_duas(user_id);

-- ===========================================
-- 6. TABLE SPIRITUAL_JOURNAL (Journal spirituel)
-- ===========================================
CREATE TABLE public.spiritual_journal (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    entry_date DATE DEFAULT CURRENT_DATE,
    mood TEXT CHECK (mood IN ('grateful', 'peaceful', 'hopeful', 'struggling', 'sad', 'anxious', 'motivated')),
    gratitude_notes TEXT,
    goals TEXT,
    reflections TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_journal_user_date ON public.spiritual_journal(user_id, entry_date DESC);

-- ===========================================
-- 7. TABLE USER_GAMIFICATION (XP, Badges, Streaks)
-- ===========================================
CREATE TABLE public.user_gamification (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    level INT DEFAULT 1,
    total_xp INT DEFAULT 0,
    current_streak INT DEFAULT 0,
    best_streak INT DEFAULT 0,
    last_streak_date DATE,
    badges JSONB DEFAULT '[]',
    quests_completed INT DEFAULT 0,
    skill_points INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- 8. TABLE AI_CONVERSATIONS (Historique Coach IA)
-- ===========================================
CREATE TABLE public.ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    messages JSONB NOT NULL DEFAULT '[]',
    topic TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_conversations_user ON public.ai_conversations(user_id, created_at DESC);

-- ===========================================
-- 9. TABLE PARTNERSHIPS (Mode Duo)
-- ===========================================
CREATE TABLE public.partnerships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    user2_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'declined', 'ended')),
    user1_nickname TEXT,
    user2_nickname TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user1_id, user2_id)
);

-- ===========================================
-- 10. TABLE FAMILY_GROUPS (Mode Famille)
-- ===========================================
CREATE TABLE public.family_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    invite_code TEXT UNIQUE DEFAULT substr(md5(random()::text), 1, 8),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.family_members (
    group_id UUID REFERENCES public.family_groups(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    role TEXT DEFAULT 'member' CHECK (role IN ('admin', 'member', 'child')),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (group_id, user_id)
);

-- ===========================================
-- 11. TABLE CHAT_MESSAGES (Messages entre partenaires)
-- ===========================================
CREATE TABLE public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    receiver_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'verse', 'dua', 'audio', 'system')),
    metadata JSONB,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_chat_messages_users ON public.chat_messages(sender_id, receiver_id, created_at DESC);

-- ===========================================
-- 12. TABLE NOTIFICATION_SETTINGS 
-- ===========================================
CREATE TABLE public.notification_settings (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    prayer_notifications BOOLEAN DEFAULT true,
    prayer_reminder_minutes INT DEFAULT 15,
    adhkar_morning BOOLEAN DEFAULT true,
    adhkar_evening BOOLEAN DEFAULT true,
    quran_reminder BOOLEAN DEFAULT true,
    quran_reminder_time TIME DEFAULT '20:00',
    streak_reminder BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- 13. TABLE USER_SETTINGS
-- ===========================================
CREATE TABLE public.user_settings (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    theme TEXT DEFAULT 'dark' CHECK (theme IN ('light', 'dark', 'system')),
    accent_theme TEXT DEFAULT 'default' CHECK (accent_theme IN ('default', 'ramadan', 'calm', 'energy', 'spirituality')),
    language TEXT DEFAULT 'fr',
    default_reciter_id INT DEFAULT 1,
    calculation_method INT DEFAULT 2,
    asr_calculation TEXT DEFAULT 'Standard' CHECK (asr_calculation IN ('Standard', 'Hanafi')),
    child_mode BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Ajouter la FK partner_id après création
-- ===========================================
ALTER TABLE public.profiles 
ADD CONSTRAINT fk_profiles_partner 
FOREIGN KEY (partner_id) REFERENCES public.profiles(id) ON DELETE SET NULL;

-- ===========================================
-- FONCTIONS UTILITAIRES
-- ===========================================

-- Fonction pour créer automatiquement un profil après inscription
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'avatar_url'
    );
    
    -- Créer les paramètres par défaut
    INSERT INTO public.user_settings (user_id) VALUES (NEW.id);
    INSERT INTO public.notification_settings (user_id) VALUES (NEW.id);
    INSERT INTO public.user_gamification (user_id) VALUES (NEW.id);
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger pour exécuter la fonction après inscription
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers pour updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_prayer_logs_updated_at BEFORE UPDATE ON public.prayer_logs
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_quran_progress_updated_at BEFORE UPDATE ON public.quran_progress
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_gamification_updated_at BEFORE UPDATE ON public.user_gamification
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ===========================================
-- ROW LEVEL SECURITY (RLS)
-- ===========================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prayer_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quran_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasbih_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorite_duas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spiritual_journal ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_gamification ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partnerships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

-- ===========================================
-- POLITIQUES RLS
-- ===========================================

-- PROFILES
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_select_partner" ON public.profiles FOR SELECT 
    USING (id IN (SELECT p.partner_id FROM public.profiles p WHERE p.id = auth.uid() AND p.partner_id IS NOT NULL));

-- PRAYER_LOGS
CREATE POLICY "prayer_logs_all" ON public.prayer_logs FOR ALL USING (auth.uid() = user_id);

-- QURAN_PROGRESS
CREATE POLICY "quran_progress_all" ON public.quran_progress FOR ALL USING (auth.uid() = user_id);

-- TASBIH_SESSIONS
CREATE POLICY "tasbih_sessions_all" ON public.tasbih_sessions FOR ALL USING (auth.uid() = user_id);

-- FAVORITE_DUAS
CREATE POLICY "favorite_duas_all" ON public.favorite_duas FOR ALL USING (auth.uid() = user_id);

-- SPIRITUAL_JOURNAL
CREATE POLICY "spiritual_journal_all" ON public.spiritual_journal FOR ALL USING (auth.uid() = user_id);

-- USER_GAMIFICATION
CREATE POLICY "user_gamification_all" ON public.user_gamification FOR ALL USING (auth.uid() = user_id);

-- AI_CONVERSATIONS
CREATE POLICY "ai_conversations_all" ON public.ai_conversations FOR ALL USING (auth.uid() = user_id);

-- PARTNERSHIPS
CREATE POLICY "partnerships_select" ON public.partnerships FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
CREATE POLICY "partnerships_insert" ON public.partnerships FOR INSERT WITH CHECK (auth.uid() = user1_id);
CREATE POLICY "partnerships_update" ON public.partnerships FOR UPDATE USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- CHAT_MESSAGES
CREATE POLICY "chat_messages_select" ON public.chat_messages FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);
CREATE POLICY "chat_messages_insert" ON public.chat_messages FOR INSERT WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "chat_messages_update" ON public.chat_messages FOR UPDATE USING (auth.uid() = receiver_id);
CREATE POLICY "chat_messages_delete" ON public.chat_messages FOR DELETE USING (auth.uid() = sender_id);

-- USER_SETTINGS
CREATE POLICY "user_settings_all" ON public.user_settings FOR ALL USING (auth.uid() = user_id);

-- NOTIFICATION_SETTINGS
CREATE POLICY "notification_settings_all" ON public.notification_settings FOR ALL USING (auth.uid() = user_id);

-- FAMILY_GROUPS
CREATE POLICY "family_groups_select" ON public.family_groups FOR SELECT 
    USING (id IN (SELECT group_id FROM public.family_members WHERE user_id = auth.uid()) OR created_by = auth.uid());
CREATE POLICY "family_groups_insert" ON public.family_groups FOR INSERT WITH CHECK (auth.uid() = created_by);

-- FAMILY_MEMBERS
CREATE POLICY "family_members_select" ON public.family_members FOR SELECT 
    USING (group_id IN (SELECT fm.group_id FROM public.family_members fm WHERE fm.user_id = auth.uid()));
CREATE POLICY "family_members_all" ON public.family_members FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.family_members fm WHERE fm.group_id = family_members.group_id AND fm.user_id = auth.uid() AND fm.role = 'admin'));

-- ===========================================
-- ✅ SCHÉMA CRÉÉ AVEC SUCCÈS!
-- ===========================================
