// data/reciters.ts

// FIX: Changed import path to be explicit.
import { Reciter } from '../types.ts';

const pad = (num: number, size: number) => ('000' + num).slice(size * -1);

export const RECITERS: Reciter[] = [
    {
        id: 'Alafasy_128kbps',
        name: 'Mishary Rashid Al-Alafasy',
    },
    {
        id: 'Abdul_Basit_Murattal_128kbps',
        name: 'AbdulBaset AbdulSamad',
        style: 'Murattal',
    },
    {
        id: 'Abdurrahmaan_As-Sudais_192kbps',
        name: 'Abdur-Rahman as-Sudais',
    },
    {
        id: 'Saood_ash-Shuraym_128kbps',
        name: 'Saud Al-Shuraim',
    },
    {
        id: 'Maher_AlMuaiqly_128kbps',
        name: 'Maher Al-Muaiqly',
    },
    {
        id: 'Yasser_Ad-Dussary_128kbps',
        name: 'Yasser Al-Dosari',
    },
    {
        id: 'Saad_Al-Ghamdi_128kbps',
        name: 'Saad Al-Ghamdi',
    },
    {
        id: 'Husary_128kbps',
        name: 'Mahmoud Khalil Al-Husary',
        style: 'Murattal',
    },
    {
        id: 'Minshawy_Murattal_128kbps',
        name: 'Mohamed Siddiq El-Minshawi',
        style: 'Murattal',
    },
    {
        id: 'Ali_Jaber_64kbps',
        name: 'Ali Jaber',
    },
    {
        id: 'Ahmed_Neana_128kbps',
        name: 'Ahmed Naina',
    }
];

export const getAyahAudioUrl = (reciterId: string, surahId: number, ayahNumber: number): string => {
    const reciter = RECITERS.find(r => r.id === reciterId);
    if (!reciter) return '';

    const paddedSurah = pad(surahId, 3);
    const paddedAyah = pad(ayahNumber, 3);
    
    return `https://everyayah.com/data/${reciterId}/${paddedSurah}${paddedAyah}.mp3`;
};
