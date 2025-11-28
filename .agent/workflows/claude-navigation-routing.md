---
description: Expo Router navigation patterns and routing
---

# Navigation & Routing Workflow

## File-Based Routing

Expo Router uses file system for navigation:

```
app/
├── index.tsx               → /
├── (auth)/
│   ├── login.tsx          → /login
│   └── signup.tsx         → /signup
├── (tabs)/
│   ├── _layout.tsx        → Tab navigator
│   ├── dashboard.tsx      → /dashboard
│   └── surahs.tsx         → /surahs
└── surah/
    └── [id].tsx           → /surah/1, /surah/2, etc.
```

## Navigation Methods

### 1. Using `router` (programmatic)
```typescript
import { useRouter } from 'expo-router';

const router = useRouter();

// Navigate
router.push('/surah/1');
router.replace('/login');
router.back();
```

### 2. Using `<Link>` (declarative)
```typescript
import { Link } from 'expo-router';

<Link href="/surah/1">Surah 1</Link>
<Link href={{ pathname: '/surah/[id]', params: { id: '1' } }}>
  Surah 1
</Link>
```

## Dynamic Routes

### Creating Dynamic Route (`surah/[id].tsx`)
```typescript
import { useLocalSearchParams } from 'expo-router';

export default function SurahDetail() {
  const { id } = useLocalSearchParams();
  // id = "1" from /surah/1
  
  return (
    <View>
      <Text>Surah {id}</Text>
    </View>
  );
}
```

## Tab Navigation

### Tab Layout (`(tabs)/_layout.tsx`)
```typescript
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen 
        name="dashboard"
        options={{ title: 'Accueil', tabBarIcon: ... }}
      />
    </Tabs>
  );
}
```

## Common Patterns

### Navigate with data
```typescript
router.push({
  pathname: '/surah/[id]',
  params: { id: surah.id, name: surah.name }
});
```

### Go back
```typescript
router.back();
// or
router.canGoBack() && router.back();
```

### Replace (no history)
```typescript
router.replace('/dashboard');
```

## Best Practices

1. **Always use TypeScript** for route params
2. **Validate params** in dynamic routes
3. **Use `replace`** for auth redirects
4. **Use `push`** for normal navigation
5. **Handle deep links** properly
