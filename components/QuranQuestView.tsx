


import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useData } from '../context/DataContext.tsx';
import { SURAHS } from '../constants.ts';
import type { Surah, SurahChallenge } from '../types.ts';
import type { View } from '../types';

interface QuranQuestViewProps {
    onSelectSurah: (surahId: number) => void;
    onNavigate: (view: View) => void;
}

// --- Kids Mode Lock Screen ---
const KidsModeLock: React.FC = () => {
    const { setIsKidsMode } = useData();
    
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 animate-enter">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-amber-400 blur-3xl opacity-20 rounded-full"></div>
                <i className="fa-solid fa-rocket text-8xl text-[rgb(var(--color-accent))] drop-shadow-2xl animate-float"></i>
            </div>
            <h2 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))] mb-4">
                Aventure Coran Quest
            </h2>
            <p className="text-lg text-[rgb(var(--color-text-muted))] max-w-md mb-8">
                Ce mode est une expérience de jeu conçue spécialement pour les enfants, avec des niveaux, des étoiles et des trésors !
            </p>
            
            <button 
                onClick={() => setIsKidsMode(true)}
                className="group relative px-8 py-4 bg-gradient-to-r from-[rgb(var(--color-accent))] to-orange-400 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
                <span className="absolute inset-0 bg-white/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <div className="flex items-center gap-3 text-white font-bold text-xl">
                    <i className="fa-solid fa-gamepad"></i>
                    <span>Activer le Mode Enfant</span>
                </div>
            </button>
            <p className="text-xs text-[rgb(var(--color-text-muted))] mt-6">
                <i className="fa-solid fa-lock mr-1"></i>
                Interface simplifiée et ludique
            </p>
        </div>
    );
};

