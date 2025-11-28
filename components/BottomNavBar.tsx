
import React from 'react';
import type { View } from '../types';

interface BottomNavBarProps {
    currentView: View;
    onNavigate: (view: View) => void;
}

const NavItem: React.FC<{
    view: View;
    label: string;
    icon: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ view, label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-full transition-all duration-300 relative group ${
            isActive 
            ? 'text-[rgb(var(--color-primary))]' 
            : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text-base))]'
        }`}
    >
        <div className={`relative transition-transform duration-300 ${isActive ? '-translate-y-1 scale-110' : 'group-hover:-translate-y-1'}`}>
            <i className={`fa-solid ${icon} text-xl`}></i>
            {isActive && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[rgb(var(--color-primary))] rounded-full shadow-[0_0_8px_rgb(var(--color-primary))]"></div>}
        </div>
        <span className={`text-[10px] font-medium mt-1 transition-opacity duration-300 ${isActive ? 'opacity-100 font-bold' : 'opacity-0 h-0 overflow-hidden'}`}>{label}</span>
    </button>
);

const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentView, onNavigate }) => {
    return (
        <div className="md:hidden fixed bottom-6 left-0 right-0 z-50 safe-pb pointer-events-none flex justify-center">
            <div className="pointer-events-auto w-[92%] max-w-md">
                <nav className="glass rounded-3xl shadow-2xl flex items-center justify-around px-2 py-3 relative bg-[rgba(var(--color-bg-card),0.85)] backdrop-blur-2xl border border-white/20 dark:border-white/10">
                    
                    <NavItem view='dashboard' label='Accueil' icon='fa-house' isActive={currentView === 'dashboard'} onClick={() => onNavigate('dashboard')} />
                    
                    {/* Redirection vers quran-read au lieu de quran-quest */}
                    <NavItem 
                        view='quran-read' 
                        label='Coran' 
                        icon='fa-book-open' 
                        isActive={currentView === 'quran-read' || currentView === 'quran-quest'} 
                        onClick={() => onNavigate('quran-read')} 
                    />

                    {/* Central Action Button (AI Coach) - Floating & Pulsing */}
                    <div className="relative -top-8 group">
                        <div className="absolute inset-0 bg-[rgb(var(--color-primary))] rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
                        <button
                            onClick={() => onNavigate('coach')}
                            className="relative w-16 h-16 bg-gradient-to-br from-[rgb(var(--color-primary))] to-teal-500 text-white rounded-full shadow-xl flex items-center justify-center transform transition-all active:scale-95 hover:scale-105 hover:-translate-y-1 border-4 border-[rgb(var(--color-bg-base))]"
                            aria-label="Coach IA"
                        >
                            <i className="fa-solid fa-wand-magic-sparkles text-2xl"></i>
                        </button>
                    </div>

                    <NavItem view='guide' label='Prière' icon='fa-person-praying' isActive={currentView === 'guide'} onClick={() => onNavigate('guide')} />
                    <NavItem view='learning-hub' label='Savoir' icon='fa-graduation-cap' isActive={currentView === 'learning-hub'} onClick={() => onNavigate('learning-hub')} />
                    
                </nav>
            </div>
        </div>
    );
};

export default BottomNavBar;
