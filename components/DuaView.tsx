
import React, { useState, useMemo } from 'react';
import { DUA_THEMES, DUAS } from '../data/dua-data.ts';
import { useData } from '../context/DataContext.tsx';
import { Dua, DuaTheme } from '../types.ts';

// --- SUB-COMPONENTS ---

// 1. Immersive Mode Component (Silent / Visual Only)
const ImmersivePlayer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [scene, setScene] = useState<'kaaba' | 'nature' | 'sky'>('kaaba');
    const [currentDuaIndex, setCurrentDuaIndex] = useState(0);
    
    const immersiveDuas = useMemo(() => DUAS.slice(0, 15), []); // A subset for demo
    const activeDua = immersiveDuas[currentDuaIndex];

    const backgrounds = {
        kaaba: "bg-gradient-to-b from-slate-900 via-slate-800 to-black",
        nature: "bg-gradient-to-b from-emerald-900 via-teal-800 to-cyan-900",
        sky: "bg-gradient-to-b from-indigo-900 via-purple-900 to-black"
    };

    const nextDua = () => {
        setCurrentDuaIndex((prev) => (prev + 1) % immersiveDuas.length);
    };

    const prevDua = () => {
        setCurrentDuaIndex((prev) => (prev - 1 + immersiveDuas.length) % immersiveDuas.length);
    };

    return (
        <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center text-white ${backgrounds[scene]} transition-colors duration-1000 safe-pb`}>
            {/* Ambience Overlay */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {scene === 'kaaba' && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full animate-pulse-slow"></div>}
                {scene === 'sky' && [...Array(20)].map((_, i) => (
                    <div key={i} className="absolute bg-white rounded-full animate-twinkle" style={{
                        top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, 
                        width: `${Math.random() * 3}px`, height: `${Math.random() * 3}px`,
                        animationDelay: `${Math.random() * 5}s`
                    }}></div>
                ))}
                {scene === 'nature' && <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>}
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-2xl px-6 text-center flex flex-col h-full justify-center animate-fade-in">
                <div className="mt-12 opacity-70 text-xs tracking-[0.3em] uppercase font-bold">Mode Immersif • {activeDua.context || "Méditation"}</div>
                
                <div className="flex-1 flex flex-col justify-center space-y-8 py-6">
                    <p className="text-3xl md:text-5xl font-serif leading-relaxed drop-shadow-lg" dir="rtl">
                        {activeDua.arabic}
                    </p>
                    <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
                        {activeDua.translation}
                    </p>
                </div>

                {/* Controls */}
                <div className="pb-20 md:pb-10">
                    <div className="flex items-center justify-center gap-8 mb-8">
                        <button onClick={prevDua} className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm transition transform active:scale-95">
                            <i className="fa-solid fa-chevron-left text-xl"></i>
                        </button>
                        
                        <div className="flex flex-col items-center">
                            <span className="text-sm font-mono opacity-60 mb-1">
                                {currentDuaIndex + 1} / {immersiveDuas.length}
                            </span>
                            <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-white/50 transition-all duration-300" style={{ width: `${((currentDuaIndex + 1) / immersiveDuas.length) * 100}%` }}></div>
                            </div>
                        </div>

                        <button onClick={nextDua} className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm transition transform active:scale-95">
                            <i className="fa-solid fa-chevron-right text-xl"></i>
                        </button>
                    </div>

                    {/* Footer Options */}
                    <div className="flex justify-center gap-3 bg-black/30 p-2 rounded-full backdrop-blur-md mx-auto w-fit">
                        <button onClick={() => setScene('kaaba')} className={`w-8 h-8 rounded-full flex items-center justify-center transition ${scene === 'kaaba' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}><i className="fa-solid fa-kaaba text-xs"></i></button>
                        <button onClick={() => setScene('nature')} className={`w-8 h-8 rounded-full flex items-center justify-center transition ${scene === 'nature' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}><i className="fa-solid fa-leaf text-xs"></i></button>
                        <button onClick={() => setScene('sky')} className={`w-8 h-8 rounded-full flex items-center justify-center transition ${scene === 'sky' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}><i className="fa-solid fa-cloud-moon text-xs"></i></button>
                    </div>
                </div>
            </div>

            <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 text-white/80 hover:bg-black/40 hover:text-white transition z-50">
                <i className="fa-solid fa-xmark text-lg"></i>
            </button>
        </div>
    );
};

