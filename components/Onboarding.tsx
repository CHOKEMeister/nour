
// components/Onboarding.tsx
import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import { SyncMode } from '../types.ts';

interface OnboardingProps {
    onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [pseudo, setPseudo] = useState('');
    const [selectedMode, setSelectedMode] = useState<SyncMode>('solo');
    const { setSyncMode, updateCurrentUser } = useData();

    const modes = [
        { 
            mode: 'solo' as SyncMode, 
            icon: 'fa-solid fa-user', 
            title: 'Solo', 
            description: 'Pour un parcours personnel et une concentration sur vos propres objectifs.' 
        },
        { 
            mode: 'couple' as SyncMode, 
            icon: 'fa-solid fa-user-group', 
            title: 'Duo', 
            description: 'Synchronisez-vous avec votre partenaire pour vous motiver mutuellement.' 
        },
        { 
            mode: 'family' as SyncMode, 
            icon: 'fa-solid fa-users', 
            title: 'Famille', 
            description: 'Partagez vos progrès et vos objectifs avec votre famille ou un groupe d\'amis.' 
        },
    ];

    const handleContinue = () => {
        setStep(step + 1);
    };

    const handlePseudoSubmit = () => {
        if (pseudo.trim()) {
            updateCurrentUser({ displayName: pseudo.trim() });
            setStep(step + 1);
        }
    };
    
    const handleFinish = () => {
        setSyncMode(selectedMode);
        onComplete();
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="text-center animate-fade-in px-6 max-w-md mx-auto">
                        <div className="w-28 h-28 mx-auto bg-[rgb(var(--color-primary))]/10 rounded-full flex items-center justify-center mb-8 animate-float">
                            <i className="fa-solid fa-moon text-[rgb(var(--color-primary))] text-6xl"></i>
                        </div>
                        <h1 className="text-4xl font-extrabold text-[rgb(var(--color-text-base))] mt-4 mb-4">Bienvenue sur Nour</h1>
                        <p className="text-lg text-[rgb(var(--color-text-muted))] leading-relaxed">Votre compagnon quotidien pour une pratique spirituelle épanouie et connectée.</p>
                        <button 
                            onClick={handleContinue}
                            className="mt-12 w-full px-8 py-4 bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] font-bold text-lg rounded-2xl shadow-xl hover:bg-[rgb(var(--color-primary-focus))] transition-all hover:scale-105 active:scale-95"
                        >
                            Commencer
                        </button>
                    </div>
                );
            case 2:
                return (
                     <div className="w-full max-w-md text-center animate-fade-in px-6">
                        <h2 className="text-3xl font-bold text-[rgb(var(--color-text-base))]">Comment vous appeler ?</h2>
                        <p className="text-base text-[rgb(var(--color-text-muted))] mt-3 mb-10">Choisissez un pseudo qui vous inspire.</p>
                        <input
                            type="text"
                            value={pseudo}
                            onChange={(e) => setPseudo(e.target.value)}
                            placeholder="Votre pseudo"
                            className="w-full px-6 py-5 text-center text-xl font-semibold rounded-2xl bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-base))] border-2 border-[rgb(var(--color-border))] focus:ring-4 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))] outline-none transition-all placeholder:text-[rgb(var(--color-text-muted))]/50 shadow-sm"
                            autoFocus
                        />
                         <button 
                            onClick={handlePseudoSubmit}
                            disabled={!pseudo.trim()}
                            className="mt-10 w-full px-8 py-4 bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] font-bold text-lg rounded-2xl shadow-xl hover:bg-[rgb(var(--color-primary-focus))] transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            Continuer
                        </button>
                    </div>
                );
            case 3:
                return (
                     <div className="w-full max-w-4xl text-center animate-fade-in px-4 flex flex-col h-full justify-center">
                        <div className="mb-6 md:mb-10">
                            <h2 className="text-2xl md:text-4xl font-extrabold text-[rgb(var(--color-text-base))]">Choisissez votre mode</h2>
                            <p className="text-sm md:text-lg text-[rgb(var(--color-text-muted))] mt-2 max-w-lg mx-auto">Comment souhaitez-vous utiliser Nour ?</p>
                        </div>
                        
                        <div className="flex flex-col md:grid md:grid-cols-3 gap-3 md:gap-6 w-full">
                            {modes.map(modeInfo => (
                                <button
                                    key={modeInfo.mode}
                                    onClick={() => setSelectedMode(modeInfo.mode)}
                                    className={`relative w-full flex items-center md:block p-3 md:p-6 border-2 rounded-xl md:rounded-2xl text-left transition-all duration-200 group ${
                                        selectedMode === modeInfo.mode 
                                        ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary))]/5 shadow-md ring-1 ring-[rgb(var(--color-primary))]' 
                                        : 'border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-card))] hover:border-[rgb(var(--color-text-muted))] hover:shadow-sm'
                                    }`}
                                >
                                    <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 md:mb-4 rounded-full md:rounded-2xl flex items-center justify-center transition-colors mr-4 md:mr-0"
                                         style={{ backgroundColor: selectedMode === modeInfo.mode ? 'rgba(var(--color-primary), 0.1)' : 'rgba(var(--color-bg-muted), 0.5)' }}
                                    >
                                        <i className={`${modeInfo.icon} text-xl md:text-3xl ${selectedMode === modeInfo.mode ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}></i>
                                    </div>
                                    
                                    <div className="flex-1 min-w-0">
                                        <h3 className={`text-base md:text-xl font-bold transition-colors mb-0.5 md:mb-2 ${selectedMode === modeInfo.mode ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-base))]'}`}>
                                            {modeInfo.title}
                                        </h3>
                                        <p className="text-xs md:text-sm text-[rgb(var(--color-text-muted))] leading-tight md:leading-normal line-clamp-2 md:line-clamp-none">
                                            {modeInfo.description}
                                        </p>
                                    </div>

                                    {/* Mobile Selection Indicator */}
                                    <div className={`md:hidden ml-3 flex-shrink-0 transition-all duration-200 ${selectedMode === modeInfo.mode ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}>
                                        <i className="fa-solid fa-circle-check text-xl text-[rgb(var(--color-primary))]"></i>
                                    </div>
                                </button>
                            ))}
                        </div>

                         <button 
                            onClick={handleFinish}
                            className="mt-8 md:mt-12 w-full md:w-auto px-12 py-4 bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] font-bold text-lg rounded-2xl shadow-xl hover:bg-[rgb(var(--color-primary-focus))] transition-all hover:scale-105 active:scale-95"
                        >
                            C'est parti !
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-[rgb(var(--color-bg-base))] min-h-screen flex flex-col justify-center items-center py-6 font-sans safe-pb overflow-y-auto">
            {renderStep()}
        </div>
    );
};

export default Onboarding;
