// Quran Audio Service - EveryAyah.com Free API
// 100% FREE - No API key required!

export interface Reciter {
    id: number;
    name: string;
    arabicName: string;
    style: string;
    subfolder: string; // For EveryAyah
}

// Popular reciters
export const RECITERS: Reciter[] = [
    {
        id: 7,
        name: 'Mishary Rashid Alafasy',
        arabicName: 'مشاري بن راشد العفاسي',
        style: 'Mujawwad (Melodic)',
        subfolder: 'Alafasy_128kbps',
    },
    {
        id: 2,
        name: 'Abdul Basit Abdul Samad',
        arabicName: 'عبد الباسط عبد الصمد',
        style: 'Mujawwad',
        subfolder: 'Abdul_Basit_Mujawwad_128kbps',
    },
    {
        id: 5,
        name: 'Saad Al-Ghamdi',
        arabicName: 'سعد الغامدي',
        style: 'Murattal (Simple)',
        subfolder: 'Ghamadi_40kbps',
    },
    {
        id: 11,
        name: 'Mahmoud Khalil Al-Hussary',
        arabicName: 'محمود خليل الحصري',
        style: 'Mujawwad',
        subfolder: 'Husary_128kbps',
    },
    {
        id: 8,
        name: 'Muhammad Siddiq Al-Minshawi',
        arabicName: 'محمد صديق المنشاوي',
        style: 'Mujawwad',
        subfolder: 'Minshawi_Mujawwad_128kbps',
    },
    {
        id: 1,
        name: 'Abdullah Basfar',
        arabicName: 'عبدالله بصفر',
        style: 'Murattal',
        subfolder: 'Abdullah_Basfar_192kbps',
    },
];

/**
 * Get Surah audio URL
 * Uses first verse of surah (can be enhanced later to play all verses)
 */
export function getSurahAudioUrl(surahNumber: number, reciterId: number = 7): string {
    const reciter = RECITERS.find(r => r.id === reciterId) || RECITERS[0];
    const paddedSurah = surahNumber.toString().padStart(3, '0');

    // Start with first verse
    return `https://www.everyayah.com/data/${reciter.subfolder}/${paddedSurah}001.mp3`;
}

/**
 * Get verse audio URL
 */
export function getVerseAudioUrl(
    surahNumber: number,
    verseNumber: number,
    reciterSubfolder: string = 'Alafasy_128kbps'
): string {
    const paddedSurah = surahNumber.toString().padStart(3, '0');
    const paddedVerse = verseNumber.toString().padStart(3, '0');
    return `https://www.everyayah.com/data/${reciterSubfolder}/${paddedSurah}${paddedVerse}.mp3`;
}

/**
 * Get all verse URLs for a surah
 */
export function getSurahVersesAudioUrls(
    surahNumber: number,
    versesCount: number,
    reciterSubfolder: string = 'Alafasy_128kbps'
): string[] {
    const urls: string[] = [];
    for (let i = 1; i <= versesCount; i++) {
        urls.push(getVerseAudioUrl(surahNumber, i, reciterSubfolder));
    }
    return urls;
}

/**
 * Get reciter by ID
 */
export function getReciterById(id: number): Reciter | undefined {
    return RECITERS.find(r => r.id === id);
}
