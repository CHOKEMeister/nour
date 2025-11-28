import React, { useState, useMemo } from 'react';
import { useMockGamificationData } from '@/core/hooks/useMockGamificationData';
import { useData } from '@/core/context/DataContext';
import '@/styles/garden.css'; // Assurez-vous que ce fichier existe

const TreeSVG = ({ level, isWatering }: { level: number, isWatering: boolean }) => {
    // Logique visuelle de l'arbre Web
    const scale = 1 + (level * 0.02);
    
    return (
        <div className={`relative z-10 transition-transform duration-1000 ${isWatering ? 'scale-105' : 'scale-100'}`} style={{ transform: `scale(${scale}) translateY(20px)` }}>
            <svg width="300" height="400" viewBox="0 0 200 300" className="drop-shadow-2xl">
                {/* Tronc */}
                <path d="M90,300 Q80,200 90,150 Q70,100 50,80" stroke="#78350F" strokeWidth="12" fill="none" strokeLinecap="round" />
                <path d="M110,300 Q120,200 110,150 Q130,100 150,80" stroke="#78350F" strokeWidth="12" fill="none" strokeLinecap="round" />
                <path d="M100,300 L100,100" stroke="#78350F" strokeWidth="15" fill="none" strokeLinecap="round" />
                
                {/* Feuillage animé en CSS */}
                <g className="animate-sway origin-bottom">
                    <circle cx="50" cy="80" r="30" fill="#34D399" className="opacity-90" />
                    <circle cx="150" cy="80" r="30" fill="#34D399" className="opacity-90" />
                    <circle cx="100" cy="50" r="40" fill="#10B981" className="opacity-100" />
                    <circle cx="80" cy="90" r="25" fill="#059669" className="opacity-80" />
                    <circle cx="120" cy="90" r="25" fill="#059669" className="opacity-80" />
                </g>

                {/* Fruits qui apparaissent avec le niveau */}
                {level > 5 && <circle cx="100" cy="60" r="5" fill="#F87171" className="animate-bounce-subtle" />}
                {level > 10 && <circle cx="60" cy="80" r="5" fill="#F87171" className="animate-bounce-subtle delay-100" />}
                {level > 15 && <circle cx="140" cy="80" r="5" fill="#F87171" className="animate-bounce-subtle delay-200" />}
            </svg>
        </div>
    );
};

export const SpiritualGardenWeb: React.FC = () => {
    const { gamificationData } = useMockGamificationData();
    const { getStreak, currentUser } = useData();
    const [isWatering, setIsWatering] = useState(false);
    const streak = getStreak(currentUser.id);

    const handleWater = () => {
        setIsWatering(true);
        setTimeout(() => setIsWatering(false), 2000);
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-800">Jardin de l'Âme</h2>
                    <p className="text-slate-500">Version Web Immersive</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full font-bold text-sm">
                    Niveau {gamificationData.level}
                </span>
            </div>

            {/* Scène Web */}
            <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-50 flex items-end justify-center shadow-inner group">
                
                {/* Soleil / Atmosphère */}
                <div className="absolute top-8 right-8 w-16 h-16 bg-yellow-300 rounded-full blur-lg opacity-80 animate-pulse-slow"></div>
                
                {/* Arbre SVG */}
                <TreeSVG level={gamificationData.level} isWatering={isWatering} />

                {/* Sol */}
                <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-emerald-600 to-emerald-400"></div>

                {/* Pluie CSS (Web Only) */}
                {isWatering && (
                    <div className="absolute inset-0 pointer-events-none z-20">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="absolute bg-blue-400 w-0.5 h-4 rounded-full animate-rain"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    animationDuration: `${0.5 + Math.random()}s`,
                                    animationDelay: `${Math.random()}s`
                                }}
                            ></div>
                        ))}
                    </div>
                )}

                {/* Bouton d'action */}
                <button 
                    onClick={handleWater}
                    className="absolute bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 active:scale-95 z-30"
                >
                    <i className="fa-solid fa-droplet text-xl"></i>
                </button>
            </div>

            {/* Stats Web */}
            <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-200">
                    <span className="block text-2xl font-bold text-slate-700">{streak.currentDays}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">Jours Série</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-200">
                    <span className="block text-2xl font-bold text-emerald-600">{gamificationData.xp}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">Points XP</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-200">
                    <span className="block text-2xl font-bold text-amber-500">12</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">Fruits</span>
                </div>
            </div>
        </div>
    );
};