---
description: Services logic and API integrations
---

# Services Logic Workflow

## Service Architecture

```
lib/
├── supabase/
│   ├── client.ts       # Supabase client
│   ├── auth.ts         # Auth services
│   ├── database.ts     # DB queries
│   └── realtime.ts     # Realtime subscriptions
├── quran/
│   ├── api.ts          # Quran.com API
│   └── audio.ts        # Audio player logic
├── gemini/
│   ├── client.ts       # Gemini AI client
│   └── prompts.ts      # System prompts
└── prayer-times/
    └── api.ts          # Prayer times API
```

## Supabase Services

### Auth Service (`lib/supabase/auth.ts`)
```typescript
import { supabase } from './client';

export async function signUp(email: string, password: string, fullName: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName }
    }
  });
  return { data, error };
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
}

export async function signOut() {
  await supabase.auth.signOut();
}
```

### Database Service (`lib/supabase/database.ts`)
```typescript
import { supabase } from './client';

export async function savePrayerLog(userId: string, prayer: string, date: string) {
  const { data, error } = await supabase
    .from('prayer_logs')
    .insert({ user_id: userId, prayer_name: prayer, prayer_date: date, completed: true });
  return { data, error };
}

export async function getUserProgress(userId: string) {
  const { data, error } = await supabase
    .from('quran_progress')
    .select('*')
    .eq('user_id', userId);
  return { data, error };
}
```

### Realtime Service (`lib/supabase/realtime.ts`)
```typescript
import { supabase } from './client';

export function subscribeToMessages(roomId: string, callback: (message: any) => void) {
  const channel = supabase
    .channel(`room:${roomId}`)
    .on('postgres_changes', 
      { event: 'INSERT', schema: 'public', table: 'messages' },
      (payload) => callback(payload.new)
    )
    .subscribe();
    
  return () => channel.unsubscribe();
}
```

## Quran API Service

### Quran API (`lib/quran/api.ts`)
```typescript
const BASE_URL = 'https://api.quran.com/api/v4';

export async function getSurah(id: number) {
  const response = await fetch(`${BASE_URL}/surahs/${id}`);
  return await response.json();
}

export async function getVerses(surahId: number) {
  const response = await fetch(
    `${BASE_URL}/verses/by_chapter/${surahId}?language=fr&translations=131`
  );
  return await response.json();
}

export async function getAudioUrl(surahId: number, reciterId: number = 7) {
  return `https://cdn.islamic.network/quran/audio-surah/${reciterId}/${surahId}.mp3`;
}
```

## Prayer Times API

### Prayer Times (`lib/prayer-times/api.ts`)
```typescript
export async function fetchPrayerTimes(city: string, country: string) {
  const response = await fetch(
    `http://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`
  );
  const json = await response.json();
  return json.data.timings;
}
```

## Error Handling

All services should:
1. Return { data, error } pattern
2. Handle network errors
3. Validate responses
4. Log errors in development

## Caching Strategy

- **Quran data**: Cache locally (AsyncStorage)
- **Prayer times**: Refresh daily
- **User data**: Real-time from Supabase
- **AI responses**: No cache (always fresh)
