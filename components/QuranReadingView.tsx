
import React, { useState, useEffect, useRef } from 'react';
import { SURAHS, HIZBS } from '../constants.ts';
import type { View } from '../types';

interface QuranReadingViewProps {
    onSelectSurah: (surahId: number) => void;
    onNavigate: (view: View) => void;
}

const QuranReadingView: React.FC<QuranReadingViewProps> = ({ onSelectSurah, onNavigate }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'surah' | 'hizb'>('surah');
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Hide on scroll down (if scrolled more than 50px), show on scroll up
            if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
                setIsHeaderVisible(false);
            } else {
                setIsHeaderVisible(true);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const filteredSurahs = SURAHS.filter(surah => 
        surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        surah.arabicName.includes(searchTerm) ||
        String(surah.id).includes(searchTerm)
    );

    const filteredHizbs = HIZBS.filter(hizb => 
        String(hizb.id).includes(searchTerm) ||
        String(hizb.juz).includes(searchTerm)
    );

    return (
        <div className="max-w-4xl mx-auto pb-20 md:pb-6 min-h-screen">
            {/* En-tête Sticky Intelligent avec effet Glassmorphism sans bordure */}
            <div 
                className={`sticky top-0 z-20 px-4 pb-4 pt-6 transition-all duration-300 ease-in-out transform ${
                    isHeaderVisible 
                    ? 'translate-y-0 opacity-100' 
                    : '-translate-y-full opacity-0 pointer-events-none'
                } backdrop-blur-xl bg-[rgba(var(--color-bg-base),0.85)] shadow-sm -mx-4 mb-6`}
            >
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Lecture Libre</h2>
                        <span className="px-3 py-1 rounded-full bg-[rgb(var(--color-bg-muted))] text-xs font-bold text-[rgb(var(--color-text-muted))] border border-[rgb(var(--color-border))]">
                            {activeTab === 'surah' ? `${filteredSurahs.length} Sourates` : `${filteredHizbs.length} Hizbs`}
                        </span>
                    </div>
                    
                    {/* Onglets Modernes */}
                    <div className="flex bg-[rgb(var(--color-bg-muted))] p-1 rounded-xl mb-4 shadow-inner">
                        <button 
                            onClick={() => setActiveTab('surah')}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === 'surah' ? 'bg-[rgb(var(--color-bg-card))] shadow-md text-[rgb(var(--color-primary))] transform scale-[1.02]' : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text-base))]'}`}
                        >
                            Sourates
                        </button>
                        <button 
                            onClick={() => setActiveTab('hizb')}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === 'hizb' ? 'bg-[rgb(var(--color-bg-card))] shadow-md text-[rgb(var(--color-primary))] transform scale-[1.02]' : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text-base))]'}`}
                        >
                            Hizb (60)
                        </button>
                    </div>

                    {/* Barre de recherche intégrée */}
                    <div className="relative group">
                        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-muted))] group-focus-within:text-[rgb(var(--color-primary))] transition-colors"></i>
                        <input 
                            type="text" 
                            placeholder={activeTab === 'surah' ? "Rechercher une sourate..." : "Rechercher un Hizb (ex: 1, 60)..."}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] focus:ring-2 focus:ring-[rgb(var(--color-primary))] focus:border-transparent outline-none transition-all shadow-sm text-sm font-medium"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-3 px-1 animate-fade-in">
                {activeTab === 'surah' ? (
                    filteredSurahs.map(surah => (
                        <button 
                            key={surah.id}
                            onClick={() => onSelectSurah(surah.id)}
                            className="w-full text-left flex items-center justify-between p-4 bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]/30 group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center bg-[rgb(var(--color-bg-muted))] rounded-xl font-bold text-[rgb(var(--color-primary))] text-lg group-hover:bg-[rgb(var(--color-primary))] group-hover:text-white transition-colors">
                                    {surah.id}
                                </div>
                                <div>
                                    <p className="font-bold text-lg text-[rgb(var(--color-text-base))] mb-0.5">{surah.name}</p>
                                    <div className="flex items-center gap-3 text-xs text-[rgb(var(--color-text-muted))]">
                                        <span>{surah.ayahCount} versets</span>
                                        {surah.recommendation && (
                                            <span className="flex items-center gap-1 text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary))]/10 px-2 py-0.5 rounded-md">
                                                <i className="fa-solid fa-star fa-xs"></i> Recommandé
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <p className="font-serif text-2xl text-[rgb(var(--color-text-muted))] opacity-80 group-hover:opacity-100 transition-opacity">{surah.arabicName}</p>
                        </button>
                    ))
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filteredHizbs.map(hizb => {
                            const surah = SURAHS.find(s => s.id === hizb.surahId);
                            return (
                                <button 
                                    key={hizb.id}
                                    onClick={() => onSelectSurah(hizb.surahId)}
                                    className="text-left p-5 bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]/30 group"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] px-2 py-1 rounded-md">
                                            Juz {hizb.juz}
                                        </span>
                                        <div className="w-8 h-8 flex items-center justify-center bg-[rgb(var(--color-primary))]/10 text-[rgb(var(--color-primary))] rounded-lg font-bold group-hover:bg-[rgb(var(--color-primary))] group-hover:text-white transition-colors">
                                            {hizb.id}
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))] mb-1">Hizb {hizb.id}</h3>
                                    <p className="text-sm text-[rgb(var(--color-text-muted))] flex items-center gap-2">
                                        <i className="fa-solid fa-book-open opacity-50"></i>
                                        {surah ? surah.name : `Sourate ${hizb.surahId}`} <span className="opacity-50 text-xs">(v.{hizb.ayah})</span>
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuranReadingView;
