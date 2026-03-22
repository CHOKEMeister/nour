---
description: 
---

═══════════════════════════════════════════════════════════════
🎯 PARTIE 9 : COMPLIANCE & PRIVACY
═══════════════════════════════════════════════════════════════

## A. RGPD Compliance
Crée `lib/security/gdpr.ts`

Implémente :
1. **Right to Access**
   - Export toutes données user (JSON/PDF)
   - Historique complet

2. **Right to Erasure**
   - Delete account complet
   - Anonymize chat messages (garde historique)
   - Cascade delete relations

3. **Right to Portability**
   - Export format standard (JSON)
   - Import compatible

4. **Consent Management**
   - Tracking consent
   - Analytics consent
   - Marketing consent
   - Granular controls
```typescript
async function deleteUserData(userId: string) {
  // 1. Backup for compliance (30 days)
  await backupUserData(userId);
  
  // 2. Delete from all tables
  await Promise.all([
    supabase.from('prayers').delete().eq('user_id', userId),
    supabase.from('duas').delete().eq('user_id', userId),
    supabase.from('profiles').delete().eq('id', userId),
    // ... autres tables
  ]);
  
  // 3. Anonymize chat (keep messages but remove identity)
  await supabase.from('chat_messages')
    .update({ user_id: 'DELETED_USER', content: '[Message supprimé]' })
    .eq('user_id', userId);
  
  // 4. Revoke all sessions
  await revokeAllSessions(userId);
  
  // 5. Audit log
  await auditLogger.log('USER_DELETED', { userId });
}
```

## B. Data Retention Policy
Crée `lib/security/retention.ts`

Auto-delete selon règles :
- Logs : 90 jours
- Audit trail : 1 an
- Deleted accounts backup : 30 jours
- Anonymous analytics : 2 ans

═══════════════════════════════════════════════════════════════
🎯 PARTIE 10 : SECURITY TESTING
═══════════════════════════════════════════════════════════════

## A. Security Test Suite
Crée `__tests__/security/`

Tests :
1. `auth.security.test.ts` - Brute force, session hijacking
2. `injection.security.test.ts` - SQL, XSS, Command injection
3. `encryption.security.test.ts` - Validate encryption strength
4. `network.security.test.ts` - MITM, cert pinning
5. `storage.security.test.ts` - Secure storage validation
```typescript
describe('Authentication Security', () => {
  test('should lock account after 5 failed attempts', async () => {
    for (let i = 0; i < 5; i++) {
      await authService.login('user@test.com', 'wrong_password');
    }
    
    const result = await authService.login('user@test.com', 'correct_password');
    expect(result.error).toBe('ACCOUNT_LOCKED');
  });
  
  test('should reject weak passwords', async () => {
    const weakPasswords = ['12345678', 'password', 'azerty'];
    
    for (const pwd of weakPasswords) {
      const result = await authService.signup('user@test.com', pwd);
      expect(result.error).toBe('WEAK_PASSWORD');
    }
  });
});
```

## B. Penetration Testing Checklist
Crée `docs/security/pentest-checklist.md`

Checklist OWASP Mobile Top 10 :
- [ ] M1: Improper Platform Usage
- [ ] M2: Insecure Data Storage
- [ ] M3: Insecure Communication
- [ ] M4: Insecure Authentication
- [ ] M5: Insufficient Cryptography
- [ ] M6: Insecure Authorization
- [ ] M7: Client Code Quality
- [ ] M8: Code Tampering
- [ ] M9: Reverse Engineering
- [ ] M10: Extraneous Functionality

═══════════════════════════════════════════════════════════════
🎯 PARTIE 11 : INCIDENT RESPONSE
═══════════════════════════════════════════════════════════════

## A. Incident Response Plan
Crée `lib/security/incidentResponse.ts`

Workflow automatique si breach détecté :
```typescript
async function handleSecurityIncident(incident: SecurityIncident) {
  // 1. Assess severity
  const severity = assessSeverity(incident);
  
  // 2. Containment
  if (severity >= SeverityLevel.HIGH) {
    await containThreat(incident);
    // - Revoke compromised tokens
    // - Block suspicious IPs
    // - Disable affected features
  }
  
  // 3. Notification
  await notifyStakeholders(incident, severity);
  // - Admin alert
  // - User notification si impact
  // - Authorities si requis (CNIL)
  
  // 4. Investigation
  await investigateIncident(incident);
  // - Collect logs
  // - Analyze attack vector
  // - Identify affected users
  
  // 5. Recovery
  await recoverFromIncident(incident);
  // - Restore secure state
  // - Patch vulnerability
  // - Reset compromised credentials
  
  // 6. Post-mortem
  await createIncidentReport(incident);
}
```

## B. Security Alerts UI
Crée `components/security/SecurityAlert.tsx`

