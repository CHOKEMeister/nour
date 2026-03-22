---
description: Prompt Gemini - Dua Components
---

# TÂCHE 3 : Composants Métier - Duas
Crée composants duas avec expérience audio riche.

## A. Dua Card
`components/duas/DuaCard.tsx`

Design :
┌─────────────────────────────────┐
│ 🤲 Dua du Matin                │
│ 🔊 [Audio 00:24]                │
│                                 │
│ اللَّهُمَّ بِكَ أَصْبَحْنَا...     │
│                                 │
│ "Ô Allah, c'est par Toi que    │
│ nous entrons dans le matin..."  │
│                                 │
│ [⭐] [✓ Récitée] [📤]          │
└─────────────────────────────────┘

Props :
- dua: { id, title, arabic, transliteration, translation, audioUrl }
- onFavorite, onRecited, onShare

Features :
- Texte arabe grande taille, belle fonte
- Expand/collapse traduction
- Audio preview (play icon)
- Actions rapides (favoris, marquer récitée, partager)

## B. Dua Audio Player
`components/duas/DuaAudioPlayer.tsx`

Player audio complet :

┌─────────────────────────────────┐
│ ▶️  ████████░░░░  00:18 / 00:24 │
│                                 │
│ 🔊 ━━━━━●━━━━━ 70%             │
│                                 │
│ [🔁 1×] [0.5× 1× 1.5×]         │
└─────────────────────────────────┘

Features :
- Play/Pause avec animation
- Seek bar interactif
- Volume control
- Speed control (0.5×, 0.75×, 1×, 1.25×, 1.5×)
- Repeat mode (1×, 3×, ∞)
- Waveform visualization (optionnel)
- Background audio support
- Lock screen controls (iOS/Android)

## C. Dua Category Card
`components/duas/DuaCategoryCard.tsx`

Card catégorie duas :
- Icon catégorie
- Nom catégorie
- Nombre duas dans catégorie
- Onpress → navigate vers liste

## D. Dua Search Bar
`components/duas/DuaSearchBar.tsx`

Search bar avec :
- Input texte avec icon search
- Voice search button (optionnel)
- Recent searches
- Filters (catégorie, récitées, favorites)
- Debounced search (300ms)

## E. Dua Practice Mode
`components/duas/DuaPracticeMode.tsx`

Mode apprentissage flashcard-style :
- Face : Question/Contexte
- Back : Dua complète
- Swipe gestures (→ suivant, ← précédent, ↑ connu, ↓ à revoir)
- Progress bar
- Spaced repetition algo

# SPÉCIFICATIONS AUDIO
- Expo AV pour audio playback
- Preload audio pour smooth experience
- Cache audio localement (AsyncStorage)
- Gestion erreurs réseau gracieuse
- Support casque/écouteurs
- Pause automatique appel téléphone

FOURNIS LES 5 COMPOSANTS DUAS COMPLETS.