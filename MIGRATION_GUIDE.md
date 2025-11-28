# Guide de Migration : Web vers Mobile

Ce document détaille les différences clés et les stratégies pour adapter le code de l'application web Next.js vers l'application mobile React Native.

## 🔄 Différences Majeures

### 1. Primitives de Rendu
-   **Web** : `<div>`, `<span>`, `<button>`, `<img>`
-   **Mobile** : `<View>`, `<Text>`, `<TouchableOpacity>`, `<Image>`
-   **Solution** : Utilisez les composants de base dans `components/ui/` (`View`, `Text`, `Button`) qui abstraient ces différences et supportent NativeWind.

### 2. Styling
-   **Web** : CSS standard, Tailwind classes.
-   **Mobile** : Flexbox uniquement (pas de grid, float, etc.).
-   **Solution** : NativeWind permet d'utiliser les classes Tailwind. Attention : certaines propriétés CSS ne sont pas supportées sur mobile.

### 3. Navigation
-   **Web** : URL-based, `<a>` tags.
-   **Mobile** : Stack/Tab navigation.
-   **Solution** : Expo Router gère le routing basé sur les fichiers, similaire à Next.js App Router. Utilisez `<Link>` de `expo-router`.

### 4. Stockage de Données
-   **Web** : `localStorage`, `cookies`.
-   **Mobile** : `AsyncStorage`, `SecureStore`.
-   **Solution** : Utilisez `AsyncStorage` pour la persistance Zustand et Supabase Auth.

## 📦 Réutilisation du Code

### Ce qui est réutilisable à 100% :
-   Logique métier (fonctions pures)
-   Hooks personnalisés (s'ils n'utilisent pas le DOM)
-   Stores Zustand
-   Clients API / Supabase
-   Types TypeScript
-   Utilitaires (`date-fns`, formatters)

### Ce qui doit être adapté :
-   Composants UI (remplacer HTML par composants natifs)
-   Interactions (remplacer `onClick` par `onPress`)
-   Navigation (remplacer `next/link` par `expo-router`)

## 🚀 Bonnes Pratiques Mobile

1.  **Safe Area** : Toujours envelopper les écrans dans `<SafeAreaView>` pour gérer les encoches (notches).
2.  **Listes** : Utilisez `FlatList` au lieu de `map()` pour les longues listes (performance).
3.  **Images** : Utilisez le composant `<Image>` avec des dimensions explicites.
4.  **Platform** : Utilisez `Platform.OS === 'ios'` pour du code spécifique à une plateforme.