Composant pour alertes utilisateur :
- "Connexion depuis nouveau device"
- "Tentative accès suspecte détectée"
- "Changez votre mot de passe"
- "Activez 2FA pour plus de sécurité"

═══════════════════════════════════════════════════════════════
🎯 PARTIE 12 : DOCUMENTATION SÉCURITÉ
═══════════════════════════════════════════════════════════════

## A. Security Documentation
Crée `docs/security/README.md`

Documentation complète :
1. Architecture sécurité overview
2. Threat model
3. Security controls implemented
4. Encryption details
5. Authentication flow
6. Authorization model
7. Incident response procedures
8. Security testing results
9. Compliance certifications

## B. Developer Security Guidelines
Crée `docs/security/DEVELOPER_GUIDE.md`

Best practices pour devs :
- Secure coding checklist
- Code review security focus
- Common vulnerabilities to avoid
- How to use security utilities
- Testing security features

═══════════════════════════════════════════════════════════════
📦 DÉPENDANCES NPM SÉCURITÉ
═══════════════════════════════════════════════════════════════
```json
{
  "dependencies": {
    "expo-secure-store": "^12.x",
    "expo-local-authentication": "^13.x",
    "crypto-js": "^4.x",
    "bcrypt": "^5.x",
    "helmet": "^7.x",
    "rate-limiter-flexible": "^4.x",
    "owasp-password-strength-test": "^1.x",
    "dompurify": "^3.x",
    "express-rate-limit": "^7.x",
    "joi": "^17.x",
    "jsonwebtoken": "^9.x",
    "otplib": "^12.x"
  },
  "devDependencies": {
    "eslint-plugin-security": "^2.x",
    "@types/crypto-js": "^4.x"
  }
}
```

═══════════════════════════════════════════════════════════════
✅ CHECKLIST SÉCURITÉ FINALE
═══════════════════════════════════════════════════════════════

Avant production, valide :

**Authentication & Authorization**
□ Password hashing (bcrypt 10+ rounds)
□ 2FA/MFA implemented
□ Session management secure
□ Biometric auth optional
□ Rate limiting login
□ Account lockout policy
□ JWT short-lived (<15min)
□ Refresh token rotation

**Data Protection**
□ Encryption at rest (AES-256)
□ Encryption in transit (TLS 1.3)
□ Secure storage (Keychain/Keystore)
□ Field-level encryption DB
□ File encryption
□ E2E encryption chat
□ Data masking logs
□ GDPR compliance tools

**Network Security**
□ Certificate pinning
□ Request signing
□ HTTPS only
□ No HTTP fallback
□ Proxy detection
□ MITM detection
□ API rate limiting
□ Timeout configs

**Code Security**
□ Input sanitization
□ SQL injection prevention
□ XSS prevention
□ CSRF protection
□ Code obfuscation
□ Anti-tampering
□ Root/jailbreak detection
□ Debugger detection

**Monitoring & Response**
□ Audit logging
□ Anomaly detection
□ Security alerts
□ Incident response plan
□ Admin notifications
□ User notifications
□ Breach procedures

**Compliance**
□ RGPD data export
□ RGPD data deletion
□ Consent management
□ Data retention policy
□ Privacy policy
□ Terms of service
□ Cookie policy

**Testing**
□ Security unit tests
□ Penetration testing
□ OWASP Top 10 validated
□ Static code analysis
□ Dependency scanning
□ Regular security audits

═══════════════════════════════════════════════════════════════
🎯 FORMAT RÉPONSE ATTENDU
═══════════════════════════════════════════════════════════════

Pour CHAQUE fichier :
```typescript
// path/to/file.ts
/**
 * @description [Explication sécurité implémentée]
 * @security [Niveau: CRITICAL/HIGH/MEDIUM/LOW]
 * @threats [Liste menaces couvertes]
 * @dependencies [npm packages requis]
 */

[CODE COMPLET - PRODUCTION-READY]
```

═══════════════════════════════════════════════════════════════
⚠️ CONTRAINTES CRITIQUES
═══════════════════════════════════════════════════════════════

1. **ZÉRO PLACEHOLDER** - Code complet et fonctionnel
2. **TypeScript STRICT** - Pas d'any, tous types explicites
3. **Error Handling EXHAUSTIF** - Try/catch partout
4. **Logging SÉCURISÉ** - Aucune donnée sensible dans logs
5. **Comments EN FRANÇAIS** - Pour logique complexe
6. **Tests INCLUS** - Au moins un test par fonction critique
7. **Documentation COMPLÈTE** - Chaque fonction documentée

═══════════════════════════════════════════════════════════════

COMMENCE PAR :
1. Security configuration & types
2. Secure storage implementation
3. API client sécurisé
4. Auth security layer
5. Continue avec les autres parties dans l'ordre

FOURNIS CODE COMPLET POUR CHAQUE FICHIER LISTÉ.

GO ! 🔐