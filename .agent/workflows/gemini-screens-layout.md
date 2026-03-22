---
description: Prompt Gemini - Screens Layout
---

# TÂCHE 4 : Écrans Principaux (UI uniquement)
Crée UI des écrans principaux avec données mockées.

## A. Dashboard Screen
`app/(tabs)/dashboard.tsx`

Layout :
- Header : "As-salamu alaykum [Nom]" + Date hijri
- Next prayer countdown (large, prominent)
- Prayer cards (5 cartes horizontal scroll)
- Stats overview (3 KPI cards : taux semaine, streak, level)
- Quick actions (4 boutons : Dua, Surah, Arabic, Coach)
- Partner/Family status (si applicable)

Animations :
- Fade in au mount
- Stagger animation cards (delay 50ms entre chaque)
- Pull to refresh

## B. Prayers Screen
`app/(tabs)/prayers.tsx`

Layout :
- Header avec date + calendar icon
- Progress circle (3/5 aujourd'hui)
- Liste 5 prières (PrayerCard components)
- Floating action button "+" (planifier rappels)
- Heatmap calendar (30 derniers jours)

Features :
- Swipe card pour actions rapides
- Long press pour détails
- Pull to refresh

## C. Duas Screen
`app/(tabs)/duas.tsx`

Layout :
- Search bar sticky top
- Category pills (horizontal scroll)
- FlatList duas (virtualized)
- Filter button (favoris, récitées, toutes)
- Floating play button (lecture audio continue)

Features :
- Infinite scroll
- Search avec debounce
- Category filter smooth transition

## D. Surahs Screen
`app/(tabs)/surahs.tsx`

Layout :
- Progress bar global (15/114 lues)
- Search bar
- Filter : Mecque/Médine, Status
- Liste sourates (SurahCard)
- Stats : temps lecture total, favoris

Features :
- Alphabet index (A-Z sidebar)
- Section headers (Juz)

## E. Profile Screen
`app/(tabs)/profile.tsx`

Layout :
- Header avec avatar + nom
- Stats cards (prières total, duas récitées, sourates lues)
- Menu items :
  - Paramètres
  - Cours arabe
  - Chat famille
  - Coach IA
  - Statistiques
  - À propos
  - Déconnexion

# DESIGN GUIDELINES
- Safe area respect (notch, tab bar)
- Skeleton loaders pendant fetch
- Empty states avec illustrations
- Error states avec retry
- Pull to refresh sur toutes listes
- Haptic feedback actions
- Smooth transitions entre écrans
- Bottom sheet pour filtres/options

FOURNIS LES 5 ÉCRANS AVEC COMPOSANTS IMBRIQUÉS.