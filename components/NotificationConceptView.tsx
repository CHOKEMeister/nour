
// components/NotificationConceptView.tsx
import React, { useState } from 'react';

interface NotificationConceptViewProps {
    onBack: () => void;
}

// --- SHARED COMPONENTS ---

const Badge: React.FC<{ text: string, color?: string }> = ({ text, color = "bg-indigo-500" }) => (
    <span className={`${color} text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide`}>
        {text}
    </span>
);

const NotificationCard: React.FC<{
    type: 'prayer' | 'streak' | 'social' | 'achievement' | 'urgent';
    title: string;
    message: string;
    icon: string;
    time: string;
    actions?: { label: string, style?: 'default' | 'outline' }[];
    image?: string;
}> = ({ type, title, message, icon, time, actions = [], image }) => {
    const [dismissed, setDismissed] = useState(false);

    if (dismissed) return null;

    const getStyles = () => {
        switch (type) {
            case 'prayer': return { bg: 'from-blue-600 to-indigo-700', border: 'border-blue-400/30', iconColor: 'text-blue-100' };
            case 'streak': return { bg: 'from-emerald-600 to-teal-700', border: 'border-emerald-400/30', iconColor: 'text-emerald-100' };
            case 'social': return { bg: 'from-violet-600 to-purple-700', border: 'border-violet-400/30', iconColor: 'text-violet-100' };
            case 'urgent': return { bg: 'from-red-600 to-orange-700', border: 'border-red-400/30', iconColor: 'text-red-100' };
            case 'achievement': return { bg: 'from-amber-500 to-orange-600', border: 'border-amber-400/30', iconColor: 'text-amber-100' };
            default: return { bg: 'from-slate-700 to-slate-800', border: 'border-slate-500/30', iconColor: 'text-slate-200' };
        }
    };

    const style = getStyles();

    return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.bg} text-white shadow-xl border ${style.border} transform transition-all duration-300 hover:scale-[1.02] mb-4`}>
            {/* Header */}
            <div className="flex items-start justify-between p-4 pb-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl shadow-inner">
                        {icon}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-xs uppercase opacity-80 tracking-wider">Nour</span>
                            <span className="text-[10px] opacity-60">• {time}</span>
                        </div>
                        <h4 className="font-bold text-lg leading-tight mt-0.5">{title}</h4>
                    </div>
                </div>
                <button onClick={() => setDismissed(true)} className="text-white/50 hover:text-white transition">
                    <i className="fa-solid fa-times"></i>
                </button>
            </div>

            {/* Image (optional) */}
            {image && (
                <div className="px-4 py-2">
                    <img src={image} alt="Visual" className="w-full h-32 object-cover rounded-lg shadow-md border border-white/10" />
                </div>
            )}

            {/* Body */}
            <div className="px-4 py-2">
                <p className="text-sm text-white/90 leading-relaxed font-medium">{message}</p>
            </div>

            {/* Actions */}
            {actions.length > 0 && (
                <div className="px-4 pb-4 pt-2 flex flex-wrap gap-2">
                    {actions.map((action, i) => (
                        <button
                            key={i}
                            onClick={() => i === 0 ? setDismissed(true) : null} // Mock interaction
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-sm ${
                                action.style === 'outline' 
                                    ? 'bg-transparent border border-white/30 hover:bg-white/10 text-white' 
                                    : 'bg-white text-slate-900 hover:bg-slate-100'
                            }`}
                        >
                            {action.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// --- SECTIONS ---

const ContextSection = () => {
    const [activeTab, setActiveTab] = useState<'time' | 'geo' | 'activity'>('time');

    const renderContent = () => {
        switch(activeTab) {
            case 'time':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-indigo-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-clock-rotate-left mr-2 text-indigo-500"></i>Habitudes Apprises</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Vous priez Dhuhr vers 12h50 ? L'IA décale le rappel de 12h30 à 12h35 automatiquement.</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-indigo-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-bed mr-2 text-indigo-500"></i>Sommeil Protégé</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Entre 23h30 et 05h00 (hors Fajr), les notifications sont silencieuses. Réveil Fajr en douceur (volume progressif).</p>
                        </div>
                    </div>
                );
            case 'geo':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-teal-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-mosque mr-2 text-teal-500"></i>Mode Mosquée</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Détection GPS : Silence total automatique en entrant. Message "MashaAllah" en sortant.</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-teal-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-building mr-2 text-teal-500"></i>Au Bureau</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Notifications discrètes (vibration seule, texte court) pour ne pas déranger vos réunions.</p>
                        </div>
                    </div>
                );
            case 'activity':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-rose-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-person-running mr-2 text-rose-500"></i>Sport & Focus</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Si vos capteurs détectent une course, le rappel est différé à la fin de votre séance.</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-xl border-l-4 border-rose-500">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]"><i className="fa-solid fa-gamepad mr-2 text-rose-500"></i>Gaming / Netflix</h4>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">Détection de distraction : Notification plus insistante pour vous sortir de votre zone de confort.</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">1. Contexte Intelligent</h3>
                <Badge text="IA ACTIVE" color="bg-indigo-500" />
            </div>
            
            <div className="flex gap-2 mb-6 bg-[rgb(var(--color-bg-muted))] p-1 rounded-lg">
                <button onClick={() => setActiveTab('time')} className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'time' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Temps</button>
                <button onClick={() => setActiveTab('geo')} className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'geo' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Lieu</button>
                <button onClick={() => setActiveTab('activity')} className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'activity' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}>Activité</button>
            </div>

            {renderContent()}
        </div>
    );
};