// --- Challenge Modal ---
const ChallengeModal: React.FC<{ 
    surah: Surah; 
    onClose: () => void; 
    onSuccess: () => void; 
}> = ({ surah, onClose, onSuccess }) => {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showHint, setShowHint] = useState(false);
    const [isWrong, setIsWrong] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Default challenge if none exists
    const challenge: SurahChallenge = surah.challenge || {
        question: `Combien de versets contient la sourate ${surah.name} ?`,
        options: [
            `${surah.ayahCount} versets`,
            `${surah.ayahCount + 5} versets`,
            `${Math.max(1, surah.ayahCount - 3)} versets`,
            `${surah.ayahCount + 10} versets`
        ],
        correctAnswer: 0,
        hint: "Regarde bien le numéro affiché sur la carte du niveau !"
    };

    const handleOptionClick = (index: number) => {
        setSelectedOption(index);
        setIsWrong(false);
    };

    const handleValidate = () => {
        if (selectedOption === challenge.correctAnswer) {
            setIsSuccess(true);
            // Play sound effect logic here if needed
            setTimeout(() => {
                onSuccess();
                onClose();
            }, 1500);
        } else {
            setIsWrong(true);
            // Vibrate logic
            if (window.navigator.vibrate) window.navigator.vibrate(200);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className={`bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative ${isWrong ? 'animate-shake' : ''}`}>
                
                {/* Header */}
                <div className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-teal-500 p-6 text-center text-white relative overflow-hidden">
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
                    <h3 className="text-2xl font-extrabold drop-shadow-md">DÉFI DU NIVEAU {surah.id}</h3>
                    <p className="text-teal-100 text-sm font-semibold mt-1">Prouve tes connaissances !</p>
                    <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white text-xl">
                        <i className="fa-solid fa-times"></i>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {isSuccess ? (
                        <div className="text-center py-8">
                            <i className="fa-solid fa-trophy text-6xl text-yellow-400 animate-bounce mb-4"></i>
                            <h2 className="text-3xl font-bold text-slate-800">Bravo !</h2>
                            <p className="text-slate-500">Niveau suivant débloqué !</p>
                        </div>
                    ) : (
                        <>
                            <p className="text-lg font-bold text-slate-700 mb-6 text-center leading-snug">
                                {challenge.question}
                            </p>

                            <div className="space-y-3 mb-6">
                                {challenge.options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionClick(idx)}
                                        className={`w-full p-4 rounded-xl text-left font-semibold transition-all transform active:scale-95 border-2 ${
                                            selectedOption === idx 
                                                ? 'border-[rgb(var(--color-primary))] bg-teal-50 text-[rgb(var(--color-primary))] shadow-md' 
                                                : 'border-slate-100 bg-slate-50 text-slate-600 hover:bg-slate-100'
                                        }`}
                                    >
                                        <span className="inline-block w-6 font-bold opacity-50">{String.fromCharCode(65 + idx)}.</span> {option}
                                    </button>
                                ))}
                            </div>

                            {showHint && (
                                <div className="mb-4 p-3 bg-amber-100 text-amber-800 rounded-lg text-sm animate-fade-in border border-amber-200">
                                    <i className="fa-solid fa-lightbulb mr-2"></i>
                                    <strong>Indice :</strong> {challenge.hint}
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button 
                                    onClick={() => setShowHint(!showHint)}
                                    className="px-4 py-3 rounded-xl bg-amber-100 text-amber-600 font-bold hover:bg-amber-200 transition"
                                >
                                    {showHint ? <i className="fa-solid fa-eye-slash"></i> : <i className="fa-regular fa-lightbulb"></i>}
                                </button>
                                <button 
                                    onClick={handleValidate}
                                    disabled={selectedOption === null}
                                    className="flex-1 px-6 py-3 rounded-xl bg-[rgb(var(--color-primary))] text-white font-bold text-lg shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    Valider
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Game Components ---

const LevelNode: React.FC<{ 
    surah: Surah, 
    status: 'locked' | 'current' | 'completed', 
    index: number,
    onClick: () => void 
}> = ({ surah, status, index, onClick }) => {
    
    let nodeColor = "bg-slate-200 border-slate-300 text-slate-400"; // Locked
    let shadow = "";
    let scale = "scale-100";
    let icon = <i className="fa-solid fa-lock text-xl opacity-50"></i>;
    
    if (status === 'completed') {
        nodeColor = "bg-gradient-to-b from-emerald-400 to-emerald-600 border-white text-white";
        shadow = "shadow-[0_8px_0_rgb(6,95,70)] active:shadow-none active:translate-y-2";
        icon = <span className="font-extrabold text-2xl drop-shadow-md">{surah.id}</span>;
    } else if (status === 'current') {
        nodeColor = "bg-gradient-to-b from-amber-300 to-orange-500 border-white text-white animate-pulse-slow";
        shadow = "shadow-[0_8px_0_rgb(180,83,9)] active:shadow-none active:translate-y-2";
        scale = "scale-110 z-10";
        icon = <i className="fa-solid fa-play text-2xl drop-shadow-md animate-bounce"></i>;
    }

    const stars = status === 'completed' ? (surah.ayahCount > 20 ? 3 : surah.ayahCount > 10 ? 2 : 1) : 0;

    return (
        <div className={`relative flex flex-col items-center justify-center ${scale} transition-transform duration-300`}>
            {/* Floating Name Tag */}
            <div className={`absolute -top-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-xl shadow-sm border border-slate-200 transition-all duration-300 ${status === 'locked' ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                <span className="text-xs font-bold text-slate-700 whitespace-nowrap">{surah.name}</span>
            </div>

            <button
                onClick={onClick}
                disabled={status === 'locked'}
                className={`w-20 h-20 rounded-[2rem] border-4 flex items-center justify-center transition-all duration-150 ${nodeColor} ${shadow} group relative overflow-hidden`}
            >
                {icon}
                
                {/* Glare effect */}
                <div className="absolute -top-10 -left-10 w-20 h-40 bg-white/20 rotate-45 blur-md"></div>

                {/* Sparkles for current level */}
                {status === 'current' && (
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-0 left-1/2 w-full h-full bg-yellow-400/30 blur-xl rounded-full animate-pulse"></div>
                    </div>
                )}
            </button>

            {/* Stars Display */}
            {status === 'completed' && (
                <div className="flex gap-1 mt-3 absolute -bottom-6">
                    {[1, 2, 3].map((s) => (
                        <i key={s} className={`fa-solid fa-star text-sm ${s <= stars ? 'text-yellow-400 drop-shadow-sm stroke-orange-600' : 'text-slate-300'}`}></i>
                    ))}
                </div>
            )}
        </div>
    );
};

const TreasureChest: React.FC<{ label: string, unlocked: boolean }> = ({ label, unlocked }) => (
    <div className="flex flex-col items-center justify-center transform hover:scale-110 transition-transform duration-300 cursor-pointer">
        <div className={`w-16 h-16 relative ${unlocked ? 'animate-bounce-subtle' : 'opacity-80 grayscale'}`}>
            <i className={`fa-solid fa-toolbox text-4xl absolute inset-0 flex items-center justify-center ${unlocked ? 'text-amber-500 drop-shadow-lg' : 'text-slate-400'}`}></i>
            {unlocked && <i className="fa-solid fa-sparkles absolute -top-2 -right-2 text-yellow-300 text-xl animate-ping"></i>}
        </div>
        <span className="bg-white/80 px-2 py-0.5 rounded-lg text-[10px] font-bold text-slate-600 mt-1 shadow-sm">{label}</span>
    </div>
);

const BackgroundDecor: React.FC = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Clouds */}
        <i className="fa-solid fa-cloud text-white/40 text-6xl absolute top-20 left-10 animate-float" style={{ animationDuration: '8s' }}></i>
        <i className="fa-solid fa-cloud text-white/30 text-4xl absolute top-40 right-20 animate-float" style={{ animationDuration: '12s' }}></i>
        <i className="fa-solid fa-cloud text-white/20 text-8xl absolute top-80 left-1/2 animate-float" style={{ animationDuration: '15s' }}></i>
        
        {/* Path decorations */}
        <div className="absolute top-[15%] left-[10%] text-emerald-500/20 text-4xl"><i className="fa-brands fa-pagelines"></i></div>
        <div className="absolute top-[35%] right-[15%] text-emerald-500/20 text-5xl"><i className="fa-solid fa-tree"></i></div>
        <div className="absolute top-[60%] left-[20%] text-amber-500/20 text-4xl"><i className="fa-solid fa-sun"></i></div>
    </div>
);

const QuranQuestView: React.FC<QuranQuestViewProps> = ({ onSelectSurah, onNavigate }) => {
    const { isKidsMode, currentUser, getSurahProgress, updateSurahStatus, surahProgress } = useData();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [challengeSurah, setChallengeSurah] = useState<Surah | null>(null);

    // Determine status of each surah
    const surahStatuses = useMemo(() => {
        const statuses: { [key: number]: 'completed' | 'current' | 'locked' } = {};
        let firstLockedFound = false; 
        
        // Reverse for Juz Amma logic? Or strictly 1-114? 
        // For game progression, usually Start -> End. 
        // Assuming constants.ts has full 114, we might want to check if user wants specific order.
        // For now, standard order.
        for (const surah of SURAHS) {
            const progress = getSurahProgress(currentUser.id, surah.id);
            if (progress?.status === 'done') {
                statuses[surah.id] = 'completed';
            } else if (!firstLockedFound) {
                statuses[surah.id] = 'current';
                firstLockedFound = true; 
            } else {
                statuses[surah.id] = 'locked';
            }
        }
        return statuses;
    }, [currentUser.id, getSurahProgress, surahProgress]);

    // Auto-scroll to current level
    useEffect(() => {
        if (scrollRef.current) {
            const currentElement = document.getElementById('current-level');
            if (currentElement) {
                currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [isKidsMode, surahStatuses]);

    const handleNodeClick = (surah: Surah, status: string) => {
        if (status === 'current') {
            setChallengeSurah(surah);
        } else if (status === 'completed') {
            // Replay or just read
            onSelectSurah(surah.id);
        }
    };

    const handleChallengeSuccess = () => {
        if (challengeSurah) {
            updateSurahStatus(challengeSurah.id, 'done');
            setChallengeSurah(null);
        }
    };

    if (!isKidsMode) {
        return <KidsModeLock />;
    }

    return (
        <div className="relative min-h-screen pb-32 overflow-hidden bg-gradient-to-b from-sky-300 via-blue-200 to-emerald-200">
            <BackgroundDecor />

            {challengeSurah && (
                <ChallengeModal 
                    surah={challengeSurah} 
                    onClose={() => setChallengeSurah(null)} 
                    onSuccess={handleChallengeSuccess}
                />
            )}

            {/* Header HUD */}
            <div className="sticky top-0 z-30 p-4 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm">
                <div className="flex justify-between items-center max-w-md mx-auto">
                    <div className="flex items-center gap-3 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full flex items-center justify-center border-2 border-white text-white text-xs font-bold">
                            {currentUser.displayName.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-slate-500 uppercase leading-none">Niveau</span>
                            <span className="text-sm font-extrabold text-slate-800 leading-none">Explorateur</span>
                        </div>
                    </div>
                    
                    <div className="flex gap-2">
                        <div className="flex items-center gap-1 bg-black/20 px-3 py-1.5 rounded-full text-white font-bold text-sm backdrop-blur-md">
                            <i className="fa-solid fa-star text-yellow-300"></i>
                            <span>{Object.values(surahStatuses).filter(s => s === 'completed').length * 3}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Winding Path */}
            <div className="max-w-md mx-auto py-10 px-4 relative" ref={scrollRef}>
                
                <div className="space-y-24 relative">
                    {SURAHS.map((surah, index) => {
                        const status = surahStatuses[surah.id];
                        const posMap = ['justify-center', 'justify-end pr-8', 'justify-center', 'justify-start pl-8'];
                        const alignClass = posMap[index % 4];
                        
                        const isLast = index === SURAHS.length - 1;
                        const hasTreasure = (index + 1) % 5 === 0;

                        return (
                            <div key={surah.id} id={status === 'current' ? 'current-level' : undefined} className={`flex ${alignClass} relative`}>
                                
                                {/* Connector Line to next node */}
                                {!isLast && (
                                    <div className="absolute top-1/2 left-0 w-full h-32 -z-10 pointer-events-none">
                                        <div className={`absolute left-1/2 top-10 w-1 h-24 border-l-4 border-dotted border-white/50 transform ${
                                            index % 4 === 0 ? 'rotate-[-30deg] origin-top translate-x-8' :
                                            index % 4 === 1 ? 'rotate-[30deg] origin-top -translate-x-4' :
                                            index % 4 === 2 ? 'rotate-[30deg] origin-top translate-x-4' :
                                            'rotate-[-30deg] origin-top -translate-x-8'
                                        }`}></div>
                                    </div>
                                )}

                                <LevelNode 
                                    surah={surah} 
                                    status={status} 
                                    index={index}
                                    onClick={() => handleNodeClick(surah, status)} 
                                />

                                {hasTreasure && (
                                    <div className={`absolute ${index % 2 === 0 ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2`}>
                                        <TreasureChest 
                                            label={`${index + 1} Versets`} 
                                            unlocked={status === 'completed'} 
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-20 pb-10">
                    <div className="inline-block p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border-4 border-white">
                        <i className="fa-solid fa-flag-checkered text-5xl text-slate-700 mb-2"></i>
                        <h3 className="text-xl font-black text-slate-800">Fin de la quête !</h3>
                        <p className="text-slate-600 text-sm font-bold">Tu es un champion du Coran !</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuranQuestView;