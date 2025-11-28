// A simplified implementation of the Gregorian to Hijri converter.
// This is an approximation and may have slight inaccuracies.

const HIJRI_EPOCH = 1948439.5; // Julian day of 1 Muharram 1 AH

export const HIJRI_MONTHS = [
    "Mouharram", "Safar", "Rabi' al-awwal", "Rabi' al-thani",
    "Joumada al-oula", "Joumada al-thani", "Rajab", "Cha'ban",
    "Ramadan", "Chawwal", "Dhou al-qi'da", "Dhou al-hijja"
];

function getJulianDay(date: Date): number {
    let year = date.getUTCFullYear();
    let month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    
    if (month <= 2) {
        year -= 1;
        month += 12;
    }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

export function gregorianToHijri(date: Date): { year: number, month: number, day: number, monthName: string } {
    const jd = getJulianDay(date);
    const l = jd - HIJRI_EPOCH;
    const n = Math.floor((l + 0.5) / 29.530588853);
    const year = Math.floor(n / 12) + 1;
    const month = (n % 12) + 1;
    const i = (year - 1) * 12 + month -1;
    const jd0 = i * 29.530588853 + HIJRI_EPOCH;
    const day = Math.round(jd - jd0) +1;

    return {
        year,
        month,
        day,
        monthName: HIJRI_MONTHS[month - 1]
    };
}

export function getHijriMonthName(month: number): string {
    return HIJRI_MONTHS[month - 1];
}

function isHijriLeapYear(year: number): boolean {
    return (11 * year + 14) % 30 < 11;
}

export function getDaysInHijriMonth(year: number, month: number): number {
    if (month % 2 === 1) {
        return 30;
    } else if (month === 12 && isHijriLeapYear(year)) {
        return 30;
    } else {
        return 29;
    }
}

export function hijriToGregorian(hYear: number, hMonth: number, hDay: number): Date {
    const jd = Math.floor((11 * hYear + 3) / 30) + 354 * hYear + 30 * hMonth - Math.floor((hMonth - 1) / 2) + hDay + HIJRI_EPOCH - 386;
    let l = jd + 68569;
    const n = Math.floor((4 * l) / 146097);
    l = l - Math.floor((146097 * n + 3) / 4);
    const i = Math.floor((4000 * (l + 1)) / 1461001);
    l = l - Math.floor((1461 * i) / 4) + 31;
    const j = Math.floor((80 * l) / 2447);
    const day = l - Math.floor((2447 * j) / 80);
    l = Math.floor(j / 11);
    const month = j + 2 - 12 * l;
    const year = 100 * (n - 49) + i + l;
    
    return new Date(Date.UTC(year, month - 1, day));
}