const ProfileShowcase = () => {
    const [profile, setProfile] = useState<'zen' | 'motivated' | 'scholar'>('motivated');

    const getContent = () => {
        switch(profile) {
            case 'zen': return {
                title: "Dhuhr approche...",
                msg: "Prends ton temps. Une petite pause spirituelle pour apaiser ton cœur ? 🕊️",
                icon: "🌿"
            };
            case 'motivated': return {
                title: "Dhuhr dans 10min ! 🔥",
                msg: "Let's go champion ! Une journée 5/5 se joue maintenant. Pas d'excuses ! 💪",
                icon: "⚡"
            };
            case 'scholar': return {
                title: "L'heure de Dhuhr",
                msg: "\"La prière est le pilier de la religion.\" Profitez de ce moment pour vous reconnecter.",
                icon: "📚"
            };
        }
    };

    const content = getContent();

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
            <div className="mb-6">
                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">2. Ton Adapté</h3>
                <p className="text-sm text-[rgb(var(--color-text-muted))]">Choisissez le coach qui vous correspond.</p>
            </div>

            <div className="flex justify-center gap-3 mb-6">
                <button onClick={() => setProfile('zen')} className={`px-4 py-2 rounded-full text-xs font-bold border transition ${profile === 'zen' ? 'bg-teal-100 border-teal-500 text-teal-700' : 'border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]'}`}>🧘 ZEN</button>
                <button onClick={() => setProfile('motivated')} className={`px-4 py-2 rounded-full text-xs font-bold border transition ${profile === 'motivated' ? 'bg-orange-100 border-orange-500 text-orange-700' : 'border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]'}`}>⚡ MOTIVÉ</button>
                <button onClick={() => setProfile('scholar')} className={`px-4 py-2 rounded-full text-xs font-bold border transition ${profile === 'scholar' ? 'bg-blue-100 border-blue-500 text-blue-700' : 'border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]'}`}>📚 SAVANT</button>
            </div>

            <NotificationCard 
                type={profile === 'motivated' ? 'streak' : profile === 'zen' ? 'prayer' : 'social'}
                title={content.title}
                message={content.msg}
                icon={content.icon}
                time="12:50"
                actions={[{ label: "J'y vais" }, { label: "+5 min", style: 'outline' }]}
            />
        </div>
    );
};

const BundledNotification = () => (
    <div className="bg-slate-800 text-white rounded-xl p-4 shadow-lg border-l-4 border-yellow-500">
        <div className="flex items-center gap-2 mb-2">
            <i className="fa-solid fa-lightbulb text-yellow-400"></i>
            <span className="font-bold text-sm">4 choses pour toi</span>
        </div>
        <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2"><i className="fa-regular fa-clock text-blue-400"></i> Asr dans 15min</li>
            <li className="flex items-center gap-2"><i className="fa-regular fa-comment text-green-400"></i> Ahmed a commenté ton streak</li>
            <li className="flex items-center gap-2"><i className="fa-solid fa-trophy text-yellow-400"></i> Badge "Week Warrior" débloqué</li>
            <li className="flex items-center gap-2"><i className="fa-solid fa-hand-holding-heart text-pink-400"></i> Nouvelle dua : "Travail"</li>
        </ul>
        <div className="mt-3 flex gap-2">
            <button className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs font-bold">Voir tout</button>
            <button className="px-3 py-1 bg-transparent hover:bg-slate-700 rounded text-xs font-bold text-slate-400">Fermer</button>
        </div>
    </div>
);

