---
description: Bonnes Pratiques de Sécurité du Code & Audit
---

# Bonnes Pratiques de Sécurité du Code & Audit

Ce workflow couvre les pratiques de codage sécurisé, la gestion des dépendances et l'audit de sécurité régulier pour l'application Deen Connect.

## 1. Gestion de la Sécurité des Dépendances

### Audits Réguliers des Dépendances

// turbo
```bash
# Exécuter npm audit pour vérifier les vulnérabilités
npm audit
```

### Corriger les Vulnérabilités
```bash
# Corriger automatiquement les vulnérabilités lorsque possible
npm audit fix

# Pour les changements majeurs, utiliser :
npm audit fix --force
```

### Surveiller les Dépendances
```bash
# Vérifier les packages obsolètes
npm outdated

# Mettre à jour les packages avec précaution
npm update

# Mettre à jour les versions majeures manuellement après test
npm install package@latest
```

### Dépendances Critiques à Surveiller

Dépendances clés actuelles :
- `@supabase/supabase-js` : Sécurité de l'authentification & base de données
- `@google/generative-ai` : Interactions API IA
- `expo` : Sécurité du framework principal
- `react-native` : Sécurité de la plateforme
- `@react-native-async-storage/async-storage` : Persistance des données

## 2. Pratiques de Codage Sécurisé

### Validation des Entrées

#### Assainissement des Entrées Utilisateur
```typescript
// Mauvais - Pas de validation
const saveUserData = (data: any) => {
  database.save(data); // ❌ Dangereux
};

// Bon - Validé et typé
interface UserData {
  name: string;
  email: string;
}

const saveUserData = (data: unknown): void => {
  // Valider la structure
  if (!isValidUserData(data)) {
    throw new Error('Données utilisateur invalides');
  }
  
  // Assainir les chaînes
  const sanitized = {
    name: sanitizeString(data.name),
    email: sanitizeEmail(data.email),
  };
  
  database.save(sanitized); // ✅ Sûr
};

const sanitizeString = (str: string): string => {
  return str.trim().replace(/[<>]/g, '');
};
```

#### Prévention de l'Injection SQL
```typescript
// Supabase empêche automatiquement l'injection SQL avec des requêtes paramétrées

// Mauvais (si utilisation de SQL brut)
const query = `SELECT * FROM users WHERE id = ${userId}`; // ❌ Risque d'injection SQL

// Bon (Supabase gère cela automatiquement)
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId); // ✅ Sûr, paramétré
```

### Prévention XSS

#### Rendu de Texte
```typescript
// Dans React Native, les composants Text sont sûrs par défaut
// Mais soyez prudent avec WebView ou le rendu HTML

// Mauvais
<WebView 
  source={{ html: `<html><body>${userContent}</body></html>` }} // ❌ Risque XSS
/>

// Bon
import DOMPurify from 'isomorphic-dompurify';

const sanitizedHtml = DOMPurify.sanitize(userContent);
<WebView 
  source={{ html: `<html><body>${sanitizedHtml}</body></html>` }} // ✅ Assaini
/>
```

### Gestion Sécurisée des Données

#### Éviter de Logger les Données Sensibles
```typescript
// Mauvais
console.log('Mot de passe utilisateur:', password); // ❌ Ne jamais logger les mots de passe
console.log('Clé API:', apiKey); // ❌ Ne jamais logger les clés
console.log('Données utilisateur:', userData); // ❌ Peut contenir des infos sensibles

// Bon
console.log('Tentative de connexion utilisateur'); // ✅ Message générique
console.log('Appel API réussi'); // ✅ Pas de données sensibles
console.error('Code d\'erreur:', error.code); // ✅ Seulement le code d'erreur
```

#### Comparaison Sécurisée
```typescript
// Pour les comparaisons sensibles (ex: tokens), utiliser une comparaison temporellement sûre
import crypto from 'crypto';

const secureCompare = (a: string, b: string): boolean => {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  
  if (bufA.length !== bufB.length) {
    return false;
  }
  
  return crypto.timingSafeEqual(bufA, bufB);
};

// Utiliser pour la vérification de tokens
if (secureCompare(providedToken, expectedToken)) {
  // Token valide
}
```

## 3. Liste de Vérification de Sécurité pour la Revue de Code

Avant de fusionner du code, vérifier :

### Authentification & Autorisation
- [ ] L'authentification utilisateur est requise pour les routes protégées
- [ ] Les vérifications d'autorisation empêchent l'accès aux données d'autres utilisateurs
- [ ] Les tokens/sessions sont correctement validés
- [ ] La déconnexion efface proprement toutes les données de session

### Gestion des Données
- [ ] Les entrées utilisateur sont validées et assainies
- [ ] Les données sensibles ne sont pas loguées dans la console
- [ ] Les requêtes de base de données utilisent des instructions paramétrées
- [ ] Les uploads de fichiers ont des restrictions de taille et type (si applicable)

