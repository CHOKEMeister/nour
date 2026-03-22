/**
 * 📅 Utilitaires pour le Calendrier Hijri (Islamique)
 * Conversion entre calendrier Grégorien et Hijri
 */

export interface HijriDate {
    year: number;
    month: number;
    day: number;
    monthName: string;
    monthNameArabic: string;
}

export interface IslamicEvent {
    id: string;
    name: string;
    nameArabic: string;
    hijriMonth: number;
    hijriDay: number;
    description: string;
    type: 'fasting' | 'celebration' | 'sacred' | 'recommended';
    icon: string;
}

// Noms des mois Hijri
export const HIJRI_MONTHS = [
    { id: 1, name: 'Muharram', arabic: 'مُحَرَّم' },
    { id: 2, name: 'Safar', arabic: 'صَفَر' },
    { id: 3, name: "Rabi' al-Awwal", arabic: 'رَبِيع الأَوَّل' },
    { id: 4, name: "Rabi' al-Thani", arabic: 'رَبِيع الثَّانِي' },
    { id: 5, name: 'Jumada al-Awwal', arabic: 'جُمَادَى الأُولَى' },
    { id: 6, name: 'Jumada al-Thani', arabic: 'جُمَادَى الآخِرَة' },
    { id: 7, name: 'Rajab', arabic: 'رَجَب' },
    { id: 8, name: "Sha'ban", arabic: 'شَعْبَان' },
    { id: 9, name: 'Ramadan', arabic: 'رَمَضَان' },
    { id: 10, name: 'Shawwal', arabic: 'شَوَّال' },
    { id: 11, name: "Dhul Qi'dah", arabic: 'ذُو القَعْدَة' },
    { id: 12, name: 'Dhul Hijjah', arabic: 'ذُو الحِجَّة' },
];

// Événements islamiques importants
export const ISLAMIC_EVENTS: IslamicEvent[] = [
    // Muharram
    {
        id: 'new_year',
        name: 'Nouvel An Islamique',
        nameArabic: 'رأس السنة الهجرية',
        hijriMonth: 1,
        hijriDay: 1,
        description: 'Premier jour du calendrier islamique',
        type: 'celebration',
        icon: '🌙',
    },
    {
        id: 'ashura',
        name: 'Jour d\'Achoura',
        nameArabic: 'يوم عاشوراء',
        hijriMonth: 1,
        hijriDay: 10,
        description: 'Jour de jeûne recommandé (9-10 ou 10-11 Muharram)',
        type: 'fasting',
        icon: '🤲',
    },
    // Rabi al-Awwal
    {
        id: 'mawlid',
        name: 'Mawlid an-Nabi',
        nameArabic: 'المولد النبوي',
        hijriMonth: 3,
        hijriDay: 12,
        description: 'Anniversaire du Prophète Muhammad ﷺ',
        type: 'celebration',
        icon: '✨',
    },
    // Rajab
    {
        id: 'isra_miraj',
        name: 'Isra et Miraj',
        nameArabic: 'الإسراء والمعراج',
        hijriMonth: 7,
        hijriDay: 27,
        description: 'Voyage nocturne et ascension du Prophète ﷺ',
        type: 'sacred',
        icon: '🌌',
    },
    // Sha'ban
    {
        id: 'mid_shaban',
        name: 'Nuit du 15 Chaabane',
        nameArabic: 'ليلة النصف من شعبان',
        hijriMonth: 8,
        hijriDay: 15,
        description: 'Nuit de prière et repentance',
        type: 'sacred',
        icon: '🌕',
    },
    // Ramadan
    {
        id: 'ramadan_start',
        name: 'Début du Ramadan',
        nameArabic: 'بداية رمضان',
        hijriMonth: 9,
        hijriDay: 1,
        description: 'Premier jour du mois béni du jeûne',
        type: 'fasting',
        icon: '🌙',
    },
    {
        id: 'laylat_qadr',
        name: 'Laylat al-Qadr',
        nameArabic: 'ليلة القدر',
        hijriMonth: 9,
        hijriDay: 27,
        description: 'La Nuit du Destin - meilleure que mille mois',
        type: 'sacred',
        icon: '⭐',
    },
    // Shawwal
    {
        id: 'eid_fitr',
        name: 'Aïd al-Fitr',
        nameArabic: 'عيد الفطر',
        hijriMonth: 10,
        hijriDay: 1,
        description: 'Fête de la rupture du jeûne',
        type: 'celebration',
        icon: '🎉',
    },
    // Dhul Hijjah
    {
        id: 'day_arafat',
        name: 'Jour d\'Arafat',
        nameArabic: 'يوم عرفة',
        hijriMonth: 12,
        hijriDay: 9,
        description: 'Jour de jeûne recommandé - veille de l\'Aïd',
        type: 'fasting',
        icon: '🕋',
    },
    {
        id: 'eid_adha',
        name: 'Aïd al-Adha',
        nameArabic: 'عيد الأضحى',
        hijriMonth: 12,
        hijriDay: 10,
        description: 'Fête du sacrifice',
        type: 'celebration',
        icon: '🐑',
    },
];