const NotificationConceptView: React.FC<NotificationConceptViewProps> = ({ onBack }) => {
    return (
        <div className="max-w-3xl mx-auto pb-24 md:pb-10 space-y-8 animate-fade-in">
            {/* Nav */}
            <div className="flex items-center pt-4 px-4">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    <span className="text-sm font-semibold">Retour au profil</span>
                </button>
            </div>

            {/* Hero */}
            <div className="text-center px-6">
                <div className="inline-block relative">
                    <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full"></div>
                    <i className="fa-regular fa-bell text-6xl text-[rgb(var(--color-primary))] relative z-10 animate-wiggle"></i>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-[rgb(var(--color-text-base))] mt-6 mb-2">Notifications Qui Vous Comprennent</h1>
                <p className="text-lg text-[rgb(var(--color-text-muted))] max-w-xl mx-auto">La bonne notification, au bon moment, avec le bon ton. Fini le spam, place à la pertinence.</p>
                <div className="mt-6 flex justify-center gap-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold border border-green-200">✅ Disponible maintenant</span>
                    <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold border border-amber-200">✨ IA Activée</span>
                </div>
            </div>

            {/* Showcases */}
            <div className="space-y-8 px-4">
                <ContextSection />
                
                <ProfileShowcase />

                {/* Real Examples Gallery */}
                <div>
                    <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-4 px-2">Galerie de Scénarios</h3>
                    
                    <NotificationCard 
                        type="prayer" 
                        icon="☀️" 
                        title="Fajr dans 10min" 
                        message="Réveille-toi en douceur, c'est un nouveau jour de baraka. Le soleil se lève bientôt." 
                        time="05:20"
                        actions={[{ label: "Je me lève" }, { label: "Rappel 5min", style: 'outline' }]}
                    />

                    <NotificationCard 
                        type="urgent" 
                        icon="🚨" 
                        title="URGENT : Isha dans 30min !" 
                        message="Ne casse pas ton streak de 15 jours maintenant ! T'as fait trop d'efforts 💪" 
                        time="19:05"
                        actions={[{ label: "J'y vais !" }, { label: "+10min", style: 'outline' }]}
                    />

                    <NotificationCard 
                        type="achievement" 
                        icon="🎉" 
                        title="30 JOURS DE STREAK !" 
                        message="MashaAllah, un mois complet de constance ! Continue, tu inspires ton entourage ! 🌟" 
                        time="12:25"
                        actions={[{ label: "Merci !" }, { label: "Partager", style: 'outline' }]}
                    />

                    <NotificationCard 
                        type="social" 
                        icon="👥" 
                        title="Ton partenaire a prié Dhuhr !" 
                        message="Sara vient de valider. Vous êtes tous les deux à 4/5. Synchronisez la journée parfaite ! 🎯" 
                        time="13:20"
                        actions={[{ label: "Je prie aussi" }, { label: "Lui écrire", style: 'outline' }]}
                    />
                </div>

                {/* Bundling */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
                        <h4 className="font-bold mb-2 text-[rgb(var(--color-text-base))]">Avant (Spam)</h4>
                        <div className="space-y-2 opacity-60">
                            <div className="bg-slate-200 dark:bg-slate-700 p-2 rounded text-xs">Asr dans 15min</div>
                            <div className="bg-slate-200 dark:bg-slate-700 p-2 rounded text-xs">Ton ami a commenté</div>
                            <div className="bg-slate-200 dark:bg-slate-700 p-2 rounded text-xs">Badge débloqué</div>
                        </div>
                    </div>
                    <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold text-[rgb(var(--color-text-base))]">Après (Groupé)</h4>
                            <Badge text="SMART BUNDLE" color="bg-yellow-500" />
                        </div>
                        <BundledNotification />
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-center text-white shadow-2xl">
                    <h2 className="text-2xl font-bold mb-4">Activer l'Expérience Complète</h2>
                    <p className="mb-6 opacity-90 text-sm">Autorisez les notifications et la localisation pour permettre à l'IA d'apprendre vos habitudes.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={() => alert("Notifications activées !")} className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:scale-105 transition transform">
                            🔔 Activer les Notifications
                        </button>
                        <button className="px-6 py-3 bg-indigo-700 text-white font-bold rounded-xl hover:bg-indigo-800 transition">
                            ⚙️ Réglages Avancés
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotificationConceptView;
