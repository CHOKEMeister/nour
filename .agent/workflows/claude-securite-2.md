---
description: Authentification & Protection des Données
---

# Authentification & Protection des Données

Ce workflow couvre la sécurité de l'authentification, la protection des données et la confidentialité des utilisateurs pour l'application Deen Connect.

## 1. Configuration de l'Authentification Supabase

### Politiques Row Level Security (RLS)

Toutes les tables Supabase DOIVENT avoir RLS activé. Exemples de politiques :

#### Tables de Données Utilisateur
```sql
-- Activer RLS
ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;

-- Les utilisateurs peuvent uniquement lire leurs propres données
CREATE POLICY "Les utilisateurs peuvent voir leurs propres données"
  ON user_data FOR SELECT
  USING (auth.uid() = user_id);

-- Les utilisateurs peuvent uniquement mettre à jour leurs propres données
CREATE POLICY "Les utilisateurs peuvent mettre à jour leurs données"
  ON user_data FOR UPDATE
  USING (auth.uid() = user_id);

-- Les utilisateurs peuvent uniquement insérer leurs propres données
CREATE POLICY "Les utilisateurs peuvent insérer leurs données"
  ON user_data FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

#### Tables de Suivi des Prières
```sql
ALTER TABLE prayers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Les utilisateurs peuvent gérer leurs propres prières"
  ON prayers FOR ALL
  USING (auth.uid() = user_id);
```

#### Données Partagées (Mode Famille/Duo)
```sql
-- Pour le mode famille/duo, autoriser l'accès aux membres du groupe
CREATE POLICY "Les membres de la famille peuvent voir les données partagées"
  ON shared_data FOR SELECT
  USING (
    auth.uid() IN (
      SELECT user_id FROM family_members WHERE family_id = shared_data.family_id
    )
  );
```

## 2. Implémentation de l'Authentification

### Vérification du Statut Actuel
```typescript
// Vérifier l'état d'authentification dans l'app
const { data: { session } } = await supabase.auth.getSession();
```

### Fonctionnalités d'Authentification Requises

#### Flux de Connexion Sécurisé
```typescript
// Inscription Email/Mot de passe
const { data, error } = await supabase.auth.signUp({
  email: email,
  password: password,
  options: {
    emailRedirectTo: 'your-app://auth/callback',
    data: {
      display_name: displayName, // Métadonnées utilisateur supplémentaires
    }
  }
});

// Connexion Email/Mot de passe
const { data, error } = await supabase.auth.signInWithPassword({
  email: email,
  password: password,
});
```

#### Gestion des Sessions
```typescript
// L'auto-refresh est déjà configuré dans lib/supabase/client.ts
// Vérifier ces paramètres :
{
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,      // ✅ Déjà défini
    persistSession: true,         // ✅ Déjà défini
    detectSessionInUrl: false,    // ✅ Correct pour mobile
  }
}
```

#### Déconnexion Sécurisée
```typescript
const handleLogout = async () => {
  // Effacer toutes les données locales
  await AsyncStorage.clear();
  
  // Se déconnecter de Supabase
  await supabase.auth.signOut();
  
  // Effacer toutes autres données en cache
  // Naviguer vers l'écran de connexion
};
```

## 3. Meilleures Pratiques de Protection des Données

### Gestion des Données Sensibles

#### NE PAS stocker dans AsyncStorage :
- ❌ Mots de passe ou jetons d'authentification (Supabase gère cela)
- ❌ Informations de carte de crédit
- ❌ Informations de santé personnellement identifiables
- ❌ Données sensibles non chiffrées

#### Sûr à stocker dans AsyncStorage :
- ✅ Préférences utilisateur (thème, langue)
- ✅ Mode de l'application (solo, duo, famille)
- ✅ Données mises en cache non sensibles
- ✅ État de l'interface utilisateur

#### Audit de l'Utilisation Actuelle d'AsyncStorage
```typescript
// Examiner tous les appels AsyncStorage dans l'app
// Emplacements à vérifier :
// - context/DataContext.tsx
// - lib/supabase/client.ts
// - Tout composant utilisant AsyncStorage
```

### Chiffrement des Données

Pour les données locales hautement sensibles (si nécessaire) :
```typescript
import * as SecureStore from 'expo-secure-store';

// Stocker des données sensibles
await SecureStore.setItemAsync('sensitive_key', value);

// Récupérer des données sensibles
const value = await SecureStore.getItemAsync('sensitive_key');

