
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext.tsx';
import { GoogleGenAI, Type } from "@google/genai";
import { PRAYER_NAMES, PrayerName } from '../types.ts';
import type { View } from '../types';

// --- TYPES ---

type InsightType = 'risk' | 'opportunity' | 'correlation' | 'achievement';

interface AIInsight {
    id: string;
    type: InsightType;
    title: string;
    description: string;
    confidenceScore: number; // 0 to 100
    actionLabel?: string;
    icon: string;
}

interface SpiritualInsightsProps {
    onNavigate: (view: View) => void;
}

// --- CONFIGURATION ---

const INSIGHT_STYLES: Record<InsightType, { color: string, bg: string, border: string, iconDefault: string }> = {
    risk: { color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200', iconDefault: 'fa-triangle-exclamation' },
    opportunity: { color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200', iconDefault: 'fa-rocket' },
    correlation: { color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', border: 'border-indigo-200', iconDefault: 'fa-diagram-project' },
    achievement: { color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', border: 'border-rose-200', iconDefault: 'fa-trophy' }
};

const SpiritualInsights: React.FC<SpiritualInsightsProps> = ({ onNavigate }) => {
    const { currentUser, getHistory, getStreak, quranCompletion } = useData();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [insights, setInsights] = useState<AIInsight[]>([]);
    const [lastAnalysisDate, setLastAnalysisDate] = useState<number | null>(null);
    const cardsContainerRef = useRef<HTMLDivElement>(null);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);

    // --- DATA PREPARATION ---
    // Prepare data for the AI model
    const prepareAnalysisContext = () => {
        const history = getHistory(currentUser.id, 14); // Last 2 weeks
        const streak = getStreak(currentUser.id);
        const quran = quranCompletion(currentUser.id);
        
        // Simplify history for token efficiency
        const simplifiedHistory = history.map(h => ({
            date: h.date,
            completed: h.prayers.filter(p => p.completed).map(p => p.name),
            missed: h.prayers.filter(p => !p.completed).map(p => p.name),
            total: h.prayers.filter(p => p.completed).length
        }));

        return JSON.stringify({
            user_name: currentUser.displayName,
            streak_days: streak.currentDays,
            quran_progress_percent: quran,
            prayer_logs_last_14_days: simplifiedHistory,
            current_time: new Date().toLocaleTimeString(),
            current_day: new Date().toLocaleDateString('en-US', { weekday: 'long' })
        });
    };

    // --- AI GENERATION ---
    const runAIAnalysis = async () => {
        if (isAnalyzing) return;
        setIsAnalyzing(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            const contextData = prepareAnalysisContext();

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [
                    {
                        role: 'user',
                        parts: [{ 
                            text: `Tu es un Data Scientist Spirituel expert. Analyse les données JSON suivantes d'un utilisateur musulman. 
                            
                            Ton but : Détecter des patterns subtils, des risques de baisse de foi, ou des opportunités d'amélioration.
                            
                            Données : ${contextData}

                            Règles d'analyse :
                            1. Cherche des corrélations (ex: "Le lundi est souvent difficile pour le Fajr").
                            2. Identifie des risques de rupture de série (ex: "Après 3 jours parfaits, tendance au relâchement").
                            3. Propose des actions concrètes.
                            4. Sois bienveillant mais analytique.

                            Génère exactement 4 insights distincts en JSON.` 
                        }]
                    }
                ],
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: { type: Type.STRING },
                                type: { type: Type.STRING, enum: ['risk', 'opportunity', 'correlation', 'achievement'] },
                                title: { type: Type.STRING },
                                description: { type: Type.STRING },
                                confidenceScore: { type: Type.NUMBER, description: "Score from 0 to 100 indicating AI confidence in this pattern" },
                                actionLabel: { type: Type.STRING },
                                icon: { type: Type.STRING, description: "FontAwesome class name, e.g., 'fa-fire'" }
                            },
                            required: ['id', 'type', 'title', 'description', 'confidenceScore', 'icon']
                        }
                    }
                }
            });

            if (response.text) {
                const newInsights = JSON.parse(response.text) as AIInsight[];
                setInsights(newInsights);
                setLastAnalysisDate(Date.now());
            }

        } catch (error) {
            console.error("AI Analysis Failed:", error);
            // Fallback static insight in case of error
            setInsights([{
                id: 'err-1',
                type: 'risk',
                title: 'Analyse indisponible',
                description: 'Vérifiez votre connexion pour obtenir des insights personnalisés par IA.',
                confidenceScore: 0,
                icon: 'fa-wifi',
                actionLabel: 'Réessayer'
            }]);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Initial load (or manual trigger)
    useEffect(() => {
        if (insights.length === 0) {
            runAIAnalysis();
        }
    }, []);

    const handleScroll = () => {
        if(cardsContainerRef.current) {
            const container = cardsContainerRef.current;
            const scrollLeft = container.scrollLeft;
            const cardWidth = container.children[0].clientWidth;
            const newIndex = Math.round(scrollLeft / cardWidth);
            setCurrentCardIndex(newIndex);
        }
    }

    const handleActionClick = (insight: AIInsight) => {
        const label = insight.actionLabel?.toLowerCase() || "";
        const title = insight.title.toLowerCase();

        if (label.includes('coran') || label.includes('verset') || label.includes('lire') || title.includes('coran')) {
            onNavigate('quran-read');
        } else if (label.includes('prière') || label.includes('salat') || title.includes('prière')) {
            onNavigate('dashboard'); // Often dashboard is best for logging prayer
        } else if (label.includes('dua') || label.includes('invocation')) {
            onNavigate('dua');
        } else if (label.includes('tasbih') || label.includes('dhikr')) {
            onNavigate('tasbih');
        } else if (label.includes('qibla')) {
            onNavigate('qibla');
        } else {
            // Fallback: just do nothing or maybe rerun analysis if it's a retry button
            if (label === 'réessayer') {
                runAIAnalysis();
            }
        }
    };

    // --- RENDERING ---

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-24 md:pb-6 animate-fade-in">
            
            {/* Header Section */}
            <div className="relative bg-[rgb(var(--color-bg-card))] rounded-2xl p-8 shadow-lg overflow-hidden text-center border border-[rgb(var(--color-border))]">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                
                <div className="relative z-10">
                    <div className={`w-20 h-20 mx-auto bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center mb-4 shadow-inner ${isAnalyzing ? 'animate-pulse' : ''}`}>
                        {isAnalyzing ? (
                            <i className="fa-solid fa-circle-notch fa-spin text-3xl text-[rgb(var(--color-primary))]"></i>
                        ) : (
                            <i className="fa-solid fa-brain text-3xl text-indigo-500"></i>
                        )}
                    </div>
                    
                    <h2 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))] mb-2">
                        {isAnalyzing ? 'Analyse des Données...' : 'Spiritual Data Science'}
                    </h2>
                    <p className="text-[rgb(var(--color-text-muted))] max-w-lg mx-auto text-sm leading-relaxed">
                        Notre moteur IA croise vos logs de prière, votre historique de lecture et vos habitudes pour détecter des corrélations invisibles à l'œil nu.
                    </p>

                    <div className="mt-6 flex justify-center gap-4">
                        <button 
                            onClick={runAIAnalysis}
                            disabled={isAnalyzing}
                            className="flex items-center gap-2 px-6 py-2.5 bg-[rgb(var(--color-primary))] text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-70 disabled:transform-none"
                        >
                            <i className="fa-solid fa-wand-magic-sparkles"></i>
                            {isAnalyzing ? 'Calcul en cours...' : 'Lancer l\'analyse IA'}
                        </button>
                    </div>
                    
                    {lastAnalysisDate && (
                        <p className="text-[10px] text-[rgb(var(--color-text-muted))] mt-3 opacity-70">
                            Dernière mise à jour : {new Date(lastAnalysisDate).toLocaleTimeString()}
                        </p>
                    )}
                </div>

                {/* Background decoration */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl"></div>
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl"></div>
            </div>

            {/* Timeline Visualizer (Simplified) */}
            <div className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-sm border border-[rgb(var(--color-border))] flex items-center justify-between gap-4 overflow-hidden">
                <span className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase tracking-widest">Timeline</span>
                <div className="flex-1 h-2 bg-[rgb(var(--color-bg-muted))] rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-around opacity-30">
                        {[...Array(10)].map((_, i) => <div key={i} className="w-px h-full bg-slate-400"></div>)}
                    </div>
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-[rgb(var(--color-primary))] to-transparent w-1/3 animate-slide opacity-50"></div>
                </div>
                <span className="text-xs font-bold text-[rgb(var(--color-primary))]">LIVE</span>
            </div>

            {/* Insight Cards */}
            <div>
                <div 
                    ref={cardsContainerRef} 
                    onScroll={handleScroll} 
                    className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 scrollbar-hide"
                >
                    {insights.length > 0 ? insights.map((insight) => {
                        const style = INSIGHT_STYLES[insight.type] || INSIGHT_STYLES.correlation;
                        return (
                            <div 
                                key={insight.id} 
                                className={`snap-center flex-shrink-0 w-[85vw] sm:w-[350px] bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg border ${style.border} relative overflow-hidden group`}
                            >
                                {/* Top Bar */}
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${style.bg} ${style.color}`}>
                                        <i className={`fa-solid ${insight.icon || style.iconDefault}`}></i>
                                        {insight.type}
                                    </div>
                                    <div className="flex items-center gap-1 text-[rgb(var(--color-text-muted))] text-xs" title="Indice de confiance IA">
                                        <i className="fa-solid fa-robot"></i>
                                        <span className="font-mono">{insight.confidenceScore}%</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-2 leading-tight">
                                    {insight.title}
                                </h3>
                                <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed mb-6">
                                    {insight.description}
                                </p>

                                {/* Action Footer */}
                                <div className="mt-auto pt-4 border-t border-[rgb(var(--color-border))] flex items-center justify-between">
                                    {insight.actionLabel ? (
                                        <button 
                                            onClick={() => handleActionClick(insight)}
                                            className="text-sm font-bold text-[rgb(var(--color-text-base))] hover:text-[rgb(var(--color-primary))] transition-colors flex items-center gap-2"
                                        >
                                            {insight.actionLabel} <i className="fa-solid fa-arrow-right"></i>
                                        </button>
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">Information</span>
                                    )}
                                    
                                    <div className="flex gap-2">
                                        <button className="w-8 h-8 rounded-full bg-[rgb(var(--color-bg-muted))] hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition text-[rgb(var(--color-text-muted))]">
                                            <i className="fa-regular fa-thumbs-up"></i>
                                        </button>
                                    </div>
                                </div>

                                {/* Decorative glow */}
                                <div className={`absolute -top-10 -right-10 w-32 h-32 ${style.bg} rounded-full blur-3xl opacity-50 pointer-events-none`}></div>
                            </div>
                        );
                    }) : (
                        // Empty State / Skeleton
                        [1, 2, 3].map(i => (
                            <div key={i} className="snap-center flex-shrink-0 w-[85vw] sm:w-[350px] bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] opacity-60">
                                <div className="h-6 w-24 bg-[rgb(var(--color-bg-muted))] rounded-full mb-4 animate-pulse"></div>
                                <div className="h-8 w-3/4 bg-[rgb(var(--color-bg-muted))] rounded mb-2 animate-pulse"></div>
                                <div className="h-4 w-full bg-[rgb(var(--color-bg-muted))] rounded mb-1 animate-pulse"></div>
                                <div className="h-4 w-2/3 bg-[rgb(var(--color-bg-muted))] rounded animate-pulse"></div>
                            </div>
                        ))
                    )}
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-2">
                    {insights.map((_, index) => (
                        <div 
                            key={index} 
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${currentCardIndex === index ? 'bg-[rgb(var(--color-primary))] w-4' : 'bg-[rgb(var(--color-border))]'}`}
                        ></div>
                    ))}
                </div>
            </div>

            {/* Privacy Notice */}
            <div className="text-center">
                <p className="text-[10px] text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-card))] inline-block px-4 py-2 rounded-full shadow-sm border border-[rgb(var(--color-border))]">
                    <i className="fa-solid fa-shield-halved mr-1.5 text-emerald-500"></i>
                    Vos données sont analysées de manière anonyme et sécurisée.
                </p>
            </div>
        </div>
    );
};

export default SpiritualInsights;
