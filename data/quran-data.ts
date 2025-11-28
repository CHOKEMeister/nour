
// data/quran-data.ts
export interface Ayah {
    id: number;
    surah: number;
    ayah: number;
    arabic: string;
    phonetic: string;
    french: string;
}

// NOTE: Data is now fetched dynamically from the API in SurahDetailView.
// This array is kept empty to avoid TypeScript errors in other files if they import QURAN_DATA directly,
// but logic should be updated to use API or local contexts.
export const QURAN_DATA: Ayah[] = [];
