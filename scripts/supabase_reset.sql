-- ============================================
-- 🌙 NOUR - RESET COMPLET DE LA BASE
-- ============================================
-- Ce script nettoie TOUT avant de recréer
-- ============================================

-- Supprimer les triggers (ignore si n'existe pas)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Supprimer les fonctions
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.update_updated_at() CASCADE;

-- Supprimer TOUTES les tables avec CASCADE (ignore les FK et politiques)
DROP TABLE IF EXISTS public.family_members CASCADE;
DROP TABLE IF EXISTS public.family_groups CASCADE;
DROP TABLE IF EXISTS public.chat_messages CASCADE;
DROP TABLE IF EXISTS public.partnerships CASCADE;
DROP TABLE IF EXISTS public.ai_conversations CASCADE;
DROP TABLE IF EXISTS public.notification_settings CASCADE;
DROP TABLE IF EXISTS public.user_settings CASCADE;
DROP TABLE IF EXISTS public.user_gamification CASCADE;
DROP TABLE IF EXISTS public.spiritual_journal CASCADE;
DROP TABLE IF EXISTS public.favorite_duas CASCADE;
DROP TABLE IF EXISTS public.tasbih_sessions CASCADE;
DROP TABLE IF EXISTS public.quran_progress CASCADE;
DROP TABLE IF EXISTS public.prayer_logs CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- ✅ Nettoyage terminé!
-- Maintenant exécutez supabase_schema.sql
