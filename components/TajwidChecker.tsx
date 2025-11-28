// components/TajwidChecker.tsx
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Ayah } from '../data/quran-data.ts';
import { TajwidAnalysisResult } from '../types.ts';
import type { View } from '../types';
import { useData } from '../context/DataContext.tsx';

interface TajwidCheckerProps {
    ayah: Ayah;
    onClose: () => void;
    onNavigate: (view: View) => void;
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = (reader.result as string).split(',')[1];
            resolve(base64String);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

const TajwidChecker: React.FC<TajwidCheckerProps> = ({ ayah, onClose, onNavigate }) => {
    type Status = 'idle' | 'recording' | 'analyzing' | 'results' | 'error';
    const [status, setStatus] = useState<Status>('idle');
    const [error, setError] = useState<string | null>(null);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [analysisResult, setAnalysisResult] = useState<TajwidAnalysisResult | null>(null);

    const { setCoachMessages } = useData();
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const waveformCanvasRef = useRef<HTMLCanvasElement>(null);
    const userAudioRef = useRef<HTMLAudioElement>(null);


    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setStatus('recording');
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = async () => {
                const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                setAudioBlob(blob);
                setAudioUrl(URL.createObjectURL(blob));
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
                analyzeRecording(blob);
            };
            mediaRecorderRef.current.start();
        } catch (err) {
            console.error("Could not start recording", err);
            setError("L'accès au microphone est requis. Veuillez autoriser l'accès et réessayer.");
            setStatus('error');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setStatus('analyzing');
        }
    };

    const analyzeRecording = async (blob: Blob) => {
        try {
            const base64Audio = await blobToBase64(blob);
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            
            const responseSchema = {
                type: Type.OBJECT,
                properties: {
                    overallScore: { type: Type.NUMBER },
                    detailedFeedback: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                rule: { type: Type.STRING },
                                status: { type: Type.STRING },
                                feedback: { type: Type.STRING }
                            },
                            required: ['rule', 'status', 'feedback']
                        }
                    }
                },
                required: ['overallScore', 'detailedFeedback']
            };

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [
                    {
                        parts: [
                            { text: `Analyse la récitation du verset suivant: "${ayah.arabic}". Le feedback doit être en français.` },
                            { inlineData: { mimeType: 'audio/webm', data: base64Audio } }
                        ]
                    }
                ],
                config: {
                    systemInstruction: `Tu es un professeur de Tajwid expert et bienveillant. Ton rôle est d'analyser la récitation audio d'un verset du Coran. Fournis un score global sur 10 (peut être décimal) et un feedback détaillé sur des règles spécifiques comme Madd (prolongation), Ghunnah (nasalisation), et Qalqalah (rebond). Sois encourageant et donne des conseils clairs. Réponds uniquement en JSON structuré selon le schéma fourni.`,
                    responseMimeType: 'application/json',
                    responseSchema,
                }
            });

            const resultJson = JSON.parse(response.text) as TajwidAnalysisResult;
            setAnalysisResult(resultJson);
            setStatus('results');
        } catch (err) {
            console.error("Error analyzing recording:", err);
            setError("Une erreur est survenue lors de l'analyse. Veuillez réessayer.");
            setStatus('error');
        }
    };

    const handleDiscussWithCoach = () => {
        if (!analysisResult) return;
        
        const worstFeedback = analysisResult.detailedFeedback.find(f => f.status === 'À améliorer') || analysisResult.detailedFeedback[0];
        
        const prompt = `Bonjour Nour, je viens de pratiquer la récitation du verset ${ayah.surah}:${ayah.ayah} ("${ayah.arabic}"). J'ai obtenu un score de ${analysisResult.overallScore.toFixed(1)}/10. 
${worstFeedback ? `Le feedback indique que je dois améliorer la règle de "${worstFeedback.rule}". Peux-tu me donner un conseil simple et pratique pour m'améliorer sur ce point précis ?` : `Peux-tu me donner un conseil général pour améliorer ma récitation ?`}`;

        // Add the user's question to the coach's chat history
        setCoachMessages(prev => [...prev, { role: 'user', content: prompt }]);

        // Navigate to coach view
        onNavigate('coach');

        // Close the modal
        onClose();
    };
    
    const drawWaveform = useCallback(async () => {
        if (!audioBlob || !waveformCanvasRef.current) return;
        const canvas = waveformCanvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const arrayBuffer = await audioBlob.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        const data = audioBuffer.getChannelData(0);

        const width = canvas.width;
        const height = canvas.height;
        const step = Math.ceil(data.length / width);
        const amp = height / 2;

        ctx.clearRect(0, 0, width, height);

        const hasErrors = analysisResult?.detailedFeedback.some(f => f.status !== 'Excellent' && f.status !== 'Bon');

        for (let i = 0; i < width; i++) {
            let min = 1.0;
            let max = -1.0;
            for (let j = 0; j < step; j++) {
                const datum = data[(i * step) + j];
                if (datum < min) min = datum;
                if (datum > max) max = datum;
            }
            
            // Simulate error highlighting
            let color = 'rgb(var(--color-primary))';
            if (hasErrors && i > width * 0.4 && i < width * 0.6 && Math.random() > 0.5) {
                color = '#f59e0b'; // amber-500
            } else if (hasErrors && i > width * 0.7 && i < width * 0.8 && Math.random() > 0.7) {
                 color = '#ef4444'; // red-500
            }

            ctx.fillStyle = color;
            ctx.fillRect(i, (1 + min) * amp, 1, Math.max(1, (max - min) * amp));
        }
    }, [audioBlob, analysisResult]);

    useEffect(() => {
        if (status === 'results' && waveformCanvasRef.current) {
            drawWaveform();
        }
    }, [status, drawWaveform]);


    const reset = () => {
        setStatus('idle');
        setError(null);
        setAudioBlob(null);
        setAudioUrl(null);
        setAnalysisResult(null);
    };

    const renderStatusContent = () => {
        switch (status) {
            case 'recording':
                return (
                    <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full bg-red-500/20 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-red-500 animate-pulse flex items-center justify-center">
                                <i className="fa-solid fa-microphone text-white text-3xl"></i>
                            </div>
                        </div>
                        <p className="mt-4 font-semibold text-[rgb(var(--color-text-base))]">Enregistrement en cours...</p>
                        <button onClick={stopRecording} className="mt-6 px-6 py-2 bg-red-500 text-white font-bold rounded-lg shadow hover:bg-red-600 transition">Arrêter</button>
                    </div>
                );
            case 'analyzing':
                return (
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[rgb(var(--color-primary))] mx-auto"></div>
                        <p className="mt-4 font-semibold text-[rgb(var(--color-text-base))]">Analyse de votre récitation...</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">Veuillez patienter.</p>
                    </div>
                );
             case 'results':
                if (!analysisResult) return null;
                return (
                    <div className="space-y-4">
                        <div className="text-center">
                            <p className="text-sm font-bold text-[rgb(var(--color-text-muted))]">SCORE GLOBAL</p>
                            <p className="text-6xl font-bold text-[rgb(var(--color-primary))]">{analysisResult.overallScore.toFixed(1)}<span className="text-3xl text-[rgb(var(--color-text-muted))]">/10</span></p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg">
                            <div className="flex items-center gap-3">
                                <button onClick={() => userAudioRef.current?.play()} className="p-2 w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgb(var(--color-border))] transition">
                                    <i className="fa-solid fa-play text-[rgb(var(--color-primary))]"></i>
                                </button>
                                <canvas ref={waveformCanvasRef} width="300" height="50" className="w-full h-12"></canvas>
                                {audioUrl && <audio ref={userAudioRef} src={audioUrl} />}
                            </div>
                        </div>
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                             {analysisResult.detailedFeedback.map((item, index) => {
                                 const statusColor = item.status === 'Excellent' || item.status === 'Bon' ? 'text-teal-500' : 'text-amber-500';
                                 const statusIcon = item.status === 'Excellent' || item.status === 'Bon' ? 'fa-check-circle' : 'fa-exclamation-circle';
                                return (
                                <div key={index} className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <h4 className="font-bold">{item.rule}</h4>
                                        <span className={`font-semibold text-sm ${statusColor}`}><i className={`fa-solid ${statusIcon} mr-1`}></i>{item.status}</span>
                                    </div>
                                    <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">{item.feedback}</p>
                                </div>
                                );
                             })}
                        </div>
                        <div className="flex items-center gap-2 mt-4">
                            <button onClick={handleDiscussWithCoach} title="Discuter avec le coach IA" className="flex-shrink-0 px-4 py-3 bg-slate-200 dark:bg-slate-700 text-[rgb(var(--color-text-base))] rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition">
                                <i className="fa-solid fa-comment-dots text-xl"></i>
                            </button>
                            <button onClick={reset} className="w-full px-6 py-3 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition">Réessayer</button>
                        </div>
                    </div>
                );
             case 'error':
                 return (
                    <div className="text-center">
                        <i className="fa-solid fa-circle-exclamation text-red-500 text-4xl"></i>
                        <p className="mt-4 font-semibold text-[rgb(var(--color-text-base))]">Oops! Une erreur est survenue.</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">{error}</p>
                        <button onClick={reset} className="mt-6 px-6 py-2 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition">Retour</button>
                    </div>
                 );
            default: // idle
                return (
                    <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full bg-[rgb(var(--color-bg-muted))] flex items-center justify-center">
                            <i className="fa-solid fa-microphone text-[rgb(var(--color-primary))] text-4xl"></i>
                        </div>
                        <p className="mt-4 font-semibold text-[rgb(var(--color-text-base))]">Prêt à réciter ?</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">Appuyez sur le bouton pour commencer l'enregistrement.</p>
                        <button onClick={startRecording} className="mt-6 px-6 py-3 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow hover:bg-[rgb(var(--color-primary-focus))] transition-transform hover:scale-105">Enregistrer</button>
                    </div>
                );
        }
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl p-6 w-full max-w-md"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-[rgb(var(--color-text-base))]">Coach de Tajwid</h2>
                     <button onClick={onClose} className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))]">
                        <i className="fa-solid fa-times text-[rgb(var(--color-text-muted))]"></i>
                    </button>
                </div>

                <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg text-center mb-6">
                    <p className="font-semibold text-sm text-[rgb(var(--color-text-muted))]">Verset à réciter ({ayah.surah}:{ayah.ayah})</p>
                    <p className="text-2xl font-serif text-[rgb(var(--color-text-base))]" dir="rtl">{ayah.arabic}</p>
                </div>
                
                {renderStatusContent()}
            </div>
        </div>
    );
};

export default TajwidChecker;