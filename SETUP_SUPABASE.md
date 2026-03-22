# ============================================
# 🌙 NOUR - GUIDE DE CONFIGURATION SUPABASE
# ============================================

## 🚀 ÉTAPES À SUIVRE (5 minutes)

### Étape 1: Ouvrir Supabase Dashboard
1. Allez sur: https://supabase.com/dashboard
2. Connectez-vous avec votre compte
3. Sélectionnez votre projet: `hntexkiovdbjgavugvge`

### Étape 2: Exécuter le Script SQL
1. Dans le menu de gauche, cliquez sur **SQL Editor** (icône terminal)
2. Cliquez sur **"New query"** (bouton bleu en haut)
3. Copiez TOUT le contenu du fichier `scripts/supabase_schema.sql`
4. Collez-le dans l'éditeur SQL
5. Cliquez sur **"Run"** (bouton vert en haut à droite)

✅ Vous devriez voir: "Success. No rows returned"

### Étape 3: Vérifier les Tables Créées
1. Dans le menu de gauche, cliquez sur **Table Editor** (icône tableau)
2. Vous devriez voir toutes ces tables:
   - profiles
   - prayer_logs
   - quran_progress
   - tasbih_sessions
   - favorite_duas
   - spiritual_journal
   - user_gamification
   - ai_conversations
   - partnerships
   - family_groups
   - family_members
   - chat_messages
   - notification_settings
   - user_settings

### Étape 4: Activer l'Authentification Email
1. Menu gauche → **Authentication** → **Providers**
2. Assurez-vous que **Email** est activé
3. Optionnel: Désactivez "Confirm email" pour les tests

### Étape 5: Lancer l'Application
```bash
cd c:\Users\sobry\Downloads\deen-connect
npx expo start --clear
```

Scannez le QR code avec Expo Go sur votre téléphone.

---

## 📱 TEST RAPIDE

1. Ouvrez l'app sur votre téléphone
2. Créez un compte avec email/password
3. Vérifiez dans Supabase → Table Editor → profiles
   → Vous devriez voir votre nouveau profil!

---

## 🔑 Fichiers de Configuration

| Fichier | Description |
|---------|-------------|
| `.env` | Variables d'environnement (ne pas commit!) |
| `.env.local` | Copie locale des variables |
| `.env.example` | Template pour les autres développeurs |
| `scripts/supabase_schema.sql` | Schéma complet de la DB |
| `types/database.types.ts` | Types TypeScript pour la DB |

---

## ⚠️ SÉCURITÉ

- ✅ La clé `anon` peut être exposée côté client (c'est normal)
- ✅ Row Level Security (RLS) protège vos données
- ❌ NE JAMAIS exposer la clé `service_role`

---

## 🆘 Problèmes Courants

### "relation does not exist"
→ Le script SQL n'a pas été exécuté. Refaites l'étape 2.

### "permission denied"
→ RLS actif. Vérifiez que vous êtes connecté dans l'app.

### L'app ne démarre pas
→ Redémarrez avec: `npx expo start --clear`

---

## ✅ Prêt!
Votre backend Supabase est maintenant configuré!
