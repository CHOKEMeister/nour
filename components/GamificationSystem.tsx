
import React, { useState } from 'react';
import SpiritualJourneyView from './SpiritualJourneyView.tsx';
import { useData } from '../context/DataContext.tsx';
import { SacredGeometry } from '../src/components/shared/SacredGeometry.tsx';
import { useMockGamificationData } from '../hooks/useMockGamificationData.ts';

const GamificationSystem: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'light' | 'journey' | 'legacy'>('light');
    const { sharedDhikr, getStreak, currentUser } = useData();
    const { gamificationData } = useMockGamificationData();
    
    const streak = getStreak(currentUser.id);
    const progress = (gamificationData.xp / gamificationData.xpToNextLevel) * 100;

    return (
        <div className="max-w-4xl mx-auto pb-20 md:pb-6">
            
            {/* Header & Navigation */}
            <div className="mb-6 px-4 pt-4">
                <h1 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))] mb-2">Ma Progression</h1>
                <div className="flex bg-[rgb(var(--color-bg-muted))] p-1 rounded-xl shadow-inner">
                    <button 
                        onClick={() => setActiveTab('light')}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'light' ? 'bg-white dark:bg-slate-700 shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                    >
                        <i className="fa-solid fa-sun mr-2"></i>Lumière
                    </button>
                    <button 
                        onClick={() => setActiveTab('journey')}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'journey' ? 'bg-white dark:bg-slate-700 shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                    >
                        <i className="fa-solid fa-map-location-dot mr-2"></i>Voyage
                    </button>
                    <button 
                        onClick={() => setActiveTab('legacy')}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'legacy' ? 'bg-white dark:bg-slate-700 shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                    >
                        <i className="fa-solid fa-hand-holding-heart mr-2"></i>Héritage
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="animate-fade-in">
                {activeTab === 'light' && (
                    <div className="px-4 space-y-6">
                        
                        {/* Hero Sacred Geometry */}
                        <div className="bg-[rgb(var(--color-bg-card))] rounded-3xl p-8 shadow-lg border border-[rgb(var(--color-border))] flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[rgb(var(--color-bg-muted))] to-transparent opacity-50 pointer-events-none"></div>
                            
                            <div className="relative z-10 mb-6">
                                <SacredGeometry level={gamificationData.level} progress={progress} size={280} />
                            </div>

                            <p className="text-center text-[rgb(var(--color-text-muted))] text-sm italic max-w-md mx-auto relative z-10">
                                "La lumière de la foi grandit avec chaque acte sincère, illuminant le cœur petit à petit."
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[rgb(var(--color-bg-card))] p-5 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] flex flex-col items-center justify-center text-center">
                                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-2">
                                    <i className="fa-solid fa-fire text-orange-500 text-lg"></i>
                                </div>
                                <span className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{streak.currentDays}</span>
                                <span className="text-[10px] font-bold uppercase text-[rgb(var(--color-text-muted))]">Jours Consécutifs</span>
                            </div>

                            <div className="bg-[rgb(var(--color-bg-card))] p-5 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] flex flex-col items-center justify-center text-center">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-2">
                                    <i className="fa-solid fa-layer-group text-blue-500 text-lg"></i>
                                </div>
                                <span className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{gamificationData.totalDeeds}</span>
                                <span className="text-[10px] font-bold uppercase text-[rgb(var(--color-text-muted))]">Actions Totales</span>
                            </div>
                        </div>

                        {/* Next Level Progress */}
                        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                            
                            <div className="flex justify-between items-end mb-2 relative z-10">
                                <div>
                                    <h3 className="font-bold text-lg">Prochain Palier</h3>
                                    <p className="text-xs opacity-80">Continuez vos efforts pour élever votre âme.</p>
                                </div>
                                <span className="font-mono font-bold text-xl">{gamificationData.xp} / {gamificationData.xpToNextLevel} XP</span>
                            </div>
                            
                            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden relative z-10">
                                <div className="h-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>

                    </div>
                )}

                {activeTab === 'journey' && (
                    <SpiritualJourneyView />
                )}

                {activeTab === 'legacy' && (
                    <div className="px-4 space-y-6">
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-8 text-white text-center shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                            <i className="fa-solid fa-hand-holding-heart text-5xl mb-4 text-emerald-200 drop-shadow-lg"></i>
                            <h2 className="text-2xl font-bold mb-2">Sadaqah Jariyah</h2>
                            <p className="opacity-90 mb-6 max-w-md mx-auto">Vos actions résonnent dans l'éternité. Construisez votre héritage.</p>
                            
                            <div className="grid grid-cols-2 gap-4 text-left">
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                                    <p className="text-xs font-bold uppercase opacity-70">Dhikr Collectif</p>
                                    <p className="text-2xl font-bold mt-1">{sharedDhikr.count.toLocaleString()}</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                                    <p className="text-xs font-bold uppercase opacity-70">Impact Social</p>
                                    <p className="text-2xl font-bold mt-1">12 <span className="text-xs font-normal">projets</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
                            <h3 className="font-bold text-[rgb(var(--color-text-base))] mb-4">Impact Communautaire</h3>
                            <div className="space-y-4">
                                {[
                                    { label: "Puits construit (Participation)", percent: 75, color: "bg-blue-500" },
                                    { label: "Parrainage d'orphelin", percent: 30, color: "bg-amber-500" },
                                    { label: "Plantation d'arbres", percent: 90, color: "bg-emerald-500" },
                                ].map((goal, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-[rgb(var(--color-text-base))]">{goal.label}</span>
                                            <span className="font-bold text-[rgb(var(--color-text-muted))]">{goal.percent}%</span>
                                        </div>
                                        <div className="w-full bg-[rgb(var(--color-bg-muted))] rounded-full h-2.5">
                                            <div className={`h-2.5 rounded-full ${goal.color}`} style={{ width: `${goal.percent}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GamificationSystem;
