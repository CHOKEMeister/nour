
// components/SadaqahJariyahView.tsx
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext.tsx';

// Liens vers des associations reconnues (exemples pour le contexte francophone)
const causes = [
    { 
        id: 'orphans', 
        icon: 'fa-child-reaching', 
        title: "Nourrir les orphelins", 
        description: "Fournir des repas nutritifs aux enfants dans le besoin.",
        link: "https://www.secours-islamique.org/nos-actions/enfance",
        orgName: "Secours Islamique France"
    },
    { 
        id: 'water', 
        icon: 'fa-hand-holding-droplet', 
        title: "Puits d'eau potable", 
        description: "Construire des puits pour donner accès à l'eau potable.",
        link: "https://humanappeal.fr/faire-un-don/eau",
        orgName: "Human Appeal France"
    },
    { 
        id: 'schools', 
        icon: 'fa-school', 
        title: "Éducation", 
        description: "Soutenir l'éducation pour les enfants défavorisés.",
        link: "https://humanappeal.fr/faire-un-don/parrainage-orphelins",
        orgName: "Human Appeal (Éducation)"
    },
    { 
        id: 'hospitals', 
        icon: 'fa-house-medical', 
        title: "Urgence Médicale", 
        description: "Fournir des soins médicaux dans les zones de crise (Palestine, etc.).",
        link: "https://humanappeal.fr/faire-un-don/projets/urgences",
        orgName: "Human Appeal"
    },
    { 
        id: 'trees', 
        icon: 'fa-tree', 
        title: "Plantation d'Oliviers", 
        description: "Contribuer à la reforestation et soutenir les agriculteurs.",
        link: "https://humanappeal.fr/campagnes/oliviers",
        orgName: "Human Appeal"
    },
    { 
        id: 'mosques', 
        icon: 'fa-mosque', 
        title: "Construction de mosquées", 
        description: "Participer à la construction de lieux de culte.",
        link: "https://www.secours-islamique.org/", // Lien générique faute de lien spécifique permanent
        orgName: "Secours Islamique France"
    },
];

const ActionConfigCard: React.FC<{
    icon: string;
    title: string;
    description: string;
    value: number;
    setValue: (value: number) => void;
    unit: string;
    step: number;
    max: number;
    count: number;
}> = ({ icon, title, description, value, setValue, unit, step, max, count }) => {
    const total = count * value;
    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-lg">
            <div className="flex items-start gap-4">
                <i className={`fa-solid ${icon} text-2xl text-[rgb(var(--color-primary))] mt-1 w-8 text-center`}></i>
                <div className="flex-1">
                    <h4 className="font-bold text-[rgb(var(--color-text-base))]">{title}</h4>
                    <p className="text-xs text-[rgb(var(--color-text-muted))]">{description}</p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-lg text-[rgb(var(--color-primary))]">
                        {total.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}
                    </p>
                    <p className="text-xs text-[rgb(var(--color-text-muted))]">
                        {count} × {value.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}
                    </p>
                </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
                <input
                    type="range"
                    min="0"
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="w-full h-2 bg-[rgb(var(--color-bg-muted))] rounded-lg appearance-none cursor-pointer"
                />
                <span className="font-semibold text-sm w-20 text-right">
                    {value.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}
                </span>
            </div>
        </div>
    );
};

