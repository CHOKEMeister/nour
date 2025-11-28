
import React, { useState } from 'react';
import type { View } from '../types';

interface LearningHubViewProps {
    onNavigate: (view: View) => void;
}

interface HubCardProps {
    title: string;
    description: string;
    icon: string;
    onClick: () => void;
    comingSoon?: boolean;
    color: string;
}

const HubCard: React.FC<HubCardProps> = ({ title, description, icon, onClick, comingSoon, color }) => {
    return (
        <button 
            onClick={onClick} 
            disabled={comingSoon}
            className="hub-card text-left bg-[rgb(var(--color-bg-card))] p-5 rounded-xl shadow-sm border border-[rgb(var(--color-border))] w-full h-full flex flex-col justify-between relative disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
            <div className="flex items-start gap-4">
                <div className={`w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br ${color} shadow-sm`}>
                    <i className={`fa-solid ${icon} text-xl text-white`}></i>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))] leading-tight">{title}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1 leading-relaxed">{description}</p>
                </div>
            </div>
            {comingSoon && <span className="absolute top-3 right-3 text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Bientôt</span>}
        </button>
    );
};

const QuranChoiceModal: React.FC<{onClose: () => void, onNavigate: (view: View) => void}> = ({ onClose, onNavigate }) => {
    const handleNavigation = (view: View) => {
        onNavigate(view);
        onClose();
    }
    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl p-6 w-full max-w-sm text-center animate-slide-in-up" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-[rgb(var(--color-text-base))]">Bibliothèque du Coran</h2>
                <p className="text-sm text-[rgb(var(--color-text-muted))] mt-2 mb-6">Comment souhaitez-vous explorer le Coran aujourd'hui ?</p>
                <div className="space-y-3">
                    <button onClick={() => handleNavigation('quran-quest')} className="w-full flex items-center text-left gap-4 p-4 bg-[rgb(var(--color-bg-muted))] rounded-xl hover:bg-[rgb(var(--color-border))] transition border border-transparent hover:border-[rgb(var(--color-border))]">
                        <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                            <i className="fa-solid fa-gamepad"></i>
                        </div>
                        <div>
                            <p className="font-bold text-[rgb(var(--color-text-base))]">Coran Quest (Jeu)</p>
                            <p className="text-xs text-[rgb(var(--color-text-muted))]">Aventure interactive</p>
                        </div>
                    </button>
                     <button onClick={() => handleNavigation('quran-read')} className="w-full flex items-center text-left gap-4 p-4 bg-[rgb(var(--color-bg-muted))] rounded-xl hover:bg-[rgb(var(--color-border))] transition border border-transparent hover:border-[rgb(var(--color-border))]">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <i className="fa-solid fa-book-open"></i>
                        </div>
                        <div>
                            <p className="font-bold text-[rgb(var(--color-text-base))]">Lecture Libre</p>
                             <p className="text-xs text-[rgb(var(--color-text-muted))]">Sourates & Versets</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}

const LearningHubView: React.FC<LearningHubViewProps> = ({ onNavigate }) => {
    const [quranModalOpen, setQuranModalOpen] = useState(false);

    const rooms = [
        {
            title: "Bibliothèque du Coran",
            description: "Lecture libre ou mode aventure.",
            icon: "fa-book-quran",
            onClick: () => setQuranModalOpen(true),
            color: "from-teal-400 to-emerald-500"
        },
        {
            title: "Académie d'Arabe",
            description: "Apprendre l'arabe de zéro.",
            icon: "fa-graduation-cap",
            onClick: () => onNavigate('learn'),
            color: "from-amber-400 to-orange-500"
        },
        {
            title: "Salle des Hadiths",
            description: "Paroles du Prophète ﷺ.",
            icon: "fa-scroll",
            onClick: () => onNavigate('hadith'),
            color: "from-violet-400 to-purple-500"
        },
        {
            title: "Podcasts & Conférences",
            description: "Cours audio & savoir.",
            icon: "fa-podcast",
            onClick: () => onNavigate('podcast'),
            color: "from-blue-400 to-indigo-500"
        },
        {
            title: "Musée de l'Histoire",
            description: "L'héritage islamique.",
            icon: "fa-landmark",
            onClick: () => onNavigate('history-museum'),
            color: "from-rose-400 to-pink-500"
        },
        {
            title: "Dojo Spirituel",
            description: "Suivi & Progression.",
            icon: "fa-trophy",
            onClick: () => onNavigate('gamification'),
            color: "from-slate-500 to-gray-600"
        },
    ];

    return (
        <div className="pb-20 md:pb-6">
            {quranModalOpen && <QuranChoiceModal onClose={() => setQuranModalOpen(false)} onNavigate={onNavigate} />}
            
            <div className="mb-6 px-2">
                <h1 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Centre d'Apprentissage</h1>
                <p className="text-sm text-[rgb(var(--color-text-muted))]">Votre portail vers la connaissance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {rooms.map((room, index) => (
                    <div key={index}>
                         <HubCard {...room} />
                    </div>
                 ))}
            </div>
        </div>
    );
};

export default LearningHubView;
