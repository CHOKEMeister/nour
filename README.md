# Nour - Compagnon Spirituel (Mobile App)

Application mobile React Native pour accompagner le quotidien spirituel des musulmans.

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- npm ou yarn
- Expo Go sur votre téléphone (iOS/Android)

### Installation

1.  **Cloner le projet** (si ce n'est pas déjà fait)
2.  **Installer les dépendances** :
    ```bash
    npm install
    ```
3.  **Configurer les variables d'environnement** :
    Créez un fichier `.env` à la racine :
    ```env
    EXPO_PUBLIC_SUPABASE_URL=votre_url_supabase
    EXPO_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon
    ```

### Lancer l'application

```bash
npx expo start
```
Scannez le QR code avec l'application Expo Go.

## 🏗 Architecture

-   **`/app`** : Routes et écrans (Expo Router)
-   **`/components`** : Composants UI réutilisables
-   **`/lib`** : Services (Supabase, API, Utils)
-   **`/stores`** : Gestion d'état global (Zustand)
-   **`/hooks`** : Hooks personnalisés
-   **`/types`** : Définitions TypeScript

## 🛠 Stack Technique

-   **Framework** : React Native + Expo SDK 50
-   **Langage** : TypeScript
-   **Styling** : NativeWind (Tailwind CSS)
-   **State** : Zustand
-   **Backend** : Supabase
-   **Navigation** : Expo Router

## 📱 Fonctionnalités

-   Authentification (Email/Password)
-   Tableau de bord quotidien
-   Horaires de prières
-   Suivi des prières
-   Bibliothèque de Duas
-   Lecture du Coran
-   Profil utilisateur
