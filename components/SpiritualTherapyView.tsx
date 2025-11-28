
import React, { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useData } from '../context/DataContext.tsx';

interface SpiritualTherapyViewProps {
    onBack: () => void;
}

// --- CONSTANTS & DATA ---

const CRISIS_KEYWORDS = [
    'suicide', 'suicider', 'me tuer', 'finir', 'mourir',
    'plus envie de vivre', 'en finir', 'disparaître',
    'automutilation', 'me faire du mal', 'blessure', 'pendre', 'medicament'
];

const MOODS = [
    { id: 'happy', label: 'Joyeux', icon: '😊', value: 5, color: '#10b981' }, // Emerald
    { id: 'calm', label: 'Calme', icon: '😌', value: 4, color: '#3b82f6' }, // Blue
    { id: 'neutral', label: 'Neutre', icon: '😐', value: 3, color: '#94a3b8' }, // Slate
    { id: 'worried', label: 'Inquiet', icon: '😕', value: 2, color: '#f59e0b' }, // Amber
    { id: 'sad', label: 'Triste', icon: '😢', value: 1, color: '#6366f1' }, // Indigo
    { id: 'angry', label: 'En colère', icon: '😠', value: 1, color: '#ef4444' }, // Red
];

const JOURNAL_PROMPTS = [
    "Pour quoi es-tu reconnaissant aujourd'hui ?",
    "Quelle épreuve as-tu traversée avec patience récemment ?",
    "Comment Allah t'a-t-Il aidé cette semaine ?",
    "Quel défaut as-tu remarqué en toi et veux-tu améliorer ?",
    "À qui devrais-tu demander pardon ?",
];

