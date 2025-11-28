
import React from 'react';
import type { View } from '../types';
import { useData } from '../context/DataContext.tsx';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (view: View) => void;
    currentView: View;
}

const mainNavItems = [
    { view: 'dashboard' as View, label: 'Ma Journée', icon: 'fa-solid fa-timeline' },
    { view: 'quran-quest' as View, label: 'Coran Quest', icon: 'fa-solid fa-gamepad' },
    { view: 'quran-read' as View, label: 'Lecture Coran', icon: 'fa-solid fa-book-quran' },
    { view: 'guide' as View, label: 'Guide Prière', icon: 'fa-solid fa-person-praying' },
];

const adorationNavItems = [
    { view: 'qibla' as View, label: 'Qibla', icon: 'fa-solid fa-compass' },
    { view: 'tasbih' as View, label: 'Tasbih', icon: 'fa-solid fa-hand-dots' },
    { view: 'dua' as View, label: 'Duas', icon: 'fa-solid fa-hands-praying' },
    { view: 'learning-hub' as View, label: "Centre d'Apprentissage", icon: 'fa-solid fa-school' },
];

const communityNavItems = [
    { view: 'ummah' as View, label: 'Ummah Live', icon: 'fa-solid fa-globe' },
    { view: 'calendar' as View, label: 'Calendrier', icon: 'fa-solid fa-calendar-days' },
    { view: 'gamification' as View, label: 'Progression', icon: 'fa-solid fa-trophy' },
    { view: 'insights' as View, label: 'Insights IA', icon: 'fa-solid fa-wand-magic-sparkles' },
    { view: 'sadaqah' as View, label: 'Sadaqah Jariyah', icon: 'fa-solid fa-heart-circle-plus' },
];

const otherNavItems = [
    { view: 'coach' as View, label: 'Coach IA', icon: 'fa-solid fa-robot' },
    { view: 'premium' as View, label: 'Premium', icon: 'fa-solid fa-gem' },
]

const NavButton: React.FC<{item: {view: View, label: string, icon: string}, currentView: View, onNavigate: (view: View) => void}> = ({ item, currentView, onNavigate }) => (
    <li>
        <button
            onClick={() => onNavigate(item.view)}
            className={`w-full flex items-center gap-4 p-3 rounded-lg text-left transition-colors ${
                currentView === item.view 
                    ? 'bg-teal-100 dark:bg-teal-900/50 text-[rgb(var(--color-primary))]' 
                    : 'hover:bg-[rgb(var(--color-bg-muted))]'
            }`}
        >
            <i className={`${item.icon} w-6 text-center text-lg`}></i>
            <span className="font-semibold">{item.label}</span>
        </button>
    </li>
);

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentView }) => {
    const { currentUser } = useData();

    return (
        <>
            {/* Backdrop for mobile */}
            <div 
                className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 md:hidden ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={onClose}
            ></div>

            {/* Sidebar */}
            <aside 
                className={`fixed top-0 left-0 w-64 h-full bg-[rgb(var(--color-bg-card))] shadow-xl z-40 transition-transform duration-300 ease-in-out md:translate-x-0 ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="p-4 border-b border-[rgb(var(--color-border))] h-16 flex items-center">
                     <button onClick={() => onNavigate('dashboard')} className="flex flex-shrink-0 items-center">
                         <i className="fa-solid fa-moon text-[rgb(var(--color-primary))] text-2xl"></i>
                         <span className="font-bold text-xl ml-2">Nour</span>
                    </button>
                </div>
                <nav className="p-4 overflow-y-auto h-[calc(100%-145px)]">
                    <ul className="space-y-2">
                        {mainNavItems.map(item => <NavButton key={item.view} item={item} currentView={currentView} onNavigate={onNavigate} />)}
                    </ul>

                    <p className="px-3 pt-6 pb-2 text-xs font-bold uppercase text-[rgb(var(--color-text-muted))]">Adoration</p>
                    <ul className="space-y-2">
                         {adorationNavItems.map(item => <NavButton key={item.view} item={item} currentView={currentView} onNavigate={onNavigate} />)}
                    </ul>

                    <p className="px-3 pt-6 pb-2 text-xs font-bold uppercase text-[rgb(var(--color-text-muted))]">Communauté</p>
                    <ul className="space-y-2">
                         {communityNavItems.map(item => <NavButton key={item.view} item={item} currentView={currentView} onNavigate={onNavigate} />)}
                    </ul>
                    
                    <div className="my-4 border-t border-[rgb(var(--color-border))]"></div>
                    
                    <ul className="space-y-2">
                         {otherNavItems.map(item => <NavButton key={item.view} item={item} currentView={currentView} onNavigate={onNavigate} />)}
                    </ul>
                </nav>
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[rgb(var(--color-border))]">
                    <button onClick={() => onNavigate('profile')} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[rgb(var(--color-bg-muted))]">
                         <div className="w-10 h-10 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center overflow-hidden">
                            {currentUser.profilePicture ? (
                                <img src={currentUser.profilePicture} alt="Profil" className="w-full h-full object-cover" />
                            ) : (
                                <i className="fa-solid fa-user text-xl text-[rgb(var(--color-text-muted))]"></i>
                            )}
                        </div>
                        <div>
                            <h2 className="font-bold text-[rgb(var(--color-text-base))] text-left">{currentUser.displayName}</h2>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] text-left">Voir profil</p>
                        </div>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