// Jours blancs (jeûne recommandé)
export const WHITE_DAYS = [13, 14, 15];

// Jours de jeûne recommandés
export const RECOMMENDED_FASTING_DAYS = {
    monday: true,
    thursday: true,
};

/**
 * Convertit une date grégorienne en date Hijri
 * Algorithme de conversion basé sur l'algorithme de Kuwaiti
 */
export function gregorianToHijri(gDate: Date): HijriDate {
    const jd = gregorianToJulianDay(gDate);
    return julianDayToHijri(jd);
}

/**
 * Convertit une date grégorienne en jour julien
 */
function gregorianToJulianDay(gDate: Date): number {
    const year = gDate.getFullYear();
    const month = gDate.getMonth() + 1;
    const day = gDate.getDate();

    let a = Math.floor((14 - month) / 12);
    let y = year + 4800 - a;
    let m = month + 12 * a - 3;

    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

/**
 * Convertit un jour julien en date Hijri
 */
function julianDayToHijri(jd: number): HijriDate {
    const l = Math.floor(jd - 1948440 + 10632);
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const month = Math.floor((24 * l3) / 709);
    const day = l3 - Math.floor((709 * month) / 24);
    const year = 30 * n + j - 30;

    const monthInfo = HIJRI_MONTHS[month - 1];

    return {
        year,
        month,
        day,
        monthName: monthInfo?.name || '',
        monthNameArabic: monthInfo?.arabic || '',
    };
}

/**
 * Vérifie si c'est un jour blanc (13, 14, 15 du mois)
 */
export function isWhiteDay(hijriDay: number): boolean {
    return WHITE_DAYS.includes(hijriDay);
}

/**
 * Vérifie si c'est un jour de jeûne recommandé (lundi ou jeudi)
 */
export function isRecommendedFastingDay(date: Date): boolean {
    const dayOfWeek = date.getDay();
    return dayOfWeek === 1 || dayOfWeek === 4; // 1 = Monday, 4 = Thursday
}

/**
 * Obtient les événements islamiques pour une date donnée
 */
export function getEventsForDate(hijriDate: HijriDate): IslamicEvent[] {
    return ISLAMIC_EVENTS.filter(
        event => event.hijriMonth === hijriDate.month && event.hijriDay === hijriDate.day
    );
}

/**
 * Obtient les événements à venir dans les X prochains jours
 */
export function getUpcomingEvents(days: number = 30): { event: IslamicEvent; daysUntil: number; date: Date }[] {
    const today = new Date();
    const upcoming: { event: IslamicEvent; daysUntil: number; date: Date }[] = [];

    for (let i = 0; i <= days; i++) {
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + i);
        const hijri = gregorianToHijri(futureDate);
        const events = getEventsForDate(hijri);

        events.forEach(event => {
            upcoming.push({
                event,
                daysUntil: i,
                date: futureDate,
            });
        });
    }

    return upcoming;
}

/**
 * Vérifie si on est actuellement dans le Ramadan
 */
export function isRamadan(): boolean {
    const today = gregorianToHijri(new Date());
    return today.month === 9;
}

/**
 * Calcule le nombre de jours jusqu'au prochain Ramadan
 */
export function daysUntilRamadan(): number {
    const today = new Date();
    let daysCount = 0;

    for (let i = 0; i <= 400; i++) { // Max ~13 months
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + i);
        const hijri = gregorianToHijri(futureDate);

        if (hijri.month === 9 && hijri.day === 1) {
            return i;
        }
        daysCount = i;
    }

    return daysCount;
}

/**
 * Formate une date Hijri pour l'affichage
 */
export function formatHijriDate(hijri: HijriDate, style: 'short' | 'long' = 'long'): string {
    if (style === 'short') {
        return `${hijri.day} ${hijri.monthName.substring(0, 3)} ${hijri.year}`;
    }
    return `${hijri.day} ${hijri.monthName} ${hijri.year} H`;
}
