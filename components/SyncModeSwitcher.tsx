// components/SyncModeSwitcher.tsx
import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import { SyncMode } from '../types.ts';

const SyncModeSwitcher: React.FC = () => {
    const { syncMode, setSyncMode, partner, groupMembers } = useData();
    const [flowStep, setFlowStep] = useState<'idle' | 'select' | 'create' | 'join'>('idle');
    const [newMode, setNewMode] = useState<SyncMode>('couple');
    const [joinCode, setJoinCode] = useState('');

    const modeDetails = {
        solo: { icon: 'fa-user', title: 'Mode Solo', text: 'Vous utilisez l\'application individuellement.' },
        couple: { icon: 'fa-user-group', title: 'Mode Duo', text: `Connecté avec ${partner?.displayName || 'votre partenaire'}.` },
        family: { icon: 'fa-users', title: 'Mode Famille', text: `Connecté avec ${groupMembers.length} membre(s).` },
    };
    
    const handleSetMode = (mode: SyncMode) => {
        // In a real app, this would involve backend logic. Here we just simulate.
        setSyncMode(mode);
        setFlowStep('idle');
        alert(`Mode changé en ${mode} !`);
    };

    const renderContent = () => {
        if (syncMode !== 'solo') {
            return (
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center bg-teal-100 dark:bg-teal-900/50 rounded-lg`}>
                        <i className={`fa-solid ${modeDetails[syncMode].icon} text-2xl text-[rgb(var(--color-primary))]`}></i>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">{modeDetails[syncMode].title}</h3>
                        <p className="text-[rgb(var(--color-text-muted))]">{modeDetails[syncMode].text}</p>
                    </div>
                </div>
            );
        }

        switch (flowStep) {
            case 'idle':
                return (
                     <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                             <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center bg-[rgb(var(--color-bg-muted))] rounded-lg`}>
                                 <i className={`fa-solid ${modeDetails.solo.icon} text-2xl text-[rgb(var(--color-text-muted))]`}></i>
                             </div>
                             <div>
                                <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">{modeDetails.solo.title}</h3>
                                <p className="text-[rgb(var(--color-text-muted))]">{modeDetails.solo.text}</p>
                             </div>
                         </div>
                         <button onClick={() => setFlowStep('select')} className="px-4 py-2 bg-[rgb(var(--color-primary))] text-white font-semibold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition text-sm">
                            Passer en mode partagé
                         </button>
                    </div>
                );
            case 'select':
                return (
                    <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))] mb-1">Passer en Mode Partagé</h3>
                        <p className="text-[rgb(var(--color-text-muted))] text-sm mb-4">Connectez-vous avec vos proches pour un soutien mutuel.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <button onClick={() => { setNewMode('couple'); setFlowStep('create'); }} className="p-4 bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition text-center">
                                <i className="fa-solid fa-user-group text-2xl text-[rgb(var(--color-primary))]"></i>
                                <p className="font-semibold mt-2">Créer un Duo</p>
                            </button>
                             <button onClick={() => { setNewMode('family'); setFlowStep('create'); }} className="p-4 bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition text-center">
                                <i className="fa-solid fa-users text-2xl text-[rgb(var(--color-primary))]"></i>
                                <p className="font-semibold mt-2">Créer une Famille</p>
                            </button>
                             <button onClick={() => setFlowStep('join')} className="p-4 bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition text-center">
                                <i className="fa-solid fa-right-to-bracket text-2xl text-[rgb(var(--color-primary))]"></i>
                                <p className="font-semibold mt-2">Rejoindre un Groupe</p>
                            </button>
                        </div>
                        <button onClick={() => setFlowStep('idle')} className="mt-4 text-sm text-[rgb(var(--color-text-muted))] hover:underline">Retour</button>
                    </div>
                );
            case 'create':
                return (
                    <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Partagez ce code</h3>
                        <p className="text-[rgb(var(--color-text-muted))] text-sm mb-4">Votre partenaire ou les membres de votre famille doivent entrer ce code pour vous rejoindre.</p>
                        <div className="bg-[rgb(var(--color-bg-muted))] text-center p-4 rounded-lg">
                            <p className="font-mono text-3xl font-bold tracking-widest text-[rgb(var(--color-primary))]">XYZ-789</p>
                        </div>
                        <div className="mt-4 flex gap-2">
                           <button onClick={() => setFlowStep('select')} className="text-sm text-[rgb(var(--color-text-muted))] hover:underline">Retour</button>
                           <button onClick={() => handleSetMode(newMode)} className="ml-auto px-4 py-2 bg-[rgb(var(--color-primary))] text-white font-semibold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition text-sm">
                                Le code est partagé
                           </button>
                        </div>
                    </div>
                );
             case 'join':
                return (
                     <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Rejoindre un Groupe</h3>
                        <p className="text-[rgb(var(--color-text-muted))] text-sm mb-4">Entrez le code que vous avez reçu.</p>
                        <input 
                            type="text"
                            value={joinCode}
                            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                            placeholder="XYZ-123"
                            className="w-full text-center font-mono text-2xl p-3 rounded-md bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] border border-[rgb(var(--color-border))] focus:ring-[rgb(var(--color-primary))] focus:border-[rgb(var(--color-primary))]"
                        />
                         <div className="mt-4 flex gap-2">
                           <button onClick={() => setFlowStep('select')} className="text-sm text-[rgb(var(--color-text-muted))] hover:underline">Retour</button>
                           <button onClick={() => handleSetMode('couple')} className="ml-auto px-4 py-2 bg-[rgb(var(--color-primary))] text-white font-semibold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition text-sm" disabled={!joinCode}>
                                Rejoindre
                           </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
            {renderContent()}
        </div>
    );
};

export default SyncModeSwitcher;