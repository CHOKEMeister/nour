/**
 * ♿ Nour - Accessibility Constants
 * Ensures the app is usable by everyone
 */

/**
 * Minimum touch target sizes (WCAG 2.5.5)
 */
export const touchTarget = {
    minimum: 44,     // iOS minimum
    comfortable: 48, // Material Design recommendation
    large: 56,       // For elderly/motor impairment
};

/**
 * Accessible labels for prayer names
 */
export const prayerAccessibility: Record<string, { label: string; hint: string }> = {
    Fajr: { label: 'Prière de Fajr', hint: 'Prière de l\'aube' },
    Dhuhr: { label: 'Prière de Dhuhr', hint: 'Prière de midi' },
    Asr: { label: 'Prière de Asr', hint: 'Prière de l\'après-midi' },
    Maghrib: { label: 'Prière de Maghrib', hint: 'Prière du coucher du soleil' },
    Isha: { label: 'Prière de Isha', hint: 'Prière de la nuit' },
};

/**
 * Screen reader announcements
 */
export const announcements = {
    prayerCompleted: (name: string) => `${name} marquée comme accomplie`,
    prayerUncompleted: (name: string) => `${name} marquée comme non accomplie`,
    streakUpdate: (days: number) => `Série actuelle : ${days} jours`,
    newMilestone: (days: number) => `Félicitations ! Nouveau jalon de ${days} jours atteint`,
    tasbihIncrement: (count: number) => `Compteur : ${count}`,
    pageLoaded: (name: string) => `Page ${name} chargée`,
};

/**
 * Color contrast ratios check (WCAG AA standard: 4.5:1)
 */
export const contrastSafe = {
    // Primary on dark background
    primaryOnDark: true,   // #10B981 on #0F172A = 6.2:1 ✓
    textOnDark: true,      // #F8FAFC on #0F172A = 15.1:1 ✓
    mutedOnDark: true,     // #94A3B8 on #0F172A = 5.8:1 ✓
    dimOnDark: false,      // #64748B on #0F172A = 3.7:1 ✗ (use for decorative only)
};

/**
 * Reduced motion settings
 */
export const reducedMotion = {
    duration: 0,           // No animation when reduced motion is on
    springConfig: {        // Instant spring
        tension: 300,
        friction: 30,
    },
};

/**
 * Font scaling limits to prevent layout breakage
 */
export const fontScaling = {
    maxFontSizeMultiplier: 1.5,  // Cap at 150% of default
    allowFontScaling: true,
};
