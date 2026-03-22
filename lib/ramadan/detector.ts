/**
 * 🌙 Nour - Détecteur Automatique du Mode Ramadan
 * Calcule approximativement les dates du Ramadan via le calendrier Hijri
 * et active un thème spécial et des fonctionnalités adaptées.
 */

// Approximate Hijri calendar calculation
function gregorianToHijri(gYear: number, gMonth: number, gDay: number): { year: number; month: number; day: number } {
    // Julian Day Number calculation
    const a = Math.floor((14 - gMonth) / 12);
    const y = gYear + 4800 - a;
    const m = gMonth + 12 * a - 3;
    const jdn = gDay + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

    // Hijri calculation (Kuwaiti algorithm)
    const l = jdn - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hMonth = Math.floor((24 * l3) / 709);
    const hDay = l3 - Math.floor((709 * hMonth) / 24);
    const hYear = 30 * n + j - 30;

    return { year: hYear, month: hMonth, day: hDay };
}

export interface RamadanInfo {
    isRamadan: boolean;
    daysRemaining: number; // 0 if currently Ramadan, otherwise days until next
    currentDay: number; // Day of Ramadan (1-30), 0 if not Ramadan
    totalDays: number; // 29 or 30
}

/**
 * Check if today is during Ramadan and return relevant info
 */
export function getRamadanInfo(): RamadanInfo {
    const now = new Date();
    const hijri = gregorianToHijri(now.getFullYear(), now.getMonth() + 1, now.getDate());

    // Ramadan is the 9th month in Hijri calendar
    const isRamadan = hijri.month === 9;

    if (isRamadan) {
        return {
            isRamadan: true,
            daysRemaining: 0,
            currentDay: hijri.day,
            totalDays: 30, // approximate
        };
    }

    // Calculate approximate days until next Ramadan
    let daysUntil = 0;
    if (hijri.month < 9) {
        // Before Ramadan this year - approximate
        const monthsLeft = 9 - hijri.month;
        daysUntil = monthsLeft * 29.5 - hijri.day;
    } else {
        // After Ramadan - until next year's Ramadan
        const monthsLeft = 12 - hijri.month + 9;
        daysUntil = monthsLeft * 29.5 - hijri.day;
    }

    return {
        isRamadan: false,
        daysRemaining: Math.round(Math.max(0, daysUntil)),
        currentDay: 0,
        totalDays: 30,
    };
}

/**
 * Get Ramadan-specific theme colors
 */
export const ramadanTheme = {
    primary: '#8B5CF6',       // Violet
    primaryLight: '#A78BFA',
    primaryDark: '#7C3AED',
    primaryBg: 'rgba(139, 92, 246, 0.1)',
    primaryBorder: 'rgba(139, 92, 246, 0.3)',
    gradient: ['#1E1040', '#0F172A'] as [string, string],
    accent: '#F59E0B',        // Gold
    accentBg: 'rgba(245, 158, 11, 0.1)',
};

/**
 * Get fasting-specific messages based on time of day
 */
export function getFastingMessage(): string {
    const hour = new Date().getHours();

    if (hour >= 3 && hour < 5) {
        return '🌙 Suhoor time — Eat well and make dua before Fajr';
    }
    if (hour >= 5 && hour < 12) {
        return '☀️ Que votre jeûne soit accepté — Gardez patience et gratitude';
    }
    if (hour >= 12 && hour < 15) {
        return '🤲 Mi-journée — Profitez pour réciter du Coran';
    }
    if (hour >= 15 && hour < 17) {
        return '⏰ Le moment du dua avant l\'Iftar approche';
    }
    if (hour >= 17 && hour < 19) {
        return '🌅 Le dua du jeûneur avant l\'Iftar est exaucé !';
    }
    if (hour >= 19 && hour < 21) {
        return '🌙 Iftar Mubarak ! Bon appétit et Al Hamdoulilah';
    }
    return '⭐ Profitez des nuits bénies du Ramadan — Tarawih & Dhikr';
}

/**
 * Special Ramadan daily challenges
 */
export const RAMADAN_CHALLENGES = [
    { day: 1, title: 'Intention pure', description: 'Renouvelez votre intention de jeûne pour Allah', icon: '🤲' },
    { day: 2, title: 'Coran quotidien', description: 'Lisez 1 Juz du Coran', icon: '📖' },
    { day: 3, title: 'Sadaqa', description: 'Faites une aumône, même petite', icon: '🤝' },
    { day: 5, title: 'Pardon', description: 'Pardonnez à quelqu\'un qui vous a blessé', icon: '💚' },
    { day: 7, title: 'Famille', description: 'Partagez un Iftar en famille', icon: '👨‍👩‍👧‍👦' },
    { day: 10, title: '10 jours !', description: 'Vous avez complété le premier tiers. MashaAllah !', icon: '🎉' },
    { day: 15, title: 'Mi-Ramadan', description: 'Faites un bilan spirituel de mi-parcours', icon: '📝' },
    { day: 20, title: 'Les 10 dernières nuits', description: 'Intensifiez vos adorations pour Laylat al-Qadr', icon: '🌟' },
    { day: 21, title: 'Itikaaf', description: 'Consacrez du temps à la méditation et au Dhikr', icon: '🕌' },
    { day: 25, title: 'Générosité', description: 'Préparez votre Zakat al-Fitr', icon: '💝' },
    { day: 27, title: 'Laylat al-Qadr', description: 'La Nuit du Destin — Priez intensément cette nuit', icon: '✨' },
    { day: 29, title: 'Gratitude', description: 'Remerciez Allah pour ce mois béni', icon: '🤲' },
    { day: 30, title: 'Eid Mubarak !', description: 'Eid Mubarak ! Continuez vos bonnes habitudes', icon: '🎊' },
];
