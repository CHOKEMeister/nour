// File: components/SharedVerseMessage.tsx

import React from 'react';
import { QURAN_DATA } from '../data/quran-data';
import { SURAHS } from '../constants';

interface SharedVerseMessageProps {
    surahId: number;
    ayah: number;
}

const SharedVerseMessage: React.FC<SharedVerseMessageProps> = ({ surahId, ayah }) => {
    const verse = QURAN_DATA.find(v => v.surah === surahId && v.ayah === ayah);
    const surahInfo = SURAHS.find(s => s.id === surahId);

    if (!verse || !surahInfo) {
        return <div className="italic text-sm opacity-80">[Verset non trouvé]</div>;
    }

    return (
        <div className="space-y-2 border-l-4 border-teal-400 pl-3">
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Verset partagé</p>
            <p className="font-bold">{surahInfo.name} ({surahInfo.id}:{verse.ayah})</p>
            <p className="font-medium opacity-90">{verse.french}</p>
            <p className="text-right font-serif text-lg" dir="rtl">{verse.arabic}</p>
        </div>
    );
};

export default SharedVerseMessage;
