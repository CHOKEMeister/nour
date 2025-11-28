---
description: Architecture setup and project structure
---

# Architecture Setup Workflow

## Project Structure

```
app/
├── (auth)/          # Authentication screens
│   ├── login.tsx
│   └── signup.tsx
├── (tabs)/          # Main app tabs
│   ├── dashboard.tsx
│   ├── surahs.tsx   # Quran
│   ├── duas.tsx
│   ├── prayers.tsx
│   └── progression.tsx
├── surah/           # Dynamic routes
│   └── [id].tsx     # Surah detail
└── _layout.tsx      # Root layout

components/
├── native/          # Native mobile components
│   ├── GreetingCard.tsx
│   ├── NextPrayerCard.tsx
│   ├── PrayerTracker.tsx
│   └── HadithOfTheDay.tsx
└── ui/              # Reusable UI components
    ├── Button.tsx
    ├── Input.tsx
    └── Text.tsx

lib/
├── supabase/        # Supabase client & services
│   └── client.ts
├── gemini/          # Gemini AI integration
│   ├── client.ts
│   └── prompts.ts
└── quran/           # Quran API services
    └── api.ts
```

## Design Principles

1. **File-based routing** avec Expo Router
2. **Inline StyleSheet** pour tous les styles (pas de NativeWind)
3. **Context API** pour state management (DataContext)
4. **Supabase** pour backend (auth, db, realtime)
5. **TypeScript** strict pour type safety

## Color Palette

```typescript
primary: '#10B981'     // Emerald green
background: '#F8FAFC'  // Light gray
surface: '#FFFFFF'     // White
text: '#1E293B'        // Dark
muted: '#64748B'       // Gray
```

## Component Patterns

- Tous les composants utilisent StyleSheet.create()
- SafeAreaView pour les screens
- ScrollView pour contenu scrollable
- TouchableOpacity pour boutons