### Sécurité API
- [ ] Les clés API ne sont pas codées en dur dans le code
- [ ] Les endpoints API valident les permissions utilisateur
- [ ] La limitation de débit est implémentée (si applicable)
- [ ] Les messages d'erreur ne divulguent pas d'informations sensibles

### Dépendances
- [ ] Les nouvelles dépendances proviennent de sources fiables
- [ ] Les dépendances sont à jour
- [ ] Pas de vulnérabilités connues dans les dépendances
- [ ] Les dépendances inutiles sont supprimées

## 4. Avantages de Sécurité de TypeScript

### Sécurité par Typage
```typescript
// Utiliser des types stricts pour prévenir les bugs qui pourraient mener à des problèmes de sécurité

// Mauvais - Type any annule la sécurité des types
const processUserData = (data: any) => { // ❌ Non sûr
  return data.user.email.toLowerCase();
};

// Bon - Typage strict détecte les erreurs tôt
interface User {
  email: string;
  name: string;
}

const processUserData = (data: { user: User }): string => { // ✅ Type-safe
  return data.user.email.toLowerCase();
};
```

### Activer le Mode Strict
Dans `tsconfig.json` :
```json
{
  "compilerOptions": {
    "strict": true,              // ✅ Activer toutes les vérifications strictes
    "noImplicitAny": true,       // ✅ Interdire le type 'any'
    "strictNullChecks": true,    // ✅ Détecter les erreurs null/undefined
    "strictFunctionTypes": true, // ✅ Vérification stricte des types de fonction
    "noUnusedLocals": true,      // Détecter les variables inutilisées
    "noUnusedParameters": true   // Détecter les paramètres inutilisés
  }
}
```

## 5. Meilleures Pratiques de Sécurité React Native

### Sécurité des Deep Links
```typescript
// Si utilisation de deep links (expo-linking)

// Valider les paramètres des deep links
const handleDeepLink = (url: string) => {
  const parsed = Linking.parse(url);
  
  // Valider le schéma URL
  if (parsed.scheme !== 'deenconnect') {
    console.warn('Schéma URL invalide');
    return;
  }
  
  // Valider les paramètres
  if (parsed.queryParams?.token) {
    const token = sanitizeString(parsed.queryParams.token);
    // Traiter le token en toute sécurité
  }
};
```

### Utilisation du Stockage Sécurisé
```typescript
// Pour les données sensibles, utiliser SecureStore au lieu d'AsyncStorage
import * as SecureStore from 'expo-secure-store';

// Stocker
await SecureStore.setItemAsync('refreshToken', token);

// Récupérer
const token = await SecureStore.getItemAsync('refreshToken');

// Supprimer
await SecureStore.deleteItemAsync('refreshToken');
```

### Authentification Biométrique (Amélioration Optionnelle)
```typescript
// Ajouter l'authentification biométrique pour les actions sensibles
import * as LocalAuthentication from 'expo-local-authentication';

const authenticateWithBiometrics = async (): Promise<boolean> => {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  if (!hasHardware) return false;
  
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();
  if (!isEnrolled) return false;
  
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Authentifiez-vous pour continuer',
  });
  
  return result.success;
};
```

## 6. Tests de Sécurité

### Tests Unitaires pour la Sécurité

```typescript
// Tester les flux d'authentification
describe('Authentification', () => {
  it('ne devrait pas autoriser l\'accès sans token valide', async () => {
    const result = await protectedEndpoint(null);
    expect(result.error).toBe('Non autorisé');
  });
  
  it('devrait assainir les entrées utilisateur', () => {
    const maliciousInput = '<script>alert("xss")</script>';
    const sanitized = sanitizeString(maliciousInput);
    expect(sanitized).not.toContain('<script>');
  });
});
```

### Tests d'Intégration
```typescript
// Tester les flux de sécurité complets
describe('Accès aux Données Utilisateur', () => {
  it('devrait retourner uniquement les données de l\'utilisateur authentifié', async () => {
    const user1Data = await getUserData(user1Token);
    expect(user1Data.userId).toBe(user1.id);
    
    const user2Data = await getUserData(user2Token);
    expect(user2Data.userId).toBe(user2.id);
    expect(user1Data.userId).not.toBe(user2.id);
  });
});
```

## 7. Sécurité du Build

### Builds Spécifiques à l'Environnement

```bash
# Build de développement
ENVIRONMENT=development npx expo start

# Build de production
ENVIRONMENT=production eas build --platform all
```

### Obfuscation (Production)
Dans `metro.config.js` :
```javascript
module.exports = {
  transformer: {
    minifierConfig: {
      keep_classnames: false,
      keep_fnames: false,
      mangle: {
        keep_classnames: false,
        keep_fnames: false,
      },
    },
  },
};
```

### Signature du Code
- iOS : Assurer des profils de provisionnement et certificats valides
- Android : Utiliser un keystore sécurisé pour signer les APKs/AABs

## 8. En-têtes de Sécurité & Configuration

