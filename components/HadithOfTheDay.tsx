import React, { useState, useMemo } from 'react';
import { HADITHS } from '../data/hadith-data.ts';

const HadithOfTheDay: React.FC = () => {
    const getDayOfYear = () => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
        const oneDay = 1000 * 60 * 60 * 24;
        return Math.floor(diff / oneDay);
    };

    const initialHadith = useMemo(() => {
        const dayOfYear = getDayOfYear();
        const index = dayOfYear % HADITHS.length;
        return HADITHS[index];
    }, []);

    const [hadith, setHadith] = useState(initialHadith);
    const [copied, setCopied] = useState(false);

    const handleNewHadith = () => {
        let newHadith;
        do {
            newHadith = HADITHS[Math.floor(Math.random() * HADITHS.length)];
        } while (newHadith.id === hadith.id);
        setHadith(newHadith);
    };

    const handleShare = () => {
        const textToCopy = `"${hadith.text}" - ${hadith.source}`;
        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="bg-[rgb(var(--color-bg-card))] rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                    <i className="fa-solid fa-book-open text-xl text-[rgb(var(--color-primary))]"></i>
                    <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Hadith du Jour</h3>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={handleShare} title="Partager" className="relative p-2 w-9 h-9 flex items-center justify-center rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                        <i className="fa-solid fa-share-nodes text-[rgb(var(--color-text-muted))]"></i>
                        {copied && <span className="absolute -top-6 right-0 bg-slate-800 text-white text-xs px-2 py-1 rounded">Copié !</span>}
                    </button>
                    <button onClick={handleNewHadith} title="Nouveau Hadith" className="p-2 w-9 h-9 flex items-center justify-center rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                        <i className="fa-solid fa-sync text-[rgb(var(--color-text-muted))]"></i>
                    </button>
                </div>
            </div>
            <blockquote className="space-y-3">
                <p className="text-lg italic text-[rgb(var(--color-text-base))]">
                    « {hadith.text} »
                </p>
                <footer className="text-right text-sm font-semibold text-[rgb(var(--color-text-muted))]">
                    — {hadith.source}
                </footer>
            </blockquote>
        </div>
    );
};

export default HadithOfTheDay;