const DonationModal: React.FC<{ 
    selectedCauses: string[], 
    totalAmount: number, 
    onClose: () => void 
}> = ({ selectedCauses, totalAmount, onClose }) => {
    const selectedCauseDetails = causes.filter(c => selectedCauses.includes(c.id));
    const amountPerCause = selectedCauseDetails.length > 0 ? totalAmount / selectedCauseDetails.length : 0;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white text-center">
                    <h3 className="text-xl font-bold">Concrétiser votre Sadaqah</h3>
                    <p className="text-emerald-100 text-sm mt-1">Montant calculé : <span className="font-bold text-white">{totalAmount.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}</span></p>
                </div>
                <div className="p-6">
                    <p className="text-sm text-[rgb(var(--color-text-muted))] mb-4 text-center">
                        Vous avez sélectionné plusieurs causes. Veuillez choisir un lien ci-dessous pour effectuer votre don directement sur le site de l'association.
                    </p>
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto">
                        {selectedCauseDetails.map(cause => (
                            <a 
                                key={cause.id}
                                href={cause.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-3 rounded-xl bg-[rgb(var(--color-bg-muted))] hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-transparent hover:border-emerald-500 transition group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-emerald-600">
                                        <i className={`fa-solid ${cause.icon}`}></i>
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">{cause.title}</p>
                                        <p className="text-[10px] text-[rgb(var(--color-text-muted))]">{cause.orgName}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block text-xs font-bold text-emerald-600">~{amountPerCause.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}</span>
                                    <i className="fa-solid fa-external-link-alt text-xs text-[rgb(var(--color-text-muted))] group-hover:text-emerald-500"></i>
                                </div>
                            </a>
                        ))}
                    </div>
                    <button onClick={onClose} className="mt-6 w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition">
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    );
};

