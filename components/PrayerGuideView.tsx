
// components/PrayerGuideView.tsx
import React, { useState, useRef, useEffect } from 'react';
import { WUDU_STEPS, SALAT_STEPS, SALAT_PILLARS, FAQ_DATA } from '../data/guide-data.ts';
import { AblutionStep, SalatStep, SalatRecitation, SalatPillar, FaqCategory } from '../types.ts';
import { useData } from '../context/DataContext.tsx';

// --- SHARED UI COMPONENTS ---

const StepProgress: React.FC<{ current: number, total: number }> = ({ current, total }) => (
    <div className="w-full max-w-xs mx-auto mb-6">
        <div className="flex justify-between text-[10px] font-bold text-[rgb(var(--color-text-muted))] uppercase tracking-widest mb-2">
            <span>Début</span>
            <span>Étape {current + 1}/{total}</span>
            <span>Fin</span>
        </div>
        <div className="h-1.5 w-full bg-[rgb(var(--color-bg-muted))] rounded-full overflow-hidden">
            <div 
                className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-teal-400 transition-all duration-500 ease-out" 
                style={{ width: `${((current + 1) / total) * 100}%` }}
            ></div>
        </div>
    </div>
);

const NavigationControls: React.FC<{ 
    onPrev: () => void; 
    onNext: () => void; 
    isFirst: boolean; 
    isLast: boolean; 
    onRestart?: () => void;
}> = ({ onPrev, onNext, isFirst, isLast, onRestart }) => (
    <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-[rgb(var(--color-border))]">
        <button 
            onClick={onPrev} 
            disabled={isFirst}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                isFirst 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))] hover:text-[rgb(var(--color-text-base))]'
            }`}
        >
            <i className="fa-solid fa-arrow-left"></i>
            <span className="hidden sm:inline">Précédent</span>
        </button>

        {isLast ? (
             <button 
                onClick={onRestart}
                className="flex-1 max-w-[200px] bg-gradient-to-r from-[rgb(var(--color-accent))] to-orange-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
                <span>Terminer</span>
                <i className="fa-solid fa-check"></i>
            </button>
        ) : (
            <button 
                onClick={onNext} 
                className="flex-1 max-w-[200px] bg-[rgb(var(--color-primary))] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
                <span>Suivant</span>
                <i className="fa-solid fa-arrow-right"></i>
            </button>
        )}
    </div>
);

// --- AUDIO PLAYER COMPONENT ---
const AudioPlayerButton: React.FC<{ src: string, label?: string, minimal?: boolean }> = ({ src, label = "Écouter", minimal = false }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        } else {
            audioRef.current.play().catch(console.error);
            setIsPlaying(true);
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        const onEnded = () => setIsPlaying(false);
        audio?.addEventListener('ended', onEnded);
        return () => audio?.removeEventListener('ended', onEnded);
    }, []);

    if (minimal) {
        return (
            <>
                <audio ref={audioRef} src={src} className="hidden" />
                <button onClick={togglePlay} className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${isPlaying ? 'bg-[rgb(var(--color-primary))] text-white' : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-border))]'}`}>
                    <i className={`fa-solid ${isPlaying ? 'fa-stop' : 'fa-volume-high'}`}></i>
                </button>
            </>
        );
    }

    return (
        <>
            <audio ref={audioRef} src={src} className="hidden" />
            <button 
                onClick={togglePlay} 
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                    isPlaying 
                    ? 'bg-[rgb(var(--color-primary))] text-white shadow-md ring-2 ring-teal-200 dark:ring-teal-900' 
                    : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-border))] hover:text-[rgb(var(--color-text-base))]'
                }`}
            >
                <i className={`fa-solid ${isPlaying ? 'fa-stop' : 'fa-play'}`}></i>
                {isPlaying ? 'Arrêter' : label}
            </button>
        </>
    );
};

// --- ABLUTION STEP ---
const AblutionStepCard: React.FC<{ step: AblutionStep }> = ({ step }) => {
    return (
        <div className="animate-enter">
            {/* Visual Focus */}
            <div className="relative flex justify-center mb-8">
                <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-teal-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-full flex items-center justify-center shadow-inner border border-[rgb(var(--color-border))] relative z-10">
                    <i className={`${step.icon} text-5xl sm:text-6xl text-[rgb(var(--color-primary))] opacity-90 drop-shadow-sm`}></i>
                </div>
                {/* Decorative Ring */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-48 sm:h-48 border-2 border-dashed border-[rgb(var(--color-primary))]/20 rounded-full animate-spin-slow"></div>
            </div>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-heading font-bold text-[rgb(var(--color-text-base))] mb-2">{step.title}</h2>
                <div className="inline-block bg-[rgb(var(--color-bg-muted))] px-3 py-1 rounded-full text-xs font-bold text-[rgb(var(--color-text-muted))] mb-4">
                    Répétition : {step.repetition}
                </div>
                <p className="text-lg text-[rgb(var(--color-text-muted))] leading-relaxed max-w-lg mx-auto">
                    {step.description}
                </p>
            </div>

            <div className="space-y-4 max-w-xl mx-auto">
                {step.details && (
                    <div className="bg-[rgb(var(--color-bg-card))] p-5 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] text-center">
                        <p className="text-[rgb(var(--color-text-base))] font-medium mb-4">{step.details.text}</p>
                        
                        {step.details.audio && (
                            <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl mt-3">
                                <p className="font-arabic text-2xl text-[rgb(var(--color-text-base))] mb-2" dir="rtl">{step.details.audio.arabic}</p>
                                <p className="text-sm italic text-[rgb(var(--color-text-muted))] mb-3">{step.details.audio.transliteration}</p>
                                <div className="flex justify-center">
                                    {step.details.audio.src && <AudioPlayerButton src={step.details.audio.src} label="Écouter l'invocation" />}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-3">
                    {step.commonError && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50">
                            <i className="fa-solid fa-triangle-exclamation text-red-500 mt-1"></i>
                            <div>
                                <p className="text-xs font-bold text-red-500 uppercase mb-1">Attention</p>
                                <p className="text-sm text-red-800 dark:text-red-200">{step.commonError}</p>
                            </div>
                        </div>
                    )}
                    {step.tip && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50">
                            <i className="fa-solid fa-lightbulb text-blue-500 mt-1"></i>
                            <div>
                                <p className="text-xs font-bold text-blue-500 uppercase mb-1">Conseil</p>
                                <p className="text-sm text-blue-800 dark:text-blue-200">{step.tip}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- SALAT STEP ---
const SalatStepCard: React.FC<{ step: SalatStep }> = ({ step }) => {
    const { illustratedMode } = useData();

    return (
        <div className="animate-enter">
            {/* Illustration Area */}
            <div className="relative mb-8 rounded-3xl overflow-hidden bg-[rgb(var(--color-bg-muted))] aspect-video sm:aspect-[2/1] flex items-center justify-center shadow-inner">
                {illustratedMode && step.illustrationUrl ? (
                    <img src={step.illustrationUrl} alt={step.title} className="h-full w-auto object-contain mix-blend-multiply dark:mix-blend-normal" />
                ) : (
                    <div className="text-center">
                        <i className={`${step.icon} text-6xl text-[rgb(var(--color-primary))] opacity-50 mb-4 block`}></i>
                        <span className="text-sm font-bold text-[rgb(var(--color-text-muted))] uppercase tracking-widest">Illustration Simplifiée</span>
                    </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-black/60 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
                    {step.position}
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-3xl font-heading font-bold text-[rgb(var(--color-text-base))] mb-2">{step.title}</h2>
                {step.gesture && (
                    <div className="flex gap-3 items-start">
                        <i className="fa-solid fa-hand-sparkles text-[rgb(var(--color-primary))] mt-1"></i>
                        <p className="text-[rgb(var(--color-text-muted))] text-lg">{step.gesture}</p>
                    </div>
                )}
            </div>

            {/* Recitations Section */}
            <div className="space-y-4 mb-8">
                <h3 className="text-sm font-bold text-[rgb(var(--color-text-muted))] uppercase tracking-widest mb-2 px-1">Paroles Sacrées</h3>
                {step.recitations.map((rec, i) => (
                    <div key={i} className="bg-[rgb(var(--color-bg-card))] p-5 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex flex-wrap gap-2">
                                <h4 className="font-bold text-[rgb(var(--color-text-base))]">{rec.title}</h4>
                                {rec.isObligatory && <span className="px-2 py-0.5 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-[10px] font-bold rounded uppercase">Obligatoire</span>}
                            </div>
                            {rec.audioSrc && <AudioPlayerButton src={rec.audioSrc} minimal />}
                        </div>
                        
                        <div className="text-right font-arabic text-2xl text-[rgb(var(--color-text-base))] leading-loose mb-2" dir="rtl">
                            {rec.arabic}
                        </div>
                        <p className="text-sm italic text-[rgb(var(--color-text-muted))] mb-1">{rec.transliteration}</p>
                        <p className="text-sm text-[rgb(var(--color-text-base))] font-medium border-l-2 border-[rgb(var(--color-primary))] pl-3 py-1">{rec.translation}</p>
                    </div>
                ))}
            </div>

            {/* Tips Section */}
            {(step.commonError || step.postureNotes) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {step.postureNotes && (
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl">
                            <h4 className="text-xs font-bold text-[rgb(var(--color-text-base))] uppercase mb-2 flex items-center gap-2">
                                <i className="fa-solid fa-align-left"></i> Posture Correcte
                            </h4>
                            <ul className="space-y-2">
                                {step.postureNotes.map((note, i) => (
                                    <li key={i} className="text-sm text-[rgb(var(--color-text-muted))] flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--color-primary))] mt-1.5 flex-shrink-0"></span>
                                        {note}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {step.commonError && (
                        <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                            <h4 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase mb-2 flex items-center gap-2">
                                <i className="fa-solid fa-xmark"></i> Erreur à éviter
                            </h4>
                            <p className="text-sm text-red-800 dark:text-red-300 leading-relaxed">{step.commonError}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// --- SUB-VIEWS CONTROLLERS ---

const AblutionsGuide: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const step = WUDU_STEPS[currentStep];

    return (
        <div className="max-w-2xl mx-auto">
            <StepProgress current={currentStep} total={WUDU_STEPS.length} />
            <AblutionStepCard step={step} />
            <NavigationControls 
                onPrev={() => setCurrentStep(c => Math.max(0, c - 1))}
                onNext={() => setCurrentStep(c => Math.min(WUDU_STEPS.length - 1, c + 1))}
                onRestart={() => setCurrentStep(0)}
                isFirst={currentStep === 0}
                isLast={currentStep === WUDU_STEPS.length - 1}
            />
        </div>
    );
};

const SalatGuide: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const step = SALAT_STEPS[currentStep];

    return (
        <div className="max-w-3xl mx-auto">
            <StepProgress current={currentStep} total={SALAT_STEPS.length} />
            <SalatStepCard step={step} />
            <NavigationControls 
                onPrev={() => setCurrentStep(c => Math.max(0, c - 1))}
                onNext={() => setCurrentStep(c => Math.min(SALAT_STEPS.length - 1, c + 1))}
                onRestart={() => setCurrentStep(0)}
                isFirst={currentStep === 0}
                isLast={currentStep === SALAT_STEPS.length - 1}
            />
        </div>
    );
};

const PillarsGuide: React.FC = () => {
    const [expandedPillar, setExpandedPillar] = useState<number | null>(null);

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
                <i className="fa-solid fa-archway text-4xl text-[rgb(var(--color-primary))] mb-3 opacity-80"></i>
                <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))]">Les 13 Piliers (Arkan)</h2>
                <p className="text-[rgb(var(--color-text-muted))] mt-2 text-sm max-w-md mx-auto">
                    Fondations indispensables. Si un pilier est omis (même par oubli), la Rak'ah est invalide.
                </p>
            </div>

            <div className="space-y-3">
                {SALAT_PILLARS.map(pillar => (
                    <div 
                        key={pillar.id} 
                        className={`bg-[rgb(var(--color-bg-card))] rounded-xl overflow-hidden transition-all duration-300 ${expandedPillar === pillar.id ? 'shadow-md ring-1 ring-[rgb(var(--color-primary))]' : 'shadow-sm border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-text-muted))]'}`}
                    >
                        <button 
                            onClick={() => setExpandedPillar(expandedPillar === pillar.id ? null : pillar.id)}
                            className="w-full flex items-center justify-between p-4 text-left"
                        >
                            <div className="flex items-center gap-4">
                                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${expandedPillar === pillar.id ? 'bg-[rgb(var(--color-primary))] text-white' : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))]'}`}>
                                    {pillar.id}
                                </span>
                                <h3 className={`font-bold text-sm sm:text-base ${expandedPillar === pillar.id ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-base))]'}`}>
                                    {pillar.title}
                                </h3>
                            </div>
                            <i className={`fa-solid fa-chevron-down text-[rgb(var(--color-text-muted))] transition-transform duration-300 ${expandedPillar === pillar.id ? 'rotate-180' : ''}`}></i>
                        </button>
                        
                        <div className={`grid transition-all duration-300 ease-in-out ${expandedPillar === pillar.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden">
                                <div className="p-4 pt-0 border-t border-[rgb(var(--color-border))] border-dashed">
                                    <p className="text-sm text-[rgb(var(--color-text-base))] leading-relaxed mt-3">{pillar.description}</p>
                                    <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border-l-2 border-amber-400">
                                        <p className="text-xs text-amber-800 dark:text-amber-200 font-medium">
                                            <i className="fa-solid fa-circle-exclamation mr-2"></i>
                                            {pillar.whatIfForgotten}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const FaqGuide: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<string>(FAQ_DATA[0].title);

    return (
        <div className="max-w-3xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))]">Questions Fréquentes</h2>
                <p className="text-[rgb(var(--color-text-muted))] text-sm">Réponses claires aux doutes communs.</p>
            </div>

            {/* Category Tabs */}
            <div className="flex justify-center gap-2 mb-8 flex-wrap">
                {FAQ_DATA.map(cat => (
                    <button 
                        key={cat.title}
                        onClick={() => setActiveCategory(cat.title)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                            activeCategory === cat.title 
                            ? 'bg-[rgb(var(--color-primary))] text-white shadow-md scale-105' 
                            : 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))]'
                        }`}
                    >
                        <i className={`${cat.icon} mr-2`}></i>
                        {cat.title}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {FAQ_DATA.find(c => c.title === activeCategory)?.questions.map((item, idx) => (
                    <div key={idx} className="bg-[rgb(var(--color-bg-card))] p-5 rounded-xl shadow-sm border border-[rgb(var(--color-border))]">
                        <h4 className="font-bold text-[rgb(var(--color-text-base))] mb-3 flex items-start gap-3">
                            <i className="fa-solid fa-circle-question text-[rgb(var(--color-primary))] mt-1"></i>
                            {item.question}
                        </h4>
                        <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed pl-7 border-l-2 border-[rgb(var(--color-bg-muted))]">
                            {item.answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- MAIN LAYOUT ---

const PrayerGuideView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'ablutions' | 'prayer' | 'pillars' | 'faq'>('ablutions');

    const tabs = [
        { id: 'ablutions', label: 'Ablutions', icon: 'fa-hands-bubbles' },
        { id: 'prayer', label: 'Prière', icon: 'fa-person-praying' },
        { id: 'pillars', label: 'Piliers', icon: 'fa-mosque' },
        { id: 'faq', label: 'FAQ', icon: 'fa-circle-question' },
    ] as const;

    return (
        <div className="pb-24 md:pb-10">
            {/* Hero Header with Tab Navigation - Sticky Borderless */}
            <div className="sticky top-[60px] z-20 bg-[rgba(var(--color-bg-base),0.95)] backdrop-blur-xl pt-2 pb-4 px-2 transition-all border-none">
                <div className="max-w-xl mx-auto bg-[rgb(var(--color-bg-muted))] p-1.5 rounded-2xl flex shadow-inner">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex flex-col items-center justify-center py-3 rounded-xl text-xs font-bold transition-all duration-300 ${
                                activeTab === tab.id
                                    ? 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-primary))] shadow-md transform scale-100'
                                    : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text-base))] scale-95'
                            }`}
                        >
                            <i className={`fa-solid ${tab.icon} text-lg mb-1`}></i>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Container */}
            <div className="px-4 mt-6 min-h-[60vh]">
                {activeTab === 'ablutions' && <AblutionsGuide />}
                {activeTab === 'prayer' && <SalatGuide />}
                {activeTab === 'pillars' && <PillarsGuide />}
                {activeTab === 'faq' && <FaqGuide />}
            </div>
        </div>
    );
};

export default PrayerGuideView;
