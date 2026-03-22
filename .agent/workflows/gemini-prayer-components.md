---
description: Prompt Gemini - Prayer Components
---

# TÂCHE 2 : Composants Métier - Prières
Crée composants spécifiques aux prières avec design soigné.

## A. Prayer Card
`components/prayers/PrayerCard.tsx`

Design :
┌─────────────────────────────────┐
│ FAJR                      05:32 │
│ dans 2h 15min                   │
│                                 │
│ ▰▰▰▰▰▰▰▰▰▰░░░░░░  Bientôt      │
│                                 │
│ [✓ Marquer fait]                │
└─────────────────────────────────┘

Props :
- prayer: { name, time, completed, timeUntil }
- onMarkDone: () => void
- variant: 'upcoming' | 'current' | 'past' | 'completed'

Features :
- Countdown animé
- Progress bar
- Status badge (à venir, en cours, passé, fait)
- Confetti animation si marque fait
- Haptic feedback au tap

## B. Prayer Timer
`components/prayers/PrayerTimer.tsx`

Affiche countdown temps réel vers prochaine prière :
- Format : "2h 15m 32s"
- Update chaque seconde
- Animation smooth
- Changement couleur selon urgence (< 10min = rouge)

## C. Prayer List
`components/prayers/PrayerList.tsx`

FlatList des 5 prières avec :
- Pull to refresh
- Scroll indicator
- Empty state si pas de données
- Loading skeleton

## D. Prayer Progress Circle
`components/prayers/PrayerProgressCircle.tsx`

Cercle de progression des prières du jour :
- SVG circle animé
- Centre : "3/5" ou emoji selon status
- Couleur selon progression
- Tap pour voir détails

## E. Streak Display
`components/prayers/StreakDisplay.tsx`

Affiche streak jours consécutifs :
- Emoji 🔥 + nombre jours
- Animation pulse si nouveau record
- Progression vers prochain milestone (7j, 30j, 100j)

# DESIGN REQUIREMENTS
- Animations Reanimated fluides
- Micro-interactions (scale au press, fade transitions)
- Haptic feedback approprié
- Skeleton loading states
- Error states avec retry button
- Empty states avec illustration

FOURNIS LES 5 COMPOSANTS PRAYERS COMPLETS.