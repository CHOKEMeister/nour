// Quran.com API Service
// API Documentation: https://api-docs.quran.com/

const QURAN_API_BASE = 'https://api.quran.com/api/v4';

export interface Verse {
    id: number;
    verse_number: number;
    verse_key: string;
    text_uthmani: string; // Arabic text
    translations?: Translation[];
}

export interface Translation {
    id: number;
    resource_id: number;
    text: string;
}

export interface Chapter {
    id: number;
    revelation_place: string;
    revelation_order: number;
    name_simple: string;
    name_arabic: string;
    verses_count: number;
    pages: number[];
}

/**
 * Get a specific chapter (surah) info
 */
export async function getChapter(chapterId: number): Promise<Chapter | null> {
    try {
        const response = await fetch(`${QURAN_API_BASE}/chapters/${chapterId}`);
        const data = await response.json();
        return data.chapter;
    } catch (error) {
        console.error('Error fetching chapter:', error);
        return null;
    }
}

/**
 * Get verses for a chapter with French translation
 * Translation ID 131 = French (Hamidullah)
 */
export async function getVerses(chapterId: number): Promise<Verse[]> {
    try {
        // 131 = French (Hamidullah), 57 = Transliteration
        const response = await fetch(
            `${QURAN_API_BASE}/verses/by_chapter/${chapterId}?language=fr&words=false&translations=131,57&per_page=300`
        );
        const data = await response.json();
        return data.verses || [];
    } catch (error) {
        console.error('Error fetching verses:', error);
        return [];
    }
}

/**
 * Get all chapters list
 */
export async function getAllChapters(): Promise<Chapter[]> {
    try {
        const response = await fetch(`${QURAN_API_BASE}/chapters?language=fr`);
        const data = await response.json();
        return data.chapters || [];
    } catch (error) {
        console.error('Error fetching chapters:', error);
        return [];
    }
}

/**
 * Get audio URL for a chapter
 * Reciter: Abdul Basit (default, ID 7)
 */
export function getChapterAudioUrl(chapterId: number, reciterId: number = 7): string {
    // Using everyayah.com for reliable audio hosting
    return `https://cdn.islamic.network/quran/audio-surah/${reciterId}/${chapterId}.mp3`;
}

/**
 * Get verse audio URL
 */
export function getVerseAudioUrl(verseKey: string, reciterId: number = 7): string {
    // verse_key format: "1:1" for chapter 1, verse 1
    const [chapter, verse] = verseKey.split(':');
    const paddedChapter = chapter.padStart(3, '0');
    const paddedVerse = verse.padStart(3, '0');
    return `https://cdn.islamic.network/quran/audio/${reciterId}/${paddedChapter}${paddedVerse}.mp3`;
}

/**
 * Available reciters
 */
export const RECITERS = [
    { id: 7, name: 'Mishary Rashid Alafasy', language: 'ar' },
    { id: 2, name: 'Abdul Basit', language: 'ar' },
    { id: 5, name: 'Saad Al-Ghamdi', language: 'ar' },
    { id: 11, name: 'Mahmoud Khalil Al-Hussary', language: 'ar' },
];
