
import React from 'react';
import { useData } from '@/core/context/DataContext';
import { SacredGeometry } from '../shared/SacredGeometry';

const StatCard = ({ label, value, icon, color }: any) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} bg-opacity-10`}>
            <i className={`fa-solid ${icon} text-xl ${color.replace('bg-', 'text-')}`}></i>
        </div>
        <div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{label}</p>
        </div>
    </div>
);

export const ProgressionDashboardWeb: React.FC = () => {
    const { gamification, streak } = useData();
    const progress = (gamification.xp / gamification.xpToNextLevel) * 100;

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            {/* Header Section */}
            <div className="text-center mb-12">
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Lumière Intérieure</h1>
                <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
                    Votre progression n'est pas une course, c'est une construction. Chaque prière est une pierre, chaque invocation une lumière.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Stats */}
                <div className="lg:col-span-3 space-y-4">
                    <StatCard 
                        label="Jours Consécutifs" 
                        value={streak.currentDays} 
                        icon="fa-fire" 
                        color="bg-orange-500" 
                    />
                    <StatCard 
                        label="Actions Totales" 
                        value={gamification.totalDeeds} 
                        icon="fa-layer-group" 
                        color="bg-blue-500" 
                    />
                </div>

                {/* Center Visual */}
                <div className="lg:col-span-6 flex justify-center">
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-full p-10 shadow-inner">
                        <SacredGeometry level={gamification.level} progress={progress} size={350} />
                    </div>
                </div>

                {/* Right Stats */}
                <div className="lg:col-span-3 space-y-4">
                    <StatCard 
                        label="Prochain Palier" 
                        value={`${gamification.xpToNextLevel - gamification.xp} XP`} 
                        icon="fa-arrow-trend-up" 
                        color="bg-emerald-500" 
                    />
                    <StatCard 
                        label="Niveau Actuel" 
                        value={gamification.level} 
                        icon="fa-crown" 
                        color="bg-amber-500" 
                    />
                </div>
            </div>

            {/* Journey Map Placeholder (Clean version) */}
            <div className="mt-12 bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">Votre Voyage</h3>
                <div className="flex justify-between items-center relative">
                    {/* Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 dark:bg-slate-700 -z-10"></div>
                    
                    {[1, 2, 3, 4, 5].map((step) => {
                        const isCompleted = step < 3;
                        const isCurrent = step === 3;
                        return (
                            <div key={step} className="flex flex-col items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                                    isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' :
                                    isCurrent ? 'bg-white border-amber-500 text-amber-500 ring-4 ring-amber-100' :
                                    'bg-white border-slate-200 text-slate-300'
                                }`}>
                                    {isCompleted ? <i className="fa-solid fa-check"></i> : <span>{step}</span>}
                                </div>
                                <span className={`text-xs font-bold ${isCurrent ? 'text-amber-600' : 'text-slate-400'}`}>
                                    Station {step}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
