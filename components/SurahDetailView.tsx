
// components/SurahDetailView.tsx
import React, { useState, useRef, useEffect } from 'react';
import { SURAHS } from '../constants.ts';
import { RECITERS, getAyahAudioUrl } from '../data/reciters.ts';
import { useData } from '../context/DataContext.tsx';
import { Ayah } from '../data/quran-data.ts';
import TajwidChecker from './TajwidChecker.tsx';
import type { View } from '../types';

interface SurahDetailViewProps {
    surahId: number;
    onBack: () => void;
    onNavigate: (view: View) => void;
}

const SurahDetailView: React.FC<SurahDetailViewProps> = ({ surahId, onBack, onNavigate }) => {
    const { sendMessage, currentUser } = useData();
    const surah = SURAHS.find(s => s.id === surahId);
    
    // State for verses fetched from API
    const [ayahs, setAyahs] = useState<Ayah[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [reciterId, setReciterId] = useState(currentUser.preferredReciterId || RECITERS[0].id);
    const [playingAyah, setPlayingAyah] = useState<number | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    
    const [checkingAyah, setCheckingAyah] = useState<Ayah | null>(null);

    // Fetch Quran Data from API
    useEffect(() => {
        const fetchSurahData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // We fetch 3 editions: Arabic (Uthmani), French translation, and English Transliteration (closest reliable source for phonetics API)
                const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/editions/quran-uthmani,fr.hamidullah,en.transliteration`);
                
                if (!response.ok) {
                    throw new Error("Impossible de charger la sourate. Vérifiez votre connexion.");
                }

                const data = await response.json();
                
                // data.data[0] = Arabic
                // data.data[1] = French
                // data.data[2] = Transliteration

                const arabicAyahs = data.data[0].ayahs;
                const frenchAyahs = data.data[1].ayahs;
                const phoneticAyahs = data.data[2].ayahs;

                const mergedAyahs: Ayah[] = arabicAyahs.map((ayah: any, index: number) => ({
                    id: ayah.number, // Absolute ID
                    surah: surahId,
                    ayah: ayah.numberInSurah,
                    arabic: ayah.text,
                    french: frenchAyahs[index].text,
                    phonetic: phoneticAyahs[index].text
                }));

                setAyahs(mergedAyahs);
            } catch (err) {
                console.error(err);
                setError("Erreur de chargement. Veuillez vérifier votre connexion internet.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSurahData();
    }, [surahId]);

    // Audio Handling
    useEffect(() => {
        const audio = audioRef.current;
        const handleEnded = () => {
            if (playingAyah && playingAyah < ayahs.length) {
                setPlayingAyah(playingAyah + 1);
            } else {
                setPlayingAyah(null);
            }
        };
        audio?.addEventListener('ended', handleEnded);
        return () => audio?.removeEventListener('ended', handleEnded);
    }, [playingAyah, ayahs.length]);

    useEffect(() => {
        if (playingAyah && audioRef.current) {
            audioRef.current.src = getAyahAudioUrl(reciterId, surahId, playingAyah);
            audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        } else if (audioRef.current) {
            audioRef.current.pause();
        }
    }, [playingAyah, reciterId, surahId]);

    const handlePlayPause = (ayahNumber: number) => {
        setPlayingAyah(prev => (prev === ayahNumber ? null : ayahNumber));
    };

    const handleShareVerse = (ayah: Ayah) => {
        sendMessage({ type: 'shared_verse', surahId: ayah.surah, ayah: ayah.ayah });
        alert(`Verset ${ayah.surah}:${ayah.ayah} partagé dans le chat!`);
    };

    const handlePronounceVerse = (text: string) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'fr-FR';
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Synthèse vocale non supportée.");
        }
    };

    if (!surah) return <div>Surah not found.</div>;

    return (
        <div className="pb-20 md:pb-0 max-w-4xl mx-auto">
            {checkingAyah && (
                <TajwidChecker ayah={checkingAyah} onClose={() => setCheckingAyah(null)} onNavigate={onNavigate} />
            )}
            <audio ref={audioRef} />
            
            {/* Header Sticky - No border */}
            <div className="sticky top-16 md:top-0 z-10 bg-[rgb(var(--color-bg-base))] py-4 mb-4 shadow-sm border-none">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                        <i className="fa-solid fa-arrow-left mr-2"></i>
                        <span className="text-sm font-semibold">Toutes les sourates</span>
                    </button>
                    <select
                        value={reciterId}
                        onChange={e => setReciterId(e.target.value)}
                        className="px-3 py-1.5 text-sm rounded-md bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-base))] border border-[rgb(var(--color-border))] focus:ring-[rgb(var(--color-primary))] focus:border-[rgb(var(--color-primary))]"
                    >
                        {RECITERS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                </div>
                <div className="text-center animate-enter">
                    <h2 className="text-3xl font-bold text-[rgb(var(--color-text-base))]">{surah.name}</h2>
                    <p className="font-serif text-2xl text-[rgb(var(--color-text-muted))] mt-1">{surah.arabicName}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--color-primary))] mt-2">{surah.ayahCount} VERSETS</p>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-12 h-12 border-4 border-[rgb(var(--color-primary))] border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-[rgb(var(--color-text-muted))]">Chargement de la sourate...</p>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="text-center py-10">
                    <i className="fa-solid fa-circle-exclamation text-red-500 text-4xl mb-3"></i>
                    <p className="text-red-500">{error}</p>
                    <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] rounded-lg">Réessayer</button>
                </div>
            )}

            {/* Content */}
            {!isLoading && !error && (
                <>
                    {surah.benefits && (
                        <div className="bg-gradient-to-br from-[rgb(var(--color-bg-card))] to-[rgb(var(--color-bg-muted))] p-5 rounded-xl my-6 shadow-sm border border-[rgb(var(--color-border))] animate-fade-in">
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-star text-amber-400 mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-[rgb(var(--color-text-base))]">Bienfaits & Recommandations</h3>
                                    <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1 leading-relaxed">{surah.benefits}</p>
                                    {surah.recommendation && <p className="text-sm text-[rgb(var(--color-primary))] mt-2 font-medium"><i className="fa-solid fa-clock mr-1"></i> {surah.recommendation}</p>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bismillah handling: Surah 1 has it as verse 1, Surah 9 has none. Others have it implied. */}
                    {surahId !== 1 && surahId !== 9 && (
                        <div className="text-center py-6 font-serif text-3xl text-[rgb(var(--color-text-base))]">
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                        </div>
                    )}

                    <ul className="space-y-4">
                        {ayahs.map((ayah, index) => (
                            <li key={ayah.id} className={`bg-[rgb(var(--color-bg-card))] p-5 rounded-xl shadow-sm transition-all duration-300 border-l-4 ${playingAyah === ayah.ayah ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-bg-muted))] transform scale-[1.01] shadow-md' : 'border-transparent hover:shadow-md'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[rgb(var(--color-bg-muted))] text-xs font-bold text-[rgb(var(--color-text-muted))]">
                                            {ayah.ayah}
                                        </span>
                                        <div className="flex gap-1">
                                            <button onClick={() => handlePlayPause(ayah.ayah)} className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${playingAyah === ayah.ayah ? 'bg-[rgb(var(--color-primary))] text-white' : 'hover:bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))]'}`}>
                                                <i className={`fa-solid ${playingAyah === ayah.ayah ? 'fa-pause' : 'fa-play'}`}></i>
                                            </button>
                                            <button onClick={() => handleShareVerse(ayah)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))] transition-colors">
                                                <i className="fa-solid fa-share-nodes"></i>
                                            </button>
                                            <button onClick={() => setCheckingAyah(ayah)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))] transition-colors">
                                                <i className="fa-solid fa-microphone"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    <p className="text-4xl font-serif text-right text-[rgb(var(--color-text-base))] leading-[2.5] py-2" dir="rtl">
                                        {ayah.arabic}
                                    </p>
                                    <div className="border-t border-[rgb(var(--color-border))] pt-3">
                                        <p className="text-sm text-[rgb(var(--color-text-muted))] italic mb-1">{ayah.phonetic}</p>
                                        <p className="text-lg text-[rgb(var(--color-text-base))] leading-relaxed">{ayah.french}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
};

export default SurahDetailView;
