
import React, { useState, useMemo } from 'react';
import { HADITHS } from '../data/hadith-data.ts';
import { Hadith, HadithCategory } from '../types.ts';
import { useData } from '../context/DataContext.tsx';

interface HadithViewProps {
    onBack: () => void;
}

const CATEGORIES: { id: HadithCategory | 'all', label: string, icon: string, color: string }[] = [
    { id: 'all', label: 'Tout', icon: 'fa-layer-group', color: 'bg-slate-500' },
    { id: 'faith', label: 'Foi (Iman)', icon: 'fa-moon', color: 'bg-indigo-500' },
    { id: 'manners', label: 'Comportement', icon: 'fa-hand-holding-heart', color: 'bg-emerald-500' },
    { id: 'heart', label: 'Cœur & Âme', icon: 'fa-heart', color: 'bg-rose-500' },
    { id: 'family', label: 'Famille', icon: 'fa-people-roof', color: 'bg-amber-500' },
    { id: 'worship', label: 'Adoration', icon: 'fa-person-praying', color: 'bg-teal-500' },
    { id: 'knowledge', label: 'Savoir', icon: 'fa-book-open', color: 'bg-blue-500' },
];

const HadithCard: React.FC<{ hadith: Hadith }> = ({ hadith }) => {
    const { markHadithAsRead, readHadithIds } = useData();
    const [isLiked, setIsLiked] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    
    const isRead = readHadithIds.includes(hadith.id);

    const handleCopy = () => {
        navigator.clipboard.writeText(`${hadith.text}\n\n— ${hadith.source}`);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleMarkRead = () => {
        markHadithAsRead(hadith.id);
    };

    const categoryColor = CATEGORIES.find(c => c.id === hadith.category)?.color.replace('bg-', 'text-') || 'text-slate-500';
    const categoryBg = CATEGORIES.find(c => c.id === hadith.category)?.color || 'bg-slate-500';

    return (
        <div className={`bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-sm border transition-all duration-300 group overflow-hidden ${isRead ? 'border-green-200 opacity-80' : 'border-[rgb(var(--color-border))] hover:shadow-md'}`}>
            {/* Header Badge */}
            <div className="flex justify-between items-center px-5 pt-5">
                <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${categoryColor}`}>
                    <span className={`w-2 h-2 rounded-full ${categoryBg}`}></span>
                    {CATEGORIES.find(c => c.id === hadith.category)?.label || 'Hadith'}
                </div>
                <div className="flex items-center gap-2">
                    {isRead && (
                        <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <i className="fa-solid fa-check"></i> Lu
                        </span>
                    )}
                    {hadith.grade && (
                        <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-green-200 flex items-center gap-1">
                            <i className="fa-solid fa-circle-check"></i> {hadith.grade}
                        </span>
                    )}
                </div>
            </div>

            <div className="p-5 space-y-4">
                {/* Arabic Text */}
                {hadith.arabic && (
                    <p className="text-xl md:text-2xl font-serif text-right text-[rgb(var(--color-text-base))] leading-loose opacity-90" dir="rtl">
                        {hadith.arabic}
                    </p>
                )}

                {/* Translation */}
                <blockquote className="relative pl-4 border-l-4 border-[rgb(var(--color-border))]">
                    <p className="text-base md:text-lg text-[rgb(var(--color-text-base))] leading-relaxed font-medium">
                        « {hadith.text} »
                    </p>
                </blockquote>

                {/* Footer */}
                <div className="flex items-end justify-between pt-2">
                    <div>
                        <p className="text-sm font-bold text-[rgb(var(--color-text-muted))]">— {hadith.source}</p>
                        {hadith.tags && (
                            <div className="flex gap-2 mt-2">
                                {hadith.tags.map(tag => (
                                    <span key={tag} className="text-[10px] text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] px-2 py-1 rounded-md">#{tag}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions Toolbar */}
            <div className="bg-[rgb(var(--color-bg-muted))] px-5 py-3 flex justify-end gap-3 border-t border-[rgb(var(--color-border))]">
                <button 
                    onClick={handleMarkRead}
                    disabled={isRead}
                    className={`p-2 rounded-full transition-colors ${isRead ? 'text-green-500 cursor-default' : 'text-[rgb(var(--color-text-muted))] hover:text-green-500 hover:bg-[rgb(var(--color-bg-card))]'}`}
                    title={isRead ? "Déjà lu" : "Marquer comme lu"}
                >
                    <i className={`fa-solid ${isRead ? 'fa-circle-check' : 'fa-check'}`}></i>
                </button>
                <button 
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-2 rounded-full transition-colors ${isLiked ? 'text-red-500 bg-red-50' : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-card))]'}`}
                    title="Ajouter aux favoris"
                >
                    <i className={`fa-${isLiked ? 'solid' : 'regular'} fa-heart`}></i>
                </button>
                <button 
                    onClick={handleCopy}
                    className="p-2 rounded-full text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-card))] hover:text-[rgb(var(--color-primary))] transition-colors relative"
                    title="Copier le texte"
                >
                    <i className={`fa-solid ${isCopied ? 'fa-check text-green-500' : 'fa-copy'}`}></i>
                </button>
            </div>
        </div>
    );
};

