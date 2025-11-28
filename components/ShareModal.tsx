
// File: components/ShareModal.tsx

import React, { useState } from 'react';
// FIX: Changed import path to be explicit.
import { useData } from '../context/DataContext.tsx';
import { SURAHS } from '../constants';
import { QURAN_DATA } from '../data/quran-data';
import { DUA_THEMES, DUAS } from '../data/dua-data';
import { Ayah } from '../data/quran-data';

const ShareModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { sendMessage } = useData();
    const [activeTab, setActiveTab] = useState<'verse' | 'dua'>('verse');
    const [selectedSurahId, setSelectedSurahId] = useState<number>(1);
    
    const surahAyahs = QURAN_DATA.filter(a => a.surah === selectedSurahId);

    const handleShareVerse = (ayah: Ayah) => {
        sendMessage({ type: 'shared_verse', surahId: ayah.surah, ayah: ayah.ayah });
        onClose();
    };

    const handleShareDua = (duaId: number) => {
        sendMessage({ type: 'shared_dua', duaId });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-[rgb(var(--color-bg-card))] rounded-xl shadow-lg w-full max-w-lg h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-4 border-b border-[rgb(var(--color-border))]">
                    <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Partager dans le chat</h3>
                </div>
                <div className="flex border-b border-[rgb(var(--color-border))]">
                    <button onClick={() => setActiveTab('verse')} className={`flex-1 p-3 font-semibold ${activeTab === 'verse' ? 'text-[rgb(var(--color-primary))] border-b-2 border-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Verset du Coran</button>
                    <button onClick={() => setActiveTab('dua')} className={`flex-1 p-3 font-semibold ${activeTab === 'dua' ? 'text-[rgb(var(--color-primary))] border-b-2 border-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Dua</button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    {activeTab === 'verse' && (
                        <div className="space-y-4">
                            <select
                                value={selectedSurahId}
                                onChange={e => setSelectedSurahId(Number(e.target.value))}
                                className="w-full px-4 py-2 rounded-md bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] border border-[rgb(var(--color-border))] focus:ring-[rgb(var(--color-primary))] focus:border-[rgb(var(--color-primary))]"
                            >
                                {SURAHS.map(surah => (
                                    <option key={surah.id} value={surah.id}>{surah.id}. {surah.name}</option>
                                ))}
                            </select>
                            <ul className="space-y-2">
                                {surahAyahs.map(ayah => (
                                    <li key={ayah.id} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-lg">
                                        <p className="text-sm text-[rgb(var(--color-text-muted))]"><strong>{ayah.ayah}:</strong> {ayah.french}</p>
                                        <div className="text-right mt-2">
                                            <button onClick={() => handleShareVerse(ayah)} className="px-3 py-1 text-xs font-semibold rounded-md bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] hover:bg-[rgb(var(--color-primary-focus))] transition">Partager</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {activeTab === 'dua' && (
                        <div className="space-y-4">
                            {DUA_THEMES.map(theme => (
                                <div key={theme.id}>
                                    <h4 className="font-bold text-[rgb(var(--color-text-base))] mb-2">{theme.name}</h4>
                                    <ul className="space-y-2">
                                        {DUAS.filter(d => d.themeId === theme.id).map(dua => (
                                            <li key={dua.id} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-lg">
                                                <p className="text-sm text-[rgb(var(--color-text-muted))]">{dua.translation}</p>
                                                <div className="text-right mt-2">
                                                    <button onClick={() => handleShareDua(dua.id)} className="px-3 py-1 text-xs font-semibold rounded-md bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] hover:bg-[rgb(var(--color-primary-focus))] transition">Partager</button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-[rgb(var(--color-border))] text-right">
                    <button onClick={onClose} className="px-4 py-2 bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] text-sm font-semibold">Fermer</button>
                </div>
            </div>
        </div>
    );
};

export default ShareModal;