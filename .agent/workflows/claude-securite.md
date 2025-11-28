---
description: Sécurité des Clés API & Variables d'Environnement
---

# Sécurité des Clés API & Variables d'Environnement

Ce workflow couvre les meilleures pratiques de sécurité pour gérer les clés API, les variables d'environnement et les configurations sensibles dans l'application Deen Connect.

## 1. Audit des Variables d'Environnement

### Vérifier les secrets exposés
```bash
# Vérifier que les fichiers .env sont dans .gitignore
cat .gitignore | grep -E "\.env"

# Vérifier s'il y a des secrets commités
git log --all --full-history --source -- .env .env.local
```

### Assurer une configuration .gitignore appropriée
Les fichiers suivants DOIVENT être dans `.gitignore` :
```
.env
.env.local
*.env.local
.env*.local
```

## 2. Validation des Clés API

### Configuration Supabase
**Emplacement** : `lib/supabase/client.ts`

✅ **Vérifications requises** :
- [ ] `EXPO_PUBLIC_SUPABASE_URL` est défini dans `.env.local`
- [ ] `EXPO_PUBLIC_SUPABASE_ANON_KEY` est défini dans `.env.local`
- [ ] La clé anon est la clé anonyme publique (sûre pour le côté client)
- [ ] La clé service role n'est JAMAIS utilisée dans le code client
- [ ] RLS (Row Level Security) est activé sur toutes les tables Supabase

### Configuration Gemini AI
**Emplacement** : `lib/ai/gemini.ts`

✅ **Vérifications requises** :
- [ ] `EXPO_PUBLIC_GEMINI_API_KEY` est défini dans `.env.local`
- [ ] La clé API a des limites d'utilisation appropriées dans Google Cloud Console
- [ ] Les restrictions de clé API sont configurées (référents HTTP ou adresses IP)
- [ ] Les alertes de facturation sont configurées pour éviter les coûts imprévus

## 3. Meilleures Pratiques pour les Variables d'Environnement

### Convention de Nommage
- Utiliser le préfixe `EXPO_PUBLIC_` pour les variables accessibles dans le code client
- Ne jamais préfixer les secrets serveur avec `EXPO_PUBLIC_`

### Exemple de structure .env.local :
```env
# Configuration Supabase
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet-id.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Google Gemini AI
EXPO_PUBLIC_GEMINI_API_KEY=AIzaSy...

# NE PAS EXPOSER - Serveur uniquement (si nécessaire)
# SUPABASE_SERVICE_ROLE_KEY=ne-jamais-exposer-ceci
```

## 4. Script de Validation

Créer un script de validation de sécurité à exécuter avant les commits :

```bash
# Vérifier si .env.local existe
if [ ! -f .env.local ]; then
  echo "❌ .env.local introuvable. Copiez depuis .env.example"
  exit 1
fi

# Vérifier les variables requises
required_vars=("EXPO_PUBLIC_SUPABASE_URL" "EXPO_PUBLIC_SUPABASE_ANON_KEY" "EXPO_PUBLIC_GEMINI_API_KEY")
for var in "${required_vars[@]}"; do
  if ! grep -q "^$var=" .env.local; then
    echo "❌ Variable requise manquante : $var"
    exit 1
  fi
done

echo "✅ Configuration d'environnement validée"
```

## 5. Réponse d'Urgence - Fuite de Clés API

Si une clé API est accidentellement commitée :

### Actions Immédiates :
1. **Révoquer immédiatement la clé** dans le service respectif (Supabase/Google Cloud)
2. **Générer de nouvelles clés** et mettre à jour `.env.local`
3. **Supprimer de l'historique Git** :
   ```bash
   # Utiliser BFG Repo Cleaner ou git filter-branch
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env.local" \
     --prune-empty --tag-name-filter cat -- --all
   ```
4. **Force push** (si vous travaillez sur un repo personnel) :
   ```bash
   git push origin --force --all
   ```
5. **Notifier les membres de l'équipe** de récupérer une copie fraîche

### Prévention :
- Installer des hooks git pour empêcher le commit de fichiers `.env`
- Utiliser des outils comme `git-secrets` ou `detect-secrets`
- Audits de sécurité réguliers

## 6. Déploiement en Production

### Secrets EAS Build
Lors du déploiement avec EAS (Expo Application Services) :

```bash
# Définir les secrets pour les builds EAS
eas secret:create --scope project --name EXPO_PUBLIC_SUPABASE_URL --value "votre-url"
eas secret:create --scope project --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "votre-cle"
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_API_KEY --value "votre-cle"
```

### Configuration Spécifique à l'Environnement
- Développement : Utiliser `.env.local`
- Production : Utiliser les secrets EAS ou la gestion des secrets spécifique à la plateforme
- Ne jamais coder en dur les secrets de production dans le code

## 7. Audits de Sécurité Réguliers

### Liste de Vérification Mensuelle :
- [ ] Examiner toutes les clés API et les faire tourner si nécessaire
- [ ] Vérifier Google Cloud Console pour une utilisation inhabituelle de l'API
- [ ] Examiner les logs Supabase pour une activité suspecte
- [ ] Vérifier que les politiques RLS sont toujours en place
- [ ] Vérifier les vulnérabilités des dépendances : `npm audit`
- [ ] Examiner les logs d'accès dans le tableau de bord Supabase

## 8. Calendrier de Rotation des Clés API

**Fréquence de rotation recommandée** :
- Clés API Gemini : Tous les 90 jours
- Clés Supabase : Uniquement si compromises (la clé anon peut être publique)
- Mots de passe de base de données : Tous les 90 jours
- Comptes de service : Tous les 180 jours

## 9. Documentation

Toujours maintenir une documentation à jour dans `.env.example` avec :
- Des instructions claires pour obtenir chaque clé
- Des liens vers les tableaux de bord pertinents
- Les permissions/scopes requis
- Les étapes de configuration pour les nouveaux développeurs
