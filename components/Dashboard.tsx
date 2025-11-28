
import React from 'react';
import type { View } from '../types';
import GreetingCard from './GreetingCard.tsx';
import PrayerTracker from './PrayerTracker.tsx';
import PartnerStatus from './PartnerStatus.tsx';
import StreakCard from './StreakCard.tsx';
import NextPrayerCard from './NextPrayerCard.tsx';
import QuranGoalCard from './QuranGoalCard.tsx';
import HadithOfTheDay from './HadithOfTheDay.tsx';
import { useData } from '../context/DataContext.tsx';

const QuickAction: React.FC<{ icon: string, label: string, colorClass: string, onClick: () => void }> = ({ icon, label, colorClass, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
        <div className={`w-14 h-14 rounded-2xl ${colorClass} flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
            <i className={`fa-solid ${icon} text-xl`}></i>
        </div>
        <span className="text-xs font-bold text-[rgb(var(--color-text-muted))] group-hover:text-[rgb(var(--color-primary))] transition-colors">{label}</span>
    </button>
);

const Dashboard: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
    const { syncMode } = useData();

    return (
        <div className="space-y-8 pb-24 animate-fade-in">
            
            {/* Hero Section */}
            <GreetingCard onNavigate={onNavigate} />

            {/* Quick Access - Clean Row */}
            <div className="flex justify-between px-4 sm:justify-around bg-[rgb(var(--color-bg-card))] py-6 rounded-3xl shadow-sm border border-[rgb(var(--color-border))]">
                <QuickAction icon="fa-compass" label="Qibla" colorClass="bg-indigo-500" onClick={() => onNavigate('qibla')} />
                <QuickAction icon="fa-hand-dots" label="Tasbih" colorClass="bg-emerald-500" onClick={() => onNavigate('tasbih')} />
                <QuickAction icon="fa-hands-praying" label="Duas" colorClass="bg-amber-500" onClick={() => onNavigate('dua')} />
                <QuickAction icon="fa-calendar-days" label="Agenda" colorClass="bg-sky-500" onClick={() => onNavigate('calendar')} />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column: Priority Actions */}
                <div className="lg:col-span-2 space-y-6">
                    <NextPrayerCard />
                    <PrayerTracker />
                    {syncMode === 'couple' && <PartnerStatus onNavigate={onNavigate} />}
                    <HadithOfTheDay />
                </div>

                {/* Right Column: Progress & Goals */}
                <div className="space-y-6">
                    <StreakCard />
                    <QuranGoalCard onNavigate={onNavigate} />

                    {/* Sadaqah Widget - Clean Style */}
                    <div 
                        className="card-clean p-6 relative overflow-hidden group cursor-pointer" 
                        onClick={() => onNavigate('sadaqah')}
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100 dark:bg-emerald-900/20 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                                    <i className="fa-solid fa-hand-holding-heart"></i>
                                </div>
                                <i className="fa-solid fa-chevron-right text-[rgb(var(--color-text-muted))]"></i>
                            </div>
                            <h3 className="font-bold text-lg text-[rgb(var(--color-text-main))]">Sadaqah Jariyah</h3>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Purifiez vos biens par le don.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