const SadaqahJariyahView: React.FC = () => {
    const { currentUser, getHistory, surahProgress, getStreak } = useData();

    // Configuration state
    const [perPrayer, setPerPrayer] = useState(0.10);
    const [perSurah, setPerSurah] = useState(0.50);
    const [perStreakDay, setPerStreakDay] = useState(1.00);
    const [selectedCauses, setSelectedCauses] = useState<string[]>(['orphans']);
    const [showModal, setShowModal] = useState(false);

    // Data aggregation
    const monthlyHistory = useMemo(() => getHistory(currentUser.id, 30), [currentUser.id, getHistory]);
    const prayerCount = monthlyHistory.reduce((sum, day) => sum + day.prayers.filter(p => p.completed).length, 0);
    
    const userSurahProgress = surahProgress[currentUser.id] || [];
    const surahCount = userSurahProgress.filter(p => p.status === 'done').length;

    const streak = getStreak(currentUser.id);

    // Calculation
    const prayerTotal = prayerCount * perPrayer;
    const surahTotal = surahCount * perSurah;
    const streakTotal = streak.currentDays * perStreakDay;
    const grandTotal = prayerTotal + surahTotal + streakTotal;

    const toggleCause = (causeId: string) => {
        setSelectedCauses(prev => 
            prev.includes(causeId) ? prev.filter(id => id !== causeId) : [...prev, causeId]
        );
    };

    const handleDonateClick = () => {
        if (selectedCauses.length === 0) {
            alert("Veuillez sélectionner au moins une cause pour faire un don.");
            return;
        }

        if (selectedCauses.length === 1) {
            // Direct redirection if only one cause
            const cause = causes.find(c => c.id === selectedCauses[0]);
            if (cause) {
                window.open(cause.link, '_blank');
            }
        } else {
            // Show modal for multiple selection
            setShowModal(true);
        }
    };

    return (
        <div className="pb-20 md:pb-6 space-y-8 max-w-4xl mx-auto">
            {showModal && (
                <DonationModal 
                    selectedCauses={selectedCauses} 
                    totalAmount={grandTotal} 
                    onClose={() => setShowModal(false)} 
                />
            )}

            {/* Header */}
            <div className="text-center">
                 <i className="fa-solid fa-heart-circle-plus text-5xl text-emerald-500"></i>
                <h1 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))] mt-4">Sadaqah Jariyah Automatisée</h1>
                <p className="text-lg text-[rgb(var(--color-text-muted))] mt-2 max-w-2xl mx-auto">Transformez vos actions spirituelles quotidiennes en dons pour des causes qui vous tiennent à cœur.</p>
            </div>

            {/* Total Summary & CTA */}
            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 text-white p-8 rounded-2xl shadow-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                <p className="text-sm font-bold uppercase opacity-80 relative z-10">Montant suggéré ce mois-ci</p>
                <p className="text-6xl font-extrabold my-4 relative z-10">{grandTotal.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}</p>
                <p className="opacity-90 mb-8 relative z-10 text-sm max-w-md mx-auto">Basé sur {prayerCount} prières, {surahCount} sourates et {streak.currentDays} jours de série.</p>
                
                <button 
                    onClick={handleDonateClick}
                    className="w-full max-w-xs mx-auto bg-white text-emerald-600 font-bold py-4 px-6 rounded-xl shadow-lg hover:bg-emerald-50 transition-transform hover:scale-105 flex items-center justify-center gap-2 relative z-10"
                >
                    <i className="fa-solid fa-hand-holding-heart"></i>
                    Faire un don maintenant
                </button>
                 <p className="text-[10px] opacity-70 mt-4 relative z-10">Redirection sécurisée vers les sites officiels des associations.</p>
            </div>
            
            {/* Configuration */}
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))] mb-4">1. Configurez vos Micro-Dons</h2>
                    <div className="space-y-4">
                        <ActionConfigCard 
                            icon="fa-person-praying"
                            title="Par Prière Accomplie"
                            description="Chaque prière que vous validez se transforme en don."
                            value={perPrayer}
                            setValue={setPerPrayer}
                            unit="€" step={0.05} max={1}
                            count={prayerCount}
                        />
                         <ActionConfigCard 
                            icon="fa-book-quran"
                            title="Par Sourate Terminée"
                            description="Célébrez la fin de la lecture d'une sourate avec une sadaqah."
                            value={perSurah}
                            setValue={setPerSurah}
                            unit="€" step={0.25} max={5}
                            count={surahCount}
                        />
                         <ActionConfigCard 
                            icon="fa-fire"
                            title="Par Jour de Série"
                            description="Récompensez votre constance et votre discipline quotidienne."
                            value={perStreakDay}
                            setValue={setPerStreakDay}
                            unit="€" step={0.50} max={10}
                            count={streak.currentDays}
                        />
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))] mb-4">2. Choisissez vos Causes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {causes.map(cause => {
                            const isSelected = selectedCauses.includes(cause.id);
                            return (
                                <button
                                    key={cause.id}
                                    onClick={() => toggleCause(cause.id)}
                                    className={`text-left p-4 rounded-xl shadow-lg transition-all duration-200 h-full relative overflow-hidden ${isSelected ? 'bg-teal-500/10 ring-2 ring-inset ring-[rgb(var(--color-primary))]' : 'bg-[rgb(var(--color-bg-card))] hover:bg-[rgb(var(--color-bg-muted))]'}`}
                                >
                                    <div className="flex justify-between items-start relative z-10">
                                        <i className={`fa-solid ${cause.icon} text-2xl ${isSelected ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}></i>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-[rgb(var(--color-primary))] border-[rgb(var(--color-primary))]' : 'border-slate-300'}`}>
                                            {isSelected && <i className="fa-solid fa-check text-white text-xs"></i>}
                                        </div>
                                    </div>
                                    <h4 className="font-bold mt-3 relative z-10">{cause.title}</h4>
                                    <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1 relative z-10">{cause.description}</p>
                                    <p className="text-[10px] text-[rgb(var(--color-primary))] mt-2 font-bold opacity-80">{cause.orgName}</p>
                                </button>
                            );
                        })}
                    </div>
                    <p className="text-xs text-center text-[rgb(var(--color-text-muted))] mt-4">
                        <i className="fa-solid fa-circle-info mr-1"></i>
                        Si plusieurs causes sont sélectionnées, nous vous proposerons les liens pour chacune d'elles lors du paiement.
                    </p>
                </div>
            </div>

            {/* Impact Tracking Placeholder */}
            <div className="space-y-6">
                 <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))] mb-4">3. Suivez votre Impact</h2>
                     <div className="bg-[rgb(var(--color-bg-card))] p-8 rounded-xl shadow-lg text-center opacity-80 border-2 border-dashed border-[rgb(var(--color-border))]">
                         <i className="fa-solid fa-chart-pie text-4xl text-[rgb(var(--color-text-muted))] mb-3"></i>
                        <p className="font-semibold text-[rgb(var(--color-text-base))]">Historique des dons</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Cette section affichera l'historique de vos redirections vers les sites de dons pour vous aider à suivre votre générosité.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SadaqahJariyahView;