const HeroHadith: React.FC<{ hadith: Hadith }> = ({ hadith }) => {
    return (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white shadow-2xl mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                {/* Pattern Overlay */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
            </div>

            <div className="relative z-10 p-8 md:p-10 flex flex-col items-center text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
                    <i className="fa-solid fa-star text-yellow-400 mr-2"></i> Hadith du Moment
                </span>
                
                {hadith.arabic && (
                    <p className="text-2xl md:text-3xl font-serif mb-6 leading-loose drop-shadow-md opacity-90" dir="rtl">
                        {hadith.arabic}
                    </p>
                )}
                
                <p className="text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-6">
                    « {hadith.text} »
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-indigo-200">
                    <i className="fa-solid fa-book-open"></i>
                    <span>{hadith.source}</span>
                </div>
            </div>
        </div>
    );
};

const HadithView: React.FC<HadithViewProps> = ({ onBack }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<HadithCategory | 'all'>('all');
    
    // Random hadith for Hero section (stable per session ideally, but random for now)
    const heroHadith = useMemo(() => HADITHS[Math.floor(Math.random() * HADITHS.length)], []);

    const filteredHadiths = useMemo(() => {
        return HADITHS.filter(hadith => {
            const matchesSearch = 
                hadith.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                hadith.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (hadith.tags && hadith.tags.some(t => t.includes(searchTerm.toLowerCase())));
            
            const matchesCategory = selectedCategory === 'all' || hadith.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    return (
        <div className="max-w-5xl mx-auto pb-24 md:pb-10 min-h-screen">
            
            {/* Top Navigation */}
            <div className="flex items-center justify-between py-6 px-2">
                <button onClick={onBack} className="flex items-center gap-2 text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors group">
                    <div className="w-8 h-8 rounded-full bg-[rgb(var(--color-bg-card))] flex items-center justify-center shadow-sm group-hover:shadow-md transition-all border border-[rgb(var(--color-border))]">
                        <i className="fa-solid fa-arrow-left"></i>
                    </div>
                    <span className="font-bold text-sm">Retour</span>
                </button>
                <h1 className="text-xl font-extrabold text-[rgb(var(--color-text-base))] font-serif tracking-wide">Majlis Al-Hadith</h1>
                <div className="w-8"></div> {/* Spacer for centering */}
            </div>

            {/* Hero Section */}
            <HeroHadith hadith={heroHadith} />

            {/* Controls Section - Sticky & Borderless */}
            <div className="sticky top-[60px] z-20 bg-[rgba(var(--color-bg-base),0.95)] backdrop-blur-xl py-4 mb-6 transition-all border-none">
                <div className="space-y-4">
                    {/* Search Bar */}
                    <div className="relative max-w-2xl mx-auto">
                        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-muted))]"></i>
                        <input 
                            type="text" 
                            placeholder="Rechercher par mot-clé, thème ou source..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] focus:ring-2 focus:ring-[rgb(var(--color-primary))] focus:border-transparent shadow-sm text-sm font-medium transition-shadow"
                        />
                    </div>

                    {/* Category Filters */}
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-2 justify-start md:justify-center">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                                    selectedCategory === cat.id
                                    ? `${cat.color} text-white border-transparent shadow-md transform scale-105`
                                    : 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-muted))] border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-bg-muted))]'
                                }`}
                            >
                                <i className={`fa-solid ${cat.icon}`}></i>
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Hadith Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                {filteredHadiths.length > 0 ? (
                    filteredHadiths.map(hadith => (
                        <HadithCard key={hadith.id} hadith={hadith} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20">
                        <div className="w-20 h-20 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fa-solid fa-scroll text-3xl text-[rgb(var(--color-text-muted))] opacity-50"></i>
                        </div>
                        <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))]">Aucun hadith trouvé</h3>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">Essayez d'autres mots-clés ou changez de catégorie.</p>
                        <button 
                            onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                            className="mt-4 px-6 py-2 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition"
                        >
                            Réinitialiser
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HadithView;