// 2. Learning Mode (Flashcards)
const LearningMode: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [flipped, setFlipped] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const learningDuas = useMemo(() => DUAS.slice(0, 3), []); // Mock learning set
    const current = learningDuas[currentIndex];

    const handleRate = (difficulty: 'easy' | 'medium' | 'hard') => {
        setFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % learningDuas.length);
        }, 300);
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-slate-900 flex flex-col">
            <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-800 shadow-sm">
                <h3 className="font-bold text-lg">Apprentissage Espacé</h3>
                <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:text-slate-400"><i className="fa-solid fa-times"></i></button>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-md perspective-1000 h-96 cursor-pointer group" onClick={() => setFlipped(!flipped)}>
                    <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${flipped ? 'rotate-y-180' : ''}`}>
                        {/* Front (Arabic) */}
                        <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-8 text-center">
                            <span className="text-xs font-bold uppercase text-teal-500 mb-4">Question</span>
                            <p className="text-3xl font-serif leading-loose" dir="rtl">{current.arabic}</p>
                            <p className="text-sm text-slate-400 mt-8 animate-pulse">Appuyez pour retourner</p>
                        </div>
                        
                        {/* Back (Translation) */}
                        <div className="absolute inset-0 backface-hidden bg-teal-600 text-white rounded-3xl shadow-xl rotate-y-180 flex flex-col items-center justify-center p-8 text-center">
                            <span className="text-xs font-bold uppercase text-teal-200 mb-4">Réponse</span>
                            <p className="text-lg font-medium">{current.translation}</p>
                            <div className="mt-4 p-3 bg-white/10 rounded-lg">
                                <p className="text-sm italic opacity-90">{current.transliteration}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {flipped && (
                    <div className="flex gap-3 mt-10 w-full max-w-md animate-slide-in-up">
                        <button onClick={(e) => {e.stopPropagation(); handleRate('hard');}} className="flex-1 py-3 bg-red-100 text-red-700 font-bold rounded-xl hover:bg-red-200 transition">Difficile</button>
                        <button onClick={(e) => {e.stopPropagation(); handleRate('medium');}} className="flex-1 py-3 bg-yellow-100 text-yellow-700 font-bold rounded-xl hover:bg-yellow-200 transition">Moyen</button>
                        <button onClick={(e) => {e.stopPropagation(); handleRate('easy');}} className="flex-1 py-3 bg-green-100 text-green-700 font-bold rounded-xl hover:bg-green-200 transition">Facile</button>
                    </div>
                )}
            </div>
        </div>
    );
};

// 3. Enhanced Dua Card
const EnhancedDuaCard: React.FC<{ dua: Dua }> = ({ dua }) => {
    const { isDuaFavorite, toggleFavoriteDua } = useData();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [feedbackScore, setFeedbackScore] = useState<number | null>(null);
    const isFavorite = isDuaFavorite(dua.id);

    const toggleExpand = () => setIsExpanded(!isExpanded);

    const handlePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isPlaying) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        } else {
            const utterance = new SpeechSynthesisUtterance(dua.arabic);
            utterance.lang = 'ar-SA';
            utterance.onend = () => setIsPlaying(false);
            window.speechSynthesis.speak(utterance);
            setIsPlaying(true);
        }
    };

    const handleRecord = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsRecording(true);
        setFeedbackScore(null);
        // Simulate recording delay
        setTimeout(() => {
            setIsRecording(false);
            setFeedbackScore(Math.floor(Math.random() * 20) + 80); // Random score 80-100
        }, 3000);
    };

    return (
        <div className={`bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-sm border border-[rgb(var(--color-border))] transition-all duration-300 ${isExpanded ? 'ring-2 ring-[rgb(var(--color-primary))] shadow-lg' : 'hover:shadow-md'}`}>
            {/* Minimized Header */}
            <div className="p-4 cursor-pointer" onClick={toggleExpand}>
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isFavorite ? 'bg-red-100 text-red-500' : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))]'}`}>
                            <i className={`fa-solid ${isFavorite ? 'fa-heart' : 'fa-hands-praying'}`}></i>
                        </div>
                        <div>
                            <h4 className="font-bold text-[rgb(var(--color-text-base))] line-clamp-1">{dua.translation.substring(0, 30)}...</h4>
                            {dua.context && <p className="text-xs text-[rgb(var(--color-text-muted))]">{dua.context}</p>}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={(e) => { e.stopPropagation(); toggleFavoriteDua(dua.id); }} className={`p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] ${isFavorite ? 'text-red-500' : 'text-slate-400'}`}>
                            <i className={`fa-${isFavorite ? 'solid' : 'regular'} fa-heart`}></i>
                        </button>
                        <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''} mt-2`}></i>
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-[rgb(var(--color-border))] animate-fade-in">
                    <div className="py-6 space-y-4">
                        <p className="text-2xl md:text-3xl font-serif text-right text-[rgb(var(--color-text-base))] leading-loose" dir="rtl">
                            {dua.arabic}
                        </p>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg border-l-4 border-[rgb(var(--color-primary))]">
                            <p className="text-sm italic text-[rgb(var(--color-text-base))]">{dua.transliteration}</p>
                        </div>
                        <p className="text-sm text-[rgb(var(--color-text-base))] leading-relaxed">{dua.translation}</p>
                        <p className="text-xs text-[rgb(var(--color-text-muted))] text-right">— {dua.source}</p>
                    </div>

                    {/* Actions Toolbar */}
                    <div className="flex flex-wrap gap-3 mt-2">
                        <button 
                            onClick={handlePlay}
                            className="flex-1 py-2 rounded-lg bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] text-xs font-bold flex items-center justify-center gap-2 transition"
                        >
                            <i className={`fa-solid ${isPlaying ? 'fa-stop' : 'fa-play'} text-[rgb(var(--color-primary))]`}></i>
                            {isPlaying ? 'Stop' : 'Écouter'}
                        </button>
                        
                        <button 
                            onClick={handleRecord}
                            disabled={isRecording}
                            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition ${
                                isRecording ? 'bg-red-100 text-red-600 animate-pulse' : 
                                feedbackScore ? 'bg-green-100 text-green-700' :
                                'bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))]'
                            }`}
                        >
                            {isRecording ? (
                                <><i className="fa-solid fa-microphone"></i> Enregistrement...</>
                            ) : feedbackScore ? (
                                <><i className="fa-solid fa-check"></i> Score: {feedbackScore}%</>
                            ) : (
                                <><i className="fa-solid fa-microphone-lines"></i> Pratiquer</>
                            )}
                        </button>

                        <button className="px-3 py-2 rounded-lg bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] text-slate-500">
                            <i className="fa-solid fa-share-nodes"></i>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- MAIN PAGE ---