### Sécurité de la Configuration de l'App
Dans `app.json` :
```json
{
  "expo": {
    "android": {
      "usesCleartextTraffic": false,  // ✅ Forcer HTTPS
      "permissions": [
        // Demander uniquement les permissions nécessaires
        // Supprimer les permissions inutilisées
      ]
    },
    "ios": {
      "infoPlist": {
        "NSAppTransportSecurity": {
          "NSAllowsArbitraryLoads": false  // ✅ Forcer HTTPS
        }
      }
    }
  }
}
```

## 9. Automatisation de la Sécurité

### Hooks Pre-commit

Créer `.husky/pre-commit` :
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Exécuter les vérifications de sécurité avant commit
echo "Exécution des vérifications de sécurité..."

# Vérifier si .env.local existe
if git diff --cached --name-only | grep -qE "\.env$|\.env\.local$"; then
  echo "❌ Erreur : Les fichiers .env ne doivent pas être commités"
  exit 1
fi

# Vérifier les secrets codés en dur
if git diff --cached | grep -qE "AIza|sk_live_|pk_live_"; then
  echo "❌ Avertissement : Clé API potentielle détectée dans les changements"
  exit 1
fi

# Exécuter le linter
npm run lint

# Exécuter la vérification des types
npm run type-check

echo "✅ Vérifications de sécurité réussies"
```

### Vérifications de Sécurité CI/CD

Dans GitHub Actions (`.github/workflows/security.yml`) :
```yaml
name: Vérifications de Sécurité

on: [push, pull_request]

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Exécuter npm audit
        run: npm audit --audit-level=high
      
      - name: Vérifier les secrets
        uses: trufflesecurity/trufflehog@main
        with:
          path: ./
      
      - name: Exécuter SAST
        run: npm run security:scan
```

## 10. Maintenance de Sécurité Régulière

### Tâches Hebdomadaires
// turbo
```bash
# Vérifier les vulnérabilités des dépendances
npm audit
```

### Tâches Mensuelles
- [ ] Examiner toutes les intégrations tierces
- [ ] Mettre à jour les dépendances vers les dernières versions sécurisées
- [ ] Examiner les logs d'accès pour anomalies
- [ ] Tester les flux d'authentification

### Tâches Trimestrielles
- [ ] Audit de sécurité complet
- [ ] Tests de pénétration
- [ ] Examiner et mettre à jour les politiques de sécurité
- [ ] Formation à la sécurité pour les membres de l'équipe

## 11. Documentation de Sécurité

### Maintenir la Documentation de Sécurité
- Garder ce workflow à jour
- Documenter tous les incidents de sécurité
- Maintenir une liste de contacts de sécurité
- Mettre à jour les procédures de réponse d'urgence

### Contacts de Sécurité
- Sécurité Supabase : security@supabase.io
- Sécurité Google Cloud : https://cloud.google.com/security
- Sécurité App Store : reportaproblem.apple.com
- Sécurité Play Store : support.google.com/googleplay

## 12. Conformité & Légal

### Conformité RGPD (si vous servez des utilisateurs UE)
- [ ] Politique de confidentialité implémentée
- [ ] Mécanismes de consentement utilisateur
- [ ] Capacités de suppression de données
- [ ] Capacités d'exportation de données
- [ ] Consentement aux cookies (si applicable)

### Exigences des App Stores
- [ ] URL de politique de confidentialité dans les listes d'apps
- [ ] Divulgations de collecte de données
- [ ] Divulgations de SDK tiers
- [ ] Classification d'âge appropriée

## 13. Procédures de Sécurité d'Urgence

### Si une vulnérabilité est découverte :

1. **Évaluer la gravité** (Critique/Haute/Moyenne/Faible)
2. **Pour Critique/Haute** : 
   - Réponse immédiate dans les 4 heures
   - Envisager la suspension temporaire du service
3. **Développer un correctif** et tester minutieusement
4. **Déployer un hotfix** via les mises à jour EAS
5. **Notifier les utilisateurs** si violation de données
6. **Documenter l'incident** pour référence future

### Modèle de Rapport d'Incident de Sécurité
```markdown
## Rapport d'Incident de Sécurité

**Date** : [Date]
**Gravité** : [Critique/Haute/Moyenne/Faible]
**Découvert par** : [Nom/Externe/Automatisé]

### Description
[Ce qui s'est passé]

### Impact
[Quelles données/utilisateurs ont été affectés]

### Cause Racine
[Pourquoi c'est arrivé]

### Résolution
[Comment c'est corrigé]

### Prévention
[Étapes pour éviter la récurrence]

### Chronologie
- [Heure] - Incident découvert
- [Heure] - Réponse initiée
- [Heure] - Correctif développé
- [Heure] - Correction déployée
- [Heure] - Vérification terminée
```

---

## Commandes de Référence Rapide

```bash
# Audit de sécurité
npm audit

# Mettre à jour les dépendances
npm update

# Vérifier les packages obsolètes
npm outdated

# Vérification des types
npx tsc --noEmit

# Linter le code
npm run lint

# Effacer toutes les données locales (test)
npx expo start --clear
```