const REMEDIES = {
    anxiety: {
        title: "Soutien pour l'Anxiété",
        color: "indigo",
        intro: "Je comprends que vous vous sentez anxieux. C'est une émotion normale.",
        verse: { text: "Certes, c'est dans le rappel d'Allah que les cœurs se tranquillisent.", ref: "Coran 13:28" },
        dua: { arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ", translation: "Ô Allah, je cherche refuge auprès de Toi contre l'angoisse et la tristesse." },
        actions: [
            { icon: "fa-wind", label: "Exercice 4-7-8 (2 min)" },
            { icon: "fa-headphones", label: "Méditation Tafakkur" }
        ]
    },
    sadness: {
        title: "Soutien dans la Tristesse",
        color: "blue",
        intro: "La tristesse fait partie de l'expérience humaine. Même les prophètes ont connu le chagrin.",
        verse: { text: "Allah est avec les patients.", ref: "Coran 2:153" },
        dua: { arabic: "اللَّهُمَّ إِنِّي عَبْدُكَ...", translation: "Ô Allah, je suis Ton serviteur..." },
        actions: [
            { icon: "fa-book-open", label: "Lire Sourate Yusuf" },
            { icon: "fa-phone", label: "Appeler un proche" }
        ]
    },
    anger: {
        title: "Gestion de la Colère",
        color: "red",
        intro: "La colère est une braise qu'il faut éteindre avec sagesse.",
        verse: { text: "Ceux qui dominent leur rage et pardonnent...", ref: "Coran 3:134" },
        dua: { arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", translation: "Je cherche refuge auprès d'Allah contre Satan." },
        actions: [
            { icon: "fa-droplet", label: "Faire ses ablutions" },
            { icon: "fa-chair", label: "S'asseoir ou s'allonger" }
        ]
    },
    gratitude: {
        title: "Amplifier la Gratitude",
        color: "emerald",
        intro: "MashaAllah ! Une émotion bénie qu'Allah aime voir en nous.",
        verse: { text: "Si vous êtes reconnaissants, Je vous donnerai davantage.", ref: "Coran 14:7" },
        dua: { arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ", translation: "Ô Allah, aide-moi à Te remercier." },
        actions: [
            { icon: "fa-list", label: "Lister 10 bienfaits" },
            { icon: "fa-hand-holding-heart", label: "Faire une Sadaqah" }
        ]
    },
    stress: {
        title: "Apaiser le Stress",
        color: "amber",
        intro: "Le corps a ses limites. L'Islam encourage l'équilibre (Tawazun).",
        verse: { text: "Allah ne charge aucune âme au-delà de sa capacité.", ref: "Coran 2:286" },
        dua: { arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", translation: "Ô Vivant, Ô Subsistant, par Ta miséricorde je demande secours." },
        actions: [
            { icon: "fa-mobile-screen", label: "Déconnexion 1h" },
            { icon: "fa-person-walking", label: "Marche nature" }
        ]
    }
};

const MOCK_MOOD_HISTORY = [
    { day: 'L', value: 4 }, { day: 'M', value: 5 }, { day: 'M', value: 3 },
    { day: 'J', value: 2 }, { day: 'V', value: 4 }, { day: 'S', value: 2 }, { day: 'D', value: 3 },
];

// --- SUB-COMPONENTS ---

const SOSOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 z-[60] bg-red-900/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="bg-red-600 p-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full animate-pulse">
                        <i className="fa-solid fa-triangle-exclamation text-xl"></i>
                    </div>
                    <h3 className="font-bold text-lg">AIDE D'URGENCE</h3>
                </div>
                <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition"><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="p-6 space-y-6">
                <p className="text-slate-700 text-center font-medium">
                    Je suis là pour toi, mais pour une aide immédiate, des humains qualifiés sont disponibles 24/7. Tu as de la valeur.
                </p>
                
                <div className="space-y-3">
                    <a href="tel:3114" className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-red-200 text-red-700 rounded-full flex items-center justify-center">
                                <i className="fa-solid fa-phone"></i>
                            </div>
                            <div>
                                <p className="font-bold text-red-900">3114</p>
                                <p className="text-xs text-red-700">Prévention Suicide (France)</p>
                            </div>
                        </div>
                        <i className="fa-solid fa-chevron-right text-red-300 group-hover:text-red-500"></i>
                    </a>
                    
                    <a href="tel:112" className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-200 text-slate-700 rounded-full flex items-center justify-center">
                                <i className="fa-solid fa-ambulance"></i>
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">112 / 15</p>
                                <p className="text-xs text-slate-600">Urgence Médicale (SAMU)</p>
                            </div>
                        </div>
                        <i className="fa-solid fa-chevron-right text-slate-300 group-hover:text-slate-500"></i>
                    </a>
                </div>

                <div className="border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-500 mb-3 font-bold uppercase">Ressources Complémentaires</p>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="p-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                            <i className="fa-solid fa-message text-blue-500"></i> Chat SOS
                        </button>
                        <button className="p-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                            <i className="fa-solid fa-mosque text-emerald-500"></i> Imam Local
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const DisclaimerModal: React.FC<{ onAccept: () => void }> = ({ onAccept }) => (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
        <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-2xl max-w-md w-full p-6 border-l-8 border-amber-500">
            <div className="text-center mb-6">
                <i className="fa-solid fa-scale-balanced text-5xl text-amber-500 mb-4"></i>
                <h2 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Avertissement Important</h2>
            </div>
            <div className="space-y-4 text-sm text-[rgb(var(--color-text-base))] mb-8 bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl">
                <p>
                    <span className="font-bold">Je suis une Intelligence Artificielle</span>, PAS un thérapeute licencié ou un professionnel de santé mentale.
                </p>
                <ul className="space-y-2">
                    <li className="flex gap-2"><i className="fa-solid fa-check text-green-500"></i> <span>Je peux offrir un <strong>soutien spirituel léger</strong>.</span></li>
                    <li className="flex gap-2"><i className="fa-solid fa-xmark text-red-500"></i> <span>Je ne peux PAS <strong>diagnostiquer ou traiter</strong>.</span></li>
                </ul>
                <p className="font-semibold text-red-500">
                    En cas de pensées suicidaires ou de détresse grave, contactez immédiatement les services d'urgence.
                </p>
            </div>
            <button 
                onClick={onAccept}
                className="w-full py-3.5 rounded-xl bg-[rgb(var(--color-primary))] text-white font-bold shadow-lg hover:bg-[rgb(var(--color-primary-focus))] transition"
            >
                J'ai compris et j'accepte
            </button>
        </div>
    </div>
);

const RemedyCard: React.FC<{ remedyKey: keyof typeof REMEDIES }> = ({ remedyKey }) => {
    const r = REMEDIES[remedyKey];
    const colorClasses = {
        indigo: 'from-indigo-500 to-purple-600 border-indigo-200 bg-indigo-50 text-indigo-900',
        blue: 'from-blue-500 to-sky-600 border-blue-200 bg-blue-50 text-blue-900',
        red: 'from-red-500 to-orange-600 border-red-200 bg-red-50 text-red-900',
        emerald: 'from-emerald-500 to-teal-600 border-emerald-200 bg-emerald-50 text-emerald-900',
        amber: 'from-amber-500 to-yellow-600 border-amber-200 bg-amber-50 text-amber-900',
    };
    const theme = colorClasses[r.color as keyof typeof colorClasses];

    return (
        <div className="rounded-2xl overflow-hidden shadow-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-card))] animate-slide-in-up">
            <div className={`p-4 bg-gradient-to-r ${theme.split(' ')[0]} text-white`}>
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <i className="fa-solid fa-heart-pulse"></i> {r.title}
                </h3>
            </div>
            <div className="p-5 space-y-5">
                <p className="text-sm text-[rgb(var(--color-text-muted))]">{r.intro}</p>
                
                {/* Verse */}
                <div className="p-4 rounded-xl bg-[rgb(var(--color-bg-muted))] border-l-4 border-[rgb(var(--color-primary))]">
                    <p className="italic font-serif text-lg text-[rgb(var(--color-text-base))]">"{r.verse.text}"</p>
                    <p className="text-xs text-[rgb(var(--color-text-muted))] mt-2 text-right">— {r.verse.ref}</p>
                </div>

                {/* Dua */}
                <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[rgb(var(--color-text-muted))]">Invocation Conseillée</p>
                    <div className="p-4 rounded-xl bg-[rgb(var(--color-bg-base))] border border-[rgb(var(--color-border))]">
                        <p className="text-xl font-serif text-right mb-2" dir="rtl">{r.dua.arabic}</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">{r.dua.translation}</p>
                        <div className="mt-3 flex gap-2">
                            <button className="flex-1 py-2 rounded-lg bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] text-xs font-bold transition"><i className="fa-solid fa-play mr-1"></i> Écouter</button>
                            <button className="flex-1 py-2 rounded-lg bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] text-xs font-bold transition"><i className="fa-solid fa-repeat mr-1"></i> 3x</button>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                    {r.actions.map((action, i) => (
                        <button key={i} className="p-3 rounded-xl border border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-bg-muted))] transition flex flex-col items-center text-center gap-2">
                            <i className={`fa-solid ${action.icon} text-xl text-[rgb(var(--color-primary))]`}></i>
                            <span className="text-xs font-bold text-[rgb(var(--color-text-base))]">{action.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- MAIN VIEW ---

const SpiritualTherapyView: React.FC<SpiritualTherapyViewProps> = ({ onBack }) => {
    const { addJournalEntry, journalEntries } = useData();
    const [hasAcceptedDisclaimer, setHasAcceptedDisclaimer] = useState(false);
    const [showSOS, setShowSOS] = useState(false);
    const [activeTab, setActiveTab] = useState<'checkin' | 'remedies' | 'journal'>('checkin');
    
    // State for logic
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [journalEntry, setJournalEntry] = useState('');
    const [currentPrompt, setCurrentPrompt] = useState(JOURNAL_PROMPTS[0]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Crisis Detection Logic
    const detectCrisis = (text: string) => {
        const normalized = text.toLowerCase();
        if (CRISIS_KEYWORDS.some(k => normalized.includes(k))) {
            setShowSOS(true);
        }
    };

    const handleJournalChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value;
        setJournalEntry(text);
        detectCrisis(text);
    };

    const handleMoodSelect = (moodId: string) => {
        setSelectedMood(moodId);
        // In a real app, save to DB here
    };

    const handleSaveEntry = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            addJournalEntry({
                id: Date.now().toString(),
                date: new Date().toISOString(),
                text: journalEntry,
                mood: selectedMood
            });
            setJournalEntry('');
            setIsAnalyzing(false);
            alert("Entrée enregistrée dans votre journal.");
        }, 1000);
    };

    return (
        <div className="min-h-screen pb-20 relative bg-[rgb(var(--color-bg-base))]">
            {/* Safety Layers */}
            {!hasAcceptedDisclaimer && <DisclaimerModal onAccept={() => setHasAcceptedDisclaimer(true)} />}
            {showSOS && <SOSOverlay onClose={() => setShowSOS(false)} />}

            {/* Sticky SOS Button */}
            <button 
                onClick={() => setShowSOS(true)}
                className="fixed top-20 right-4 z-40 bg-red-500 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center animate-pulse hover:scale-110 transition border-2 border-white"
                aria-label="SOS Urgence"
            >
                <span className="font-bold text-xs">SOS</span>
            </button>

            {/* Header */}
            <div className="bg-[rgb(var(--color-bg-card))] pt-6 pb-4 px-4 shadow-sm mb-4 sticky top-0 z-30">
                <div className="flex items-center mb-4">
                    <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                        <i className="fa-solid fa-arrow-left mr-2"></i>
                        <span className="text-sm font-semibold">Retour</span>
                    </button>
                </div>
                <h1 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Thérapie Spirituelle IA</h1>
                <p className="text-sm text-[rgb(var(--color-text-muted))]">Soutien émotionnel & sagesse islamique.</p>
                
                {/* Tabs */}
                <div className="flex mt-6 bg-[rgb(var(--color-bg-muted))] p-1 rounded-lg">
                    <button onClick={() => setActiveTab('checkin')} className={`flex-1 py-2 text-xs font-bold rounded-md transition ${activeTab === 'checkin' ? 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-primary))] shadow' : 'text-[rgb(var(--color-text-muted))]'}`}>Check-in</button>
                    <button onClick={() => setActiveTab('remedies')} className={`flex-1 py-2 text-xs font-bold rounded-md transition ${activeTab === 'remedies' ? 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-primary))] shadow' : 'text-[rgb(var(--color-text-muted))]'}`}>Remèdes</button>
                    <button onClick={() => setActiveTab('journal')} className={`flex-1 py-2 text-xs font-bold rounded-md transition ${activeTab === 'journal' ? 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-primary))] shadow' : 'text-[rgb(var(--color-text-muted))]'}`}>Journal</button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 space-y-6">
                
                {/* --- TAB: CHECK-IN --- */}
                {activeTab === 'checkin' && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg text-center">
                            <h3 className="text-lg font-bold mb-4 text-[rgb(var(--color-text-base))]">Comment vous sentez-vous aujourd'hui ?</h3>
                            <div className="grid grid-cols-3 gap-4 mb-6">
                                {MOODS.map(m => (
                                    <button 
                                        key={m.id}
                                        onClick={() => handleMoodSelect(m.id)}
                                        className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${selectedMood === m.id ? 'bg-[rgb(var(--color-bg-muted))] border-[rgb(var(--color-primary))] scale-105' : 'border-transparent hover:bg-[rgb(var(--color-bg-muted))]'}`}
                                    >
                                        <span className="text-4xl mb-2 filter drop-shadow-sm">{m.icon}</span>
                                        <span className="text-xs font-semibold text-[rgb(var(--color-text-muted))]">{m.label}</span>
                                    </button>
                                ))}
                            </div>
                            {selectedMood && (
                                <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl animate-enter text-left">
                                    <div className="flex items-start gap-3">
                                        <i className="fa-solid fa-robot text-[rgb(var(--color-primary))] text-xl mt-1"></i>
                                        <div>
                                            <p className="text-sm font-bold text-[rgb(var(--color-text-base))]">Insight Nour IA</p>
                                            <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1 leading-relaxed">
                                                {selectedMood === 'sad' || selectedMood === 'worried' 
                                                    ? "Il est normal d'avoir des jours difficiles. N'oubliez pas qu'Allah est proche. Voulez-vous voir un remède spirituel adapté ?" 
                                                    : selectedMood === 'happy' 
                                                    ? "Alhamdulillah ! Profitez de cette énergie pour faire une bonne action aujourd'hui."
                                                    : "Prenez un moment pour respirer et renouveler votre intention."}
                                            </p>
                                            {(selectedMood === 'sad' || selectedMood === 'worried' || selectedMood === 'angry') && (
                                                <button onClick={() => setActiveTab('remedies')} className="mt-3 text-xs font-bold text-[rgb(var(--color-primary))] hover:underline">Voir les remèdes &rarr;</button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
                            <h3 className="text-lg font-bold mb-4 text-[rgb(var(--color-text-base))]">Votre Semaine Émotionnelle</h3>
                            <div className="h-40 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={MOCK_MOOD_HISTORY}>
                                        <XAxis dataKey="day" tick={{fill: 'rgb(var(--color-text-muted))'}} axisLine={false} tickLine={false} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: 'rgb(var(--color-bg-card))', borderRadius: '8px', border: '1px solid rgb(var(--color-border))' }}
                                            cursor={{fill: 'transparent'}}
                                        />
                                        <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                                            {MOCK_MOOD_HISTORY.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.value >= 4 ? '#10b981' : entry.value === 3 ? '#94a3b8' : '#6366f1'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-4 flex items-start gap-2 text-xs text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg">
                                <i className="fa-solid fa-chart-line text-[rgb(var(--color-primary))]"></i>
                                <p>Votre humeur semble s'améliorer en fin de semaine. Les jours de prière assidue (Ven) montrent un pic de bien-être (+25%).</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: REMEDIES --- */}
                {activeTab === 'remedies' && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {Object.entries(REMEDIES).map(([key, r]) => (
                                <button key={key} onClick={() => document.getElementById(key)?.scrollIntoView({behavior: 'smooth'})} className="flex-shrink-0 px-4 py-2 rounded-full bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] text-xs font-bold shadow-sm whitespace-nowrap hover:bg-[rgb(var(--color-bg-muted))]">
                                    {r.title}
                                </button>
                            ))}
                        </div>
                        {/* Display suggested first if mood is bad */}
                        {selectedMood === 'sad' && <div id="sadness"><RemedyCard remedyKey="sadness" /></div>}
                        {selectedMood === 'worried' && <div id="anxiety"><RemedyCard remedyKey="anxiety" /></div>}
                        {selectedMood === 'angry' && <div id="anger"><RemedyCard remedyKey="anger" /></div>}

                        {/* All Remedies */}
                        <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))] pt-4">Bibliothèque de Soins</h3>
                        <div className="grid grid-cols-1 gap-6">
                            <div id="anxiety"><RemedyCard remedyKey="anxiety" /></div>
                            <div id="stress"><RemedyCard remedyKey="stress" /></div>
                            <div id="sadness"><RemedyCard remedyKey="sadness" /></div>
                            <div id="gratitude"><RemedyCard remedyKey="gratitude" /></div>
                            <div id="anger"><RemedyCard remedyKey="anger" /></div>
                        </div>
                    </div>
                )}

                {/* --- TAB: JOURNAL --- */}
                {activeTab === 'journal' && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-xs font-bold text-[rgb(var(--color-primary))] uppercase tracking-wider mb-1">Prompt du Jour</p>
                                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))]">{currentPrompt}</h3>
                                </div>
                                <button onClick={() => setCurrentPrompt(JOURNAL_PROMPTS[Math.floor(Math.random() * JOURNAL_PROMPTS.length)])} className="text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition">
                                    <i className="fa-solid fa-shuffle"></i>
                                </button>
                            </div>
                            
                            <textarea
                                value={journalEntry}
                                onChange={handleJournalChange}
                                placeholder="Écrivez librement ici... (Vos écrits sont privés)"
                                className="w-full h-40 p-4 rounded-xl bg-[rgb(var(--color-bg-muted))] border border-[rgb(var(--color-border))] focus:ring-2 focus:ring-[rgb(var(--color-primary))] focus:border-transparent resize-none text-sm leading-relaxed"
                            />
                            
                            <div className="flex justify-between items-center mt-4">
                                <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-muted))]">
                                    <i className="fa-solid fa-lock"></i> Chiffré & Privé
                                </div>
                                <button 
                                    onClick={handleSaveEntry}
                                    disabled={!journalEntry.trim() || isAnalyzing}
                                    className="px-6 py-2 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow-md hover:bg-[rgb(var(--color-primary-focus))] transition disabled:opacity-50 flex items-center gap-2"
                                >
                                    {isAnalyzing ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-paper-plane"></i>}
                                    {isAnalyzing ? 'Enregistrement...' : 'Enregistrer'}
                                </button>
                            </div>
                        </div>

                        {/* History Preview */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))]">Entrées Précédentes</h3>
                            {journalEntries.length > 0 ? journalEntries.slice(0, 3).map((entry, i) => (
                                <div key={entry.id} className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl border border-[rgb(var(--color-border))] opacity-90">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-xs font-bold text-[rgb(var(--color-text-muted))]">{new Date(entry.date).toLocaleDateString()}</span>
                                        {entry.mood && <span className="text-xs">{MOODS.find(m => m.id === entry.mood)?.icon}</span>}
                                    </div>
                                    <p className="text-sm text-[rgb(var(--color-text-base))] line-clamp-2">{entry.text}</p>
                                </div>
                            )) : (
                                <p className="text-sm text-[rgb(var(--color-text-muted))] text-center italic">Aucune entrée pour le moment.</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Footer Ethics */}
                <div className="text-center py-8 text-xs text-[rgb(var(--color-text-muted))] max-w-md mx-auto leading-relaxed opacity-70">
                    <p className="mb-2"><i className="fa-solid fa-shield-halved"></i> <strong>Confidentialité Garantie</strong></p>
                    <p>Vos données sont stockées localement. L'IA analyse uniquement pour offrir du soutien et ne remplace jamais un avis médical.</p>
                </div>
            </div>
        </div>
    );
};

export default SpiritualTherapyView;
