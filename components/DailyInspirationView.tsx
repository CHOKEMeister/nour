// components/DailyInspirationView.tsx
import React, { useState } from 'react';

// Data is included in the component file to avoid creating new files.
export interface Inspiration {
    id: number;
    text: string;
    author: string;
}

export const INSPIRATIONS: Inspiration[] = [
    { id: 1, text: "Les actions ne valent que par leurs intentions, et chaque homme n'aura que ce qu'il a eu l'intention de faire.", author: "Prophète Muhammad ﷺ (Bukhari)" },
    { id: 2, text: "Ne désespère jamais de la miséricorde d'Allah. Certes, Allah pardonne tous les péchés.", author: "Coran, Sourate Az-Zumar, 39:53" },
    { id: 3, text: "Allah n'impose à aucune âme une charge supérieure à sa capacité.", author: "Coran, Sourate Al-Baqarah, 2:286" },
    { id: 4, text: "Certes, avec la difficulté vient la facilité.", author: "Coran, Sourate Ash-Sharh, 94:6" },
    { id: 5, text: "Le plus aimé d'Allah est le plus constant dans ses bonnes œuvres, même si elles sont minimes.", author: "Prophète Muhammad ﷺ (Bukhari)" },
    { id: 6, text: "Un mot aimable est une charité.", author: "Prophète Muhammad ﷺ (Bukhari)" },
    { id: 7, text: "Le fort n'est pas celui qui terrasse les gens. Le fort est celui qui se maîtrise quand il est en colère.", author: "Prophète Muhammad ﷺ (Bukhari)" },
    { id: 8, text: "Sois dans ce monde comme un étranger ou un voyageur de passage.", author: "Prophète Muhammad ﷺ (Bukhari)" },
    { id: 9, text: "Et quiconque craint Allah, Il lui donnera une issue favorable, et lui accordera Ses dons par des moyens sur lesquels il ne comptait pas.", author: "Coran, Sourate At-Talaq, 65:2-3" },
    { id: 10, text: "La patience est une lumière.", author: "Prophète Muhammad ﷺ (Muslim)" }
];


interface ShareInspirationViewProps {
    onBack: () => void;
}

const InspirationCard: React.FC<{ inspiration: Inspiration }> = ({ inspiration }) => {
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        const shareText = `"${inspiration.text}" - ${inspiration.author}\n\nPartagé depuis l'application Nour.`;
        if (navigator.share) {
            navigator.share({
                title: 'Inspiration Quotidienne de Nour',
                text: shareText,
            }).catch(error => console.error('Erreur de partage:', error));
        } else {
            navigator.clipboard.writeText(shareText).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            });
        }
    };

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-5 rounded-xl shadow-lg">
            <blockquote className="space-y-3">
                <p className="text-lg italic text-[rgb(var(--color-text-base))]">
                    « {inspiration.text} »
                </p>
                <footer className="text-right text-sm font-semibold text-[rgb(var(--color-text-muted))]">
                    — {inspiration.author}
                </footer>
            </blockquote>
            <div className="text-right mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
                <button onClick={handleShare} className="relative px-4 py-2 text-sm font-semibold rounded-lg bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] hover:bg-[rgb(var(--color-primary-focus))] transition-transform hover:scale-105">
                    <i className="fa-solid fa-share-nodes mr-2"></i>
                    Partager
                    {copied && <span className="absolute -top-9 right-0 bg-slate-800 text-white text-xs px-2 py-1 rounded-md shadow-lg">Copié !</span>}
                </button>
            </div>
        </div>
    );
};


const ShareInspirationView: React.FC<ShareInspirationViewProps> = ({ onBack }) => {
    return (
        <div className="max-w-4xl mx-auto pb-20 md:pb-6">
            <div className="flex items-center mb-4">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    <span className="text-sm font-semibold">Retour au profil</span>
                </button>
            </div>
            
            <div className="text-center mb-8">
                <i className="fa-solid fa-paper-plane text-5xl text-[rgb(var(--color-primary))] mb-4"></i>
                <h1 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))]">Partager une Inspiration</h1>
                <p className="text-lg text-[rgb(var(--color-text-muted))] mt-2">Envoyez un message motivant à un ami ou un proche pour illuminer sa journée.</p>
            </div>

            <div className="space-y-4">
                {INSPIRATIONS.map(inspiration => <InspirationCard key={inspiration.id} inspiration={inspiration} />)}
            </div>
        </div>
    );
};

export default ShareInspirationView;
