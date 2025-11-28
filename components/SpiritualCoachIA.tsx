

import React, { useState, useEffect, useRef } from 'react';
import { useData } from '../context/DataContext.tsx';
import { CoachMessage } from '../types.ts';
import { GoogleGenAI } from "@google/genai";

const SpiritualCoachIA: React.FC = () => {
    const { currentUser, getPrayerLogForDate, quranCompletion, getStreak, coachMessages, setCoachMessages } = useData();
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [coachMessages, isLoading]);

    const buildContext = (): string => {
        if (!currentUser) return "";
        const today = new Date().toISOString().split('T')[0];
        const prayerLog = getPrayerLogForDate(currentUser.id, today);
        const completedPrayers = prayerLog.prayers.filter(p => p.completed).map(p => p.name);
        const streak = getStreak(currentUser.id);
        const quranProgress = quranCompletion(currentUser.id);

        let context = `Voici les informations actuelles sur l'utilisateur pour personnaliser tes conseils :\n`;
        context += `- Prières complétées aujourd'hui : ${completedPrayers.length > 0 ? completedPrayers.join(', ') : 'aucune'}.\n`;
        context += `- Série de prières (streak) : ${streak.currentDays} jours.\n`;
        context += `- Progression de lecture du Coran : ${quranProgress.toFixed(1)}%.\n`;
        context += `Utilise ces informations pour donner des conseils pertinents. Par exemple, si une prière n'est pas faite, encourage l'utilisateur. S'il progresse bien, félicite-le.`;
        return context;
    };

    const handleSend = async (prompt?: string) => {
        const messageToSend = prompt || input;
        if (!messageToSend.trim() || isLoading) return;

        const userMessage: CoachMessage = { role: 'user', content: messageToSend };
        const updatedMessages = [...coachMessages, userMessage];
        setCoachMessages(updatedMessages);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            
            const systemInstruction = `Tu es "Nour", un coach spirituel musulman bienveillant, sage et encourageant. Ton but est d'aider l'utilisateur dans sa pratique religieuse quotidienne. Adopte un ton amical et chaleureux. Tes réponses doivent être concises, utiles et faciles à comprendre. Réponds en texte simple, sans formatage markdown.`;
            const userContextInfo = buildContext();
            
            const contents = updatedMessages.map(msg => ({
                role: msg.role === 'model' ? 'model' : 'user', // Ensure correct role mapping
                parts: [{ text: msg.content }]
            }));
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: contents,
                config: {
                   systemInstruction: `${systemInstruction}\n\n${userContextInfo}`,
                }
            });

            const modelResponse = response.text;
            setCoachMessages(prev => [...prev, { role: 'model', content: modelResponse }]);

        } catch (error) {
            console.error("Error calling Gemini API:", error);
            setCoachMessages(prev => [...prev, { role: 'model', content: "Désolé, une erreur est survenue. Veuillez réessayer plus tard." }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-12rem)] md:h-[calc(100vh-8rem)] max-w-4xl mx-auto bg-[rgb(var(--color-bg-muted))] rounded-lg shadow-inner">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {coachMessages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-[rgb(var(--color-primary))] flex items-center justify-center flex-shrink-0"><i className="fa-solid fa-robot text-white"></i></div>}
                        <div className={`max-w-md lg:max-w-lg p-3 rounded-2xl shadow ${msg.role === 'user' ? 'bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] rounded-br-none' : 'bg-[rgb(var(--color-bg-card))] rounded-bl-none'}`}>
                            <p className="whitespace-pre-wrap text-[rgb(var(--color-text-base))]">{msg.content}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                         <div className="w-8 h-8 rounded-full bg-[rgb(var(--color-primary))] flex items-center justify-center flex-shrink-0"><i className="fa-solid fa-robot text-white"></i></div>
                        <div className="p-3 rounded-2xl shadow bg-[rgb(var(--color-bg-card))]">
                           <div className="flex items-center gap-1">
                                <span className="h-2 w-2 bg-[rgb(var(--color-text-muted))] rounded-full animate-pulse delay-0"></span>
                                <span className="h-2 w-2 bg-[rgb(var(--color-text-muted))] rounded-full animate-pulse delay-150"></span>
                                <span className="h-2 w-2 bg-[rgb(var(--color-text-muted))] rounded-full animate-pulse delay-300"></span>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-[rgb(var(--color-bg-card))] border-t border-[rgb(var(--color-border))]">
                 <div className="flex flex-wrap gap-2 mb-3">
                    <button onClick={() => handleSend("Donne-moi une motivation pour la prière de Fajr.")} className="px-3 py-1 text-sm font-semibold rounded-full bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] transition">Rappel Fajr</button>
                    <button onClick={() => handleSend("Quelle est la dua du jour ?")} className="px-3 py-1 text-sm font-semibold rounded-full bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] transition">Dua du jour</button>
                    <button onClick={() => handleSend("Donne-moi un conseil spirituel pour ma journée.")} className="px-3 py-1 text-sm font-semibold rounded-full bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] transition">Conseil</button>
                </div>
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Discutez avec votre coach..."
                        className="w-full px-4 py-2 rounded-full bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] border border-transparent focus:ring-[rgb(var(--color-primary))] focus:border-[rgb(var(--color-primary))]"
                        disabled={isLoading}
                    />
                    <button onClick={() => handleSend()} disabled={isLoading} className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] rounded-full hover:bg-[rgb(var(--color-primary-focus))] transition disabled:opacity-50 disabled:cursor-not-allowed">
                        <i className="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SpiritualCoachIA;