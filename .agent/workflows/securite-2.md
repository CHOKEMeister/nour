---
description: 
---

═══════════════════════════════════════════════════════════════
🎯 PARTIE 5 : PROTECTION DONNÉES
═══════════════════════════════════════════════════════════════

## A. Data Encryption Service
Crée `lib/security/encryption.ts`

Classes :
1. `FieldLevelEncryption` - Chiffre champs sensibles DB
2. `E2EEncryption` - Chat end-to-end (Signal Protocol)
3. `FileEncryption` - Audio duas, images profil

Fonctions :
```typescript
encryptField(data: string, fieldType: FieldType): EncryptedField
decryptField(encrypted: EncryptedField): string
encryptFile(uri: string): Promise
decryptFile(encrypted: EncryptedFile): Promise
```

## B. Data Sanitization
Crée `lib/security/sanitization.ts`

Sanitize inputs :
1. **XSS Prevention**
   - Strip HTML tags chat messages
   - Escape special characters
   - CSP headers

2. **SQL Injection Prevention**
   - Prepared statements Supabase
   - Input validation
   - Parameterized queries only

3. **NoSQL Injection**
   - Validate object shapes
   - No dynamic queries

4. **Path Traversal**
   - Validate file paths
   - Whitelist directories
```typescript
function sanitizeInput(input: string, type: InputType): string {
  switch (type) {
    case 'chat':
      return DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });
    case 'search':
      return escapeRegex(input);
    case 'filename':
      return input.replace(/[^a-zA-Z0-9._-]/g, '');
    // ...
  }
}
```

## C. Data Masking
Crée `lib/security/masking.ts`

Masque données sensibles logs :
- Email : s***y@example.com
- Phone : +33 6 ** ** ** 42
- Token : eyJh....[REDACTED]
- Password : [REDACTED]

═══════════════════════════════════════════════════════════════
🎯 PARTIE 6 : REVERSE ENGINEERING PROTECTION
═══════════════════════════════════════════════════════════════

## A. Code Obfuscation
Crée `lib/security/obfuscation.ts`

Protection :
1. **JavaScript Obfuscation**
   - Variables/fonctions renommées
   - Control flow flattening
   - String encryption
   - Dead code injection

2. **Native Code Protection**
   - ProGuard (Android)
   - Bitcode (iOS)
   - Strip debug symbols

3. **Anti-Tampering**
   - Checksum validation
   - Code integrity check
   - Detect modded APK/IPA
```typescript
async function verifyAppIntegrity(): Promise {
  // Check signature
  const signature = await getAppSignature();
  if (signature !== EXPECTED_SIGNATURE) {
    return false;
  }
  
  // Check if debugger attached
  if (await isDebuggerAttached()) {
    return false;
  }
  
  // Check if rooted/jailbroken
  if (await isDeviceCompromised()) {
    return false;
  }
  
  return true;
}
```

## B. Root/Jailbreak Detection
Crée `lib/security/deviceSecurity.ts`

Détecte :
- Root (Android) : su binary, Magisk, Xposed
- Jailbreak (iOS) : Cydia, unusual paths
- Emulator
- Debugger
- Frida/instrumentation

Actions :
- Warn user
- Disable sensitive features
- Log incident
- Optional : block app (configurable)

═══════════════════════════════════════════════════════════════
🎯 PARTIE 7 : SÉCURITÉ SUPABASE
═══════════════════════════════════════════════════════════════

## A. RLS (Row Level Security) Policies
Crée `docs/security/rls-policies.sql`

Policies Supabase pour TOUTES les tables :
```sql
-- Example: prayers table
ALTER TABLE prayers ENABLE ROW LEVEL SECURITY;

-- Users can only see their own prayers
CREATE POLICY "Users view own prayers"
ON prayers FOR SELECT
USING (auth.uid() = user_id);

-- Users can only insert their own prayers
CREATE POLICY "Users insert own prayers"
ON prayers FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can only update their own prayers
CREATE POLICY "Users update own prayers"
ON prayers FOR UPDATE
USING (auth.uid() = user_id);

-- Users cannot delete prayers (audit trail)
CREATE POLICY "No prayer deletion"
ON prayers FOR DELETE
USING (false);

-- Repeat for ALL tables : duas, surahs, profiles, chat_messages, etc.
```

## B. Supabase Security Best Practices
Crée `lib/security/supabaseGuard.ts`

Wrapper sécurisé :
```typescript
class SecureSupabaseClient {
  // Rate limiting par endpoint
  async query(table: string, ...args) {
    await this.checkRateLimit(table);
    // Validate schema
    this.validateQuery(table, args);
    // Log query (audit)
    this.logQuery(table, args);
    // Execute
    return this.supabase.from(table).select(...args);
  }
  
  // Prevent SQL injection via RPC
  async rpc(fn: string, params: any) {
    // Whitelist functions
    if (!ALLOWED_RPC_FUNCTIONS.includes(fn)) {
      throw new Error('Unauthorized RPC function');
    }
    // Validate params
    this.validateParams(fn, params);
    // Execute
    return this.supabase.rpc(fn, params);
  }
}
```

═══════════════════════════════════════════════════════════════
🎯 PARTIE 8 : LOGGING & MONITORING
═══════════════════════════════════════════════════════════════

## A. Security Audit Logger
Crée `lib/security/auditLogger.ts`

Log TOUS événements sécurité :
```typescript
type SecurityEvent = 
  | 'LOGIN_SUCCESS'
  | 'LOGIN_FAILED'
  | 'LOGOUT'
  | 'PASSWORD_CHANGE'
  | 'SUSPICIOUS_ACTIVITY'
  | 'UNAUTHORIZED_ACCESS'
  | 'DATA_BREACH_ATTEMPT'
  | 'INJECTION_ATTEMPT'
  | 'RATE_LIMIT_EXCEEDED'
  | 'INTEGRITY_CHECK_FAILED';

class AuditLogger {
  async log(event: SecurityEvent, context: AuditContext) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      event,
      userId: context.userId,
      ip: context.ip,
      device: context.device,
      location: context.location,
      severity: this.getSeverity(event),
      details: context.details,
    };
    
    // Store securely
    await this.storeLog(logEntry);
    
    // Alert if critical
    if (logEntry.severity === 'CRITICAL') {
      await this.alertAdmin(logEntry);
    }
  }
}
```

## B. Anomaly Detection
Crée `lib/security/anomalyDetection.ts`

Détecte comportements anormaux :
- Login depuis nouvelle localisation
- Pic soudain de requêtes
- Accès à données inhabituelles
- Pattern de scraping
- Credential stuffing attempts

Machine Learning basique :
- Baseline comportement normal
- Déviations statistiques
- Score de risque 0-100