// Supprimer des données sensibles
await SecureStore.deleteItemAsync('sensitive_key');
```

**Note** : SecureStore utilise :
- iOS : Keychain Services
- Android : Shared Preferences chiffré avec Android Keystore

## 4. Contrôles de Confidentialité Utilisateur

### Transparence sur la Collecte de Données

#### Exigences de la Politique de Confidentialité
- [ ] Documenter quelles données sont collectées
- [ ] Expliquer comment les données sont utilisées
- [ ] Lister les services tiers (Gemini AI, Supabase)
- [ ] Fournir des instructions de suppression de données
- [ ] Mettre à jour l'écran de politique de confidentialité dans l'app

#### Consentement Utilisateur
```typescript
// Flux de consentement pour les nouveaux utilisateurs
const getUserConsent = async () => {
  const consent = {
    dataCollection: false,
    aiInteraction: false,
    analytics: false,
  };
  
  // Afficher l'interface de consentement
  // Stocker le consentement dans les métadonnées utilisateur Supabase
  await supabase.auth.updateUser({
    data: { privacy_consent: consent }
  });
};
```

### Droits de Suppression des Données

#### Suppression des Données Utilisateur
```typescript
const deleteUserData = async () => {
  // 1. Supprimer les données de l'utilisateur de toutes les tables
  const { data: { user } } = await supabase.auth.getUser();
  
  if (user) {
    // Supprimer les prières
    await supabase.from('prayers').delete().eq('user_id', user.id);
    
    // Supprimer les autres données utilisateur
    await supabase.from('user_data').delete().eq('user_id', user.id);
    
    // Supprimer l'historique de chat (si stocké)
    await supabase.from('chat_messages').delete().eq('user_id', user.id);
    
    // Enfin, supprimer le compte utilisateur
    await supabase.auth.admin.deleteUser(user.id); // Nécessite le rôle service
  }
};
```

## 5. Sécurité des Interactions IA

### Meilleures Pratiques API Gemini

#### Assainissement des Entrées
```typescript
const sanitizeUserInput = (input: string): string => {
  // Supprimer le contenu potentiellement nuisible
  // Supprimer les espaces excessifs
  // Limiter la longueur
  return input.trim().slice(0, 1000);
};

// Avant d'envoyer à Gemini
const userMessage = sanitizeUserInput(rawInput);
```

#### Filtrage du Contenu
```typescript
// Ajouter des paramètres de sécurité aux requêtes Gemini
const generationConfig = {
  maxOutputTokens: 500,
  temperature: 0.7,
  // Ajouter des paramètres de sécurité
  safetySettings: [
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
  ],
};
```

#### Confidentialité des Données avec l'IA
- ✅ Ne jamais envoyer d'informations personnellement identifiables à Gemini
- ✅ Anonymiser les requêtes utilisateur si possible
- ✅ Ne pas inclure de noms, emails ou localisations dans les prompts
- ✅ Implémenter des limites d'historique de messages (actuel : messages.slice(0, -1))

### Sécurité de l'Historique de Chat

#### Si vous stockez l'historique de chat dans Supabase :
```sql
-- Créer la table chat_messages avec RLS
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'model')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Optionnel : suppression automatique des anciens messages
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '30 days')
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Les utilisateurs peuvent gérer leur propre historique"
  ON chat_messages FOR ALL
  USING (auth.uid() = user_id);
```

#### Politique de Rétention
- Supprimer automatiquement les messages de chat après 30-90 jours
- Permettre aux utilisateurs d'effacer manuellement l'historique de chat
- Ne pas stocker indéfiniment les questions religieuses sensibles

## 6. Sécurité Réseau

### Vérification HTTPS/TLS
```typescript
// Supabase utilise déjà HTTPS
// L'API Gemini utilise déjà HTTPS
// Vérifier qu'aucun endpoint HTTP-only n'est utilisé
```

### Certificate Pinning (Avancé)
Pour les apps de production avec des exigences de haute sécurité :
```typescript
// Envisager l'implémentation du certificate pinning
// Empêche les attaques man-in-the-middle
// Utiliser expo-ssl-pinning ou similaire
```

## 7. Surveillance de la Sécurité

### Gestion des Erreurs - Ne Pas Exposer d'Informations Sensibles
```typescript
// MAUVAIS - Expose les détails internes
catch (error) {
  console.log('Erreur base de données:', error); // ❌ Erreur complète loguée
  alert(error.message); // ❌ Affiché à l'utilisateur
}

// BON - Message générique à l'utilisateur
catch (error) {
  console.error('Erreur auth:', error.code); // ✅ Seulement le code logué
  showUserMessage('Une erreur s\'est produite. Veuillez réessayer.'); // ✅ Message générique
  
  // Optionnellement envoyer au service de suivi d'erreurs (Sentry, etc.)
  reportError(error);
}
```

### Journalisation d'Audit
```typescript
// Logger les événements pertinents pour la sécurité
const logSecurityEvent = async (event: string, details?: any) => {
  await supabase.from('security_logs').insert({
    event_type: event,
    user_id: (await supabase.auth.getUser()).data.user?.id,
    timestamp: new Date().toISOString(),
    details: details,
  });
};

// Exemples :
// - Tentatives de connexion (succès/échec)
// - Changements de mot de passe
// - Exports de données
// - Suppressions de compte
```

## 8. Liste de Vérification de Sécurité Régulière

### Hebdomadaire :
- [ ] Examiner les logs d'authentification Supabase pour activité suspecte
- [ ] Vérifier les tentatives de connexion échouées
- [ ] Surveiller l'utilisation de l'API Gemini pour des anomalies

### Mensuel :
- [ ] Examiner les politiques RLS
- [ ] Auditer les permissions utilisateur
- [ ] Tester les flux d'authentification
- [ ] Examiner les politiques de rétention des données

### Trimestriel :
- [ ] Audit de sécurité de tous les flux de données
- [ ] Tests de pénétration (si applicable)
- [ ] Examiner la sécurité des services tiers
- [ ] Mettre à jour la politique de confidentialité si nécessaire

## 9. Plan de Réponse aux Incidents

Si une violation de sécurité se produit :

1. **Immédiat** : Révoquer toutes les clés API et jetons
2. **Dans l'heure** : Évaluer l'étendue de la violation
3. **Dans les 24 heures** : Notifier les utilisateurs affectés
4. **Dans les 72 heures** : Signaler aux autorités si requis (RGPD, etc.)
5. **Post-incident** : Effectuer une analyse de cause racine et implémenter les correctifs