const DuaView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'forYou' | 'library' | 'favorites'>('forYou');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [showImmersive, setShowImmersive] = useState(false);
    const [showLearning, setShowLearning] = useState(false);

    const { currentUser, isDuaFavorite } = useData();

    // Context Logic (Mock)
    const timeOfDay = new Date().getHours();
    const isMorning = timeOfDay >= 5 && timeOfDay < 12;
    const isEvening = timeOfDay >= 17 && timeOfDay < 21;
    const greeting = isMorning ? "Sabah el Kheir" : isEvening ? "Bonsoir" : "Salam";

    const filteredDuas = DUAS.filter(dua => {
        const matchesSearch = dua.translation.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              dua.tags?.some(t => t.includes(searchQuery.toLowerCase()));
        const matchesCategory = selectedCategory ? dua.themeId === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    const suggestedDuas = DUAS.filter(d => {
        if (isMorning && d.tags?.includes('morning')) return true;
        if (isEvening && d.tags?.includes('evening')) return true;
        return d.tags?.includes('daily');
    }).slice(0, 3);

    const favoriteDuas = DUAS.filter(dua => isDuaFavorite(dua.id));

    return (
        <div className="pb-24 md:pb-6 min-h-screen relative">
            {showImmersive && <ImmersivePlayer onClose={() => setShowImmersive(false)} />}
            {showLearning && <LearningMode onClose={() => setShowLearning(false)} />}

            {/* Top Nav */}
            <div className="sticky top-0 z-20 bg-[rgb(var(--color-bg-base))] pt-4 pb-2 px-1">
                <div className="flex bg-[rgb(var(--color-bg-muted))] p-1 rounded-xl mb-4 shadow-inner overflow-x-auto scrollbar-hide">
                    <button onClick={() => setActiveTab('forYou')} className={`flex-1 min-w-[80px] py-2.5 text-xs font-bold rounded-lg transition-all ${activeTab === 'forYou' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Pour Toi</button>
                    <button onClick={() => setActiveTab('library')} className={`flex-1 min-w-[80px] py-2.5 text-xs font-bold rounded-lg transition-all ${activeTab === 'library' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Bibliothèque</button>
                    <button onClick={() => setActiveTab('favorites')} className={`flex-1 min-w-[80px] py-2.5 text-xs font-bold rounded-lg transition-all ${activeTab === 'favorites' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Favoris</button>
                    <button onClick={() => setShowImmersive(true)} className={`flex-1 min-w-[80px] py-2.5 text-xs font-bold rounded-lg transition-all text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20`}><i className="fa-solid fa-vr-cardboard mr-1"></i> Immersif</button>
                </div>
            </div>

            {/* CONTENT: FOR YOU */}
            {activeTab === 'forYou' && (
                <div className="space-y-6 animate-fade-in px-1">
                    {/* Hero Greeting */}
                    <div className="bg-gradient-to-br from-[rgb(var(--color-primary))] to-teal-600 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                        <p className="text-sm font-medium opacity-90 mb-1">{greeting}, {currentUser.displayName}</p>
                        <h2 className="text-2xl font-bold mb-4">Moment de Sérénité</h2>
                        
                        {/* Urgent/Contextual Suggestion */}
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-white">Recommandé</span>
                                <i className="fa-regular fa-clock text-white/80"></i>
                            </div>
                            <h3 className="font-serif text-xl mb-1">"{suggestedDuas[0]?.translation.substring(0, 40)}..."</h3>
                            <button onClick={() => setShowImmersive(true)} className="mt-3 w-full py-2 bg-white text-teal-700 font-bold rounded-lg text-sm hover:bg-teal-50 transition">
                                <i className="fa-solid fa-play mr-2"></i> Pratiquer maintenant
                            </button>
                        </div>
                    </div>

                    {/* Routine Tracker */}
                    <div>
                        <div className="flex justify-between items-center mb-3 px-2">
                            <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Ta Routine</h3>
                            <span className="text-xs font-bold text-[rgb(var(--color-primary))]">2/5 complétées</span>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl p-4 shadow-sm border border-[rgb(var(--color-border))] space-y-3">
                            {[
                                { time: '06:30', label: 'Dua du Réveil', done: true },
                                { time: '13:00', label: 'Avant Manger', done: false },
                                { time: '18:45', label: 'Dua du Soir', done: true },
                                { time: '22:30', label: 'Avant Dormir', done: false },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${item.done ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-300'}`}>
                                        {item.done && <i className="fa-solid fa-check fa-xs"></i>}
                                    </button>
                                    <span className={`text-xs font-mono text-slate-400 ${item.done ? 'line-through' : ''}`}>{item.time}</span>
                                    <span className={`text-sm font-medium ${item.done ? 'text-slate-400 line-through' : 'text-[rgb(var(--color-text-base))]'}`}>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Learning Call to Action */}
                    <div onClick={() => setShowLearning(true)} className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition hover:scale-[1.02]">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-lg mb-1">Apprendre une Dua</h3>
                                <p className="text-sm opacity-90">Progresse à ton rythme (5min/jour)</p>
                            </div>
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                                <i className="fa-solid fa-brain"></i>
                            </div>
                        </div>
                        <div className="mt-4 w-full bg-black/10 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-white h-full w-3/5"></div>
                        </div>
                        <p className="text-[10px] mt-1 font-bold text-right">Niveau 3 • 60%</p>
                    </div>
                </div>
            )}

            {/* CONTENT: LIBRARY */}
            {activeTab === 'library' && (
                <div className="space-y-6 animate-slide-in-right px-1">
                    {/* Search */}
                    <div className="relative">
                        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                        <input 
                            type="text" 
                            placeholder="Rechercher (ex: 'examen', 'tristesse')..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] focus:ring-2 focus:ring-[rgb(var(--color-primary))] text-sm"
                        />
                    </div>

                    {/* Categories Grid */}
                    {!searchQuery && (
                        <div>
                            <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))] mb-3 px-2">Catégories</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {DUA_THEMES.map(theme => (
                                    <button 
                                        key={theme.id}
                                        onClick={() => setSelectedCategory(selectedCategory === theme.id ? null : theme.id)}
                                        className={`p-3 rounded-xl text-left transition-all border ${selectedCategory === theme.id ? 'ring-2 ring-[rgb(var(--color-primary))] shadow-md transform scale-105' : 'border-transparent hover:shadow-sm'}`}
                                        style={{ background: selectedCategory === theme.id ? 'rgb(var(--color-bg-card))' : 'rgb(var(--color-bg-card))' }} // Fallback styling
                                    >
                                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${theme.colorClass || 'from-slate-400 to-slate-600'} flex items-center justify-center text-white shadow-sm mb-2`}>
                                            <i className={theme.icon}></i>
                                        </div>
                                        <span className="text-xs font-bold text-[rgb(var(--color-text-base))]">{theme.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* List */}
                    <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))] mb-3 px-2">
                            {searchQuery ? 'Résultats' : selectedCategory ? DUA_THEMES.find(t => t.id === selectedCategory)?.name : 'Populaires'}
                        </h3>
                        <div className="space-y-4">
                            {filteredDuas.length > 0 ? (
                                filteredDuas.map(dua => <EnhancedDuaCard key={dua.id} dua={dua} />)
                            ) : (
                                <div className="text-center py-10 text-[rgb(var(--color-text-muted))]">
                                    <i className="fa-solid fa-filter text-3xl mb-2 opacity-50"></i>
                                    <p>Aucune dua trouvée.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* CONTENT: FAVORITES */}
            {activeTab === 'favorites' && (
                <div className="space-y-6 animate-slide-in-right px-1">
                    <div className="flex justify-between items-center px-2">
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">Mes Duas Favorites</h3>
                        <span className="text-xs font-bold bg-[rgb(var(--color-primary))] text-white px-2 py-1 rounded-full">{favoriteDuas.length}</span>
                    </div>

                    {favoriteDuas.length > 0 ? (
                        <div className="space-y-4">
                            {favoriteDuas.map(dua => <EnhancedDuaCard key={dua.id} dua={dua} />)}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-20 h-20 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fa-regular fa-heart text-4xl text-[rgb(var(--color-text-muted))] opacity-50"></i>
                            </div>
                            <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))]">Aucun favori pour le moment</h3>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-2 px-6">
                                Explorez la bibliothèque et cliquez sur le cœur <i className="fa-regular fa-heart"></i> pour ajouter des Duas ici.
                            </p>
                            <button 
                                onClick={() => setActiveTab('library')} 
                                className="mt-6 px-6 py-2 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition"
                            >
                                Explorer les Duas
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DuaView;
