
import React, { useState } from 'react';

interface AppleWatchViewProps {
    onBack: () => void;
}

// --- UI COMPONENTS ---

const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-tight">{title}</h2>
        {subtitle && <p className="text-slate-400 max-w-2xl mx-auto text-lg">{subtitle}</p>}
    </div>
);

const Badge: React.FC<{ text: string; color?: string }> = ({ text, color = "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" }) => (
    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${color}`}>
        {text}
    </span>
);

const FeatureCard: React.FC<{ 
    icon: string; 
    title: string; 
    description: string; 
    badge?: string;
    gradient?: string;
}> = ({ icon, title, description, badge, gradient = "from-slate-800 to-slate-900" }) => (
    <div className={`group relative p-6 rounded-2xl border border-white/5 bg-gradient-to-br ${gradient} hover:border-white/10 transition-all duration-300 hover:-translate-y-1 shadow-lg`}>
        <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                <i className={`fa-solid ${icon} text-white`}></i>
            </div>
            {badge && <Badge text={badge} />}
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
);

const CodeBlock: React.FC<{ title: string; language: string; code: string }> = ({ title, language, code }) => (
    <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-white/10 font-mono text-xs md:text-sm text-left w-full">
        <div className="flex items-center justify-between px-4 py-3 bg-[#252526] border-b border-white/5">
            <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <span className="text-slate-400 opacity-70">{title}</span>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{language}</span>
        </div>
        <div className="p-4 overflow-x-auto">
            <pre className="text-blue-100/80 leading-relaxed">
                <code>{code}</code>
            </pre>
        </div>
    </div>
);

// --- MOCKED VISUALS ---

const WatchComplicationLarge = () => (
    <div className="w-full bg-[#1c1c1e] rounded-[20px] p-3 flex flex-col justify-between h-24 border border-white/10 relative overflow-hidden">
        <div className="flex justify-between items-start z-10">
            <span className="text-[10px] font-bold text-orange-400 uppercase">Dhuhr</span>
            <i className="fa-solid fa-mosque text-slate-500 text-xs"></i>
        </div>
        <div className="z-10">
            <div className="text-xs text-slate-400">dans 47min</div>
            <div className="flex gap-1 mt-1.5">
                {[1,2,3].map(i => <div key={i} className="w-4 h-1.5 bg-green-500 rounded-full"></div>)}
                {[4,5].map(i => <div key={i} className="w-4 h-1.5 bg-slate-700 rounded-full"></div>)}
            </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent"></div>
    </div>
);

const WatchComplicationCircular = () => (
    <div className="w-20 h-20 rounded-full border-4 border-slate-800 relative flex items-center justify-center bg-black shadow-lg">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path className="text-orange-500" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-orange-500">24</span>
            <span className="text-[8px] text-slate-500 uppercase">Jours</span>
        </div>
    </div>
);

const WatchComplicationCorner = () => (
    <div className="w-24 h-12 bg-black rounded-r-full flex items-center pl-3 border-l-2 border-purple-500">
        <div className="text-right">
            <div className="text-white font-bold text-sm">+450</div>
            <div className="text-[8px] text-purple-400 uppercase font-bold">XP Today</div>
        </div>
    </div>
);

const WatchComplicationMoon = () => (
    <div className="w-16 h-16 bg-slate-900 rounded-full flex flex-col items-center justify-center border border-white/10">
        <span className="text-[8px] text-slate-400 uppercase mb-0.5">Rajab</span>
        <i className="fa-solid fa-moon text-yellow-200 text-lg"></i>
        <span className="text-xs font-bold text-white">15</span>
    </div>
);

// --- MAIN COMPONENT ---

const AppleWatchView: React.FC<AppleWatchViewProps> = ({ onBack }) => {
    const [isSubscribed, setIsSubscribed] = useState(false);

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30 pb-20">
            
            {/* Sticky Nav */}
            <div className="fixed top-0 left-0 right-0 z-50 p-4 pointer-events-none flex justify-between max-w-7xl mx-auto">
                <button onClick={onBack} className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition text-sm font-medium">
                    <i className="fa-solid fa-chevron-left"></i> Retour
                </button>
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
                
                <div className="animate-enter">
                    <Badge text="Disponible Q2 2026" color="bg-white/10 text-white border-white/20 mb-6" />
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
                        Votre Spiritualité <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Au Poignet.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
                        Priez, apprenez et progressez sans sortir votre téléphone. L'Apple Watch devient votre compagnon spirituel le plus discret et efficace.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                        <button 
                            onClick={() => setIsSubscribed(true)}
                            disabled={isSubscribed}
                            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:opacity-80 disabled:scale-100"
                        >
                            {isSubscribed ? '✅ Vous êtes inscrit !' : '📥 M\'avertir au lancement'}
                        </button>
                        <button className="flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-full font-bold hover:bg-white/20 transition">
                            <i className="fa-solid fa-play"></i> Voir la démo
                        </button>
                    </div>

                    {/* 3D Watch Visualization */}
                    <div className="relative mx-auto w-72 h-96 bg-black rounded-[3rem] border-[8px] border-[#262626] shadow-2xl flex items-center justify-center ring-1 ring-white/20 overflow-hidden">
                        {/* Screen */}
                        <div className="absolute inset-0 bg-black flex flex-col">
                            {/* Status Bar */}
                            <div className="flex justify-between px-6 py-4 text-[10px] text-slate-400">
                                <span>12:42</span>
                                <span className="text-green-400">DHUHR</span>
                            </div>
                            {/* Main Content */}
                            <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
                                <div className="w-16 h-16 rounded-full border-4 border-indigo-500 flex items-center justify-center mb-4 animate-pulse">
                                    <i className="fa-solid fa-person-praying text-2xl text-indigo-400"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-1">Prière en cours</h3>
                                <p className="text-slate-400 text-sm mb-6">Dhuhr • 00:07 écoulées</p>
                                <button className="w-full py-3 bg-green-500 text-black font-bold rounded-full text-sm hover:bg-green-400 transition">
                                    ✓ Terminer
                                </button>
                            </div>
                        </div>
                        {/* Glare */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-[2.5rem]"></div>
                    </div>
                </div>
            </section>

            {/* Video Demo Section */}
            <section className="py-20 px-4 bg-slate-900/30 border-y border-white/5">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1 space-y-8">
                            <h3 className="text-3xl font-bold text-white">Une expérience fluide</h3>
                            <div className="space-y-6">
                                {[
                                    { step: 1, text: "Notification Fajr : Tapotement doux au poignet." },
                                    { step: 2, text: "Levez le poignet : Le compte à rebours s'affiche." },
                                    { step: 3, text: "Après la prière : Un tap rapide sur '✓ Fait'." },
                                    { step: 4, text: "Célébration : Confettis haptiques + XP gagnés." }
                                ].map((item) => (
                                    <div key={item.step} className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm border border-indigo-500/30">
                                            {item.step}
                                        </div>
                                        <p className="text-slate-300">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="aspect-video bg-black rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
                                <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-indigo-900/10 transition"></div>
                                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 z-10 group-hover:scale-110 transition-transform">
                                    <i className="fa-solid fa-play text-3xl text-white ml-1"></i>
                                </div>
                                <p className="absolute bottom-4 text-xs text-slate-400 font-mono">DEMO_30s_HAPTICS.mp4</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Complications Showcase */}
            <section className="py-20 px-6">
                <SectionTitle title="Complications Cadran" subtitle="L'essentiel de votre foi, intégré à votre cadran préféré." />
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                    <div className="flex flex-col items-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-white/5">
                        <WatchComplicationLarge />
                        <div className="text-center">
                            <h4 className="font-bold text-white text-sm">Prochaine Prière</h4>
                            <p className="text-slate-500 text-xs">Format Large</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-white/5">
                        <WatchComplicationCircular />
                        <div className="text-center">
                            <h4 className="font-bold text-white text-sm">Streak</h4>
                            <p className="text-slate-500 text-xs">Circulaire</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-white/5 justify-center">
                        <WatchComplicationCorner />
                        <div className="text-center mt-4">
                            <h4 className="font-bold text-white text-sm">XP Gain</h4>
                            <p className="text-slate-500 text-xs">Coin (Corner)</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-white/5 justify-center">
                        <WatchComplicationMoon />
                        <div className="text-center mt-4">
                            <h4 className="font-bold text-white text-sm">Hijri</h4>
                            <p className="text-slate-500 text-xs">Phase Lunaire</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Haptics & Interaction */}
            <section className="py-20 px-6 bg-gradient-to-b from-slate-900 to-black">
                <div className="max-w-4xl mx-auto">
                    <SectionTitle title="Haptiques & Sensations" subtitle="Un langage vibratoire que vous seul comprenez." />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <i className="fa-solid fa-wave-square text-pink-500"></i> Signatures Vibratoires
                            </h3>
                            <ul className="space-y-3 text-sm text-slate-400">
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                    <span>Fajr</span>
                                    <span className="font-mono text-pink-300">•••— (Doux réveil)</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                    <span>Dhuhr</span>
                                    <span className="font-mono text-pink-300">••—• (Pause déj)</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                    <span>Asr</span>
                                    <span className="font-mono text-pink-300">—•• (Après-midi)</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                    <span>Maghrib</span>
                                    <span className="font-mono text-pink-300">•—•• (Coucher soleil)</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Isha</span>
                                    <span className="font-mono text-pink-300">—— (Calme)</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                                    <i className="fa-solid fa-hand-sparkles text-yellow-400"></i> Haptic Stories
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Quand vous atteignez un objectif, la montre ne vibre pas juste : elle raconte une histoire. 
                                    <br/>
                                    <span className="italic text-slate-500 text-xs mt-2 block">Pulse... Pause... Série rapide (Confettis) !</span>
                                </p>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                                    <i className="fa-solid fa-lungs text-sky-400"></i> Mode Khushu
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Pulse respiratoire pour la concentration : <br/>
                                    <span className="font-mono text-sky-300">4s IN • 7s HOLD • 8s OUT</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <FeatureCard 
                            icon="fa-satellite-dish" 
                            title="Mode Autonome" 
                            description="Tout fonctionne sans iPhone : Horaires, Qibla, Compteur Tasbih et Audio Duas (stockage local 500MB)."
                            badge="OFFLINE READY"
                            gradient="from-blue-900 to-slate-900"
                        />
                        <FeatureCard 
                            icon="fa-microphone-lines" 
                            title="Raccourcis Siri" 
                            description="« Dis Siri, marque Dhuhr fait ». « Dis Siri, récite une Dua ». Contrôlez tout à la voix."
                            gradient="from-purple-900 to-slate-900"
                        />
                        <FeatureCard 
                            icon="fa-heart-pulse" 
                            title="Santé & Focus" 
                            description="Vos prières comptent comme 'Mindful Minutes'. Analyse du sommeil pour un réveil Fajr optimal."
                            gradient="from-red-900 to-slate-900"
                        />
                        <FeatureCard 
                            icon="fa-moon" 
                            title="DND Spirituel" 
                            description="Détection automatique de la position de prière (gyroscope) pour activer 'Ne Pas Déranger'."
                            gradient="from-indigo-900 to-slate-900"
                        />
                        <FeatureCard 
                            icon="fa-users" 
                            title="Family Watch" 
                            description="Tableau de bord familial unifié. Notifications « Toute la famille a prié ! 🎉 »"
                            gradient="from-green-900 to-slate-900"
                        />
                        <FeatureCard 
                            icon="fa-mountain-sun" 
                            title="Ultra Endurance" 
                            description="Bouton Action personnalisable (Dua Urgente). Boussole Qibla haute précision. Mode Nuit."
                            badge="APPLE WATCH ULTRA"
                            gradient="from-orange-900 to-slate-900"
                        />
                    </div>
                </div>
            </section>

            {/* Developer Preview */}
            <section className="py-20 px-6 bg-[#111]">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <Badge text="DEVELOPER PREVIEW" color="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-4" />
                        <h2 className="text-3xl font-bold text-white mb-4">Architecture Native</h2>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            L'intégration Apple Watch utilise les dernières API de watchOS pour une performance optimale et une consommation de batterie minimale.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm text-slate-300">
                            <li className="flex items-center gap-3"><i className="fa-brands fa-swift text-orange-500 text-lg"></i> SwiftUI pour l'interface fluide</li>
                            <li className="flex items-center gap-3"><i className="fa-solid fa-database text-blue-500 text-lg"></i> CoreData avec CloudKit Mirroring</li>
                            <li className="flex items-center gap-3"><i className="fa-solid fa-bell text-red-500 text-lg"></i> UserNotifications avec Actions</li>
                        </ul>
                    </div>
                    <div className="flex-1 w-full space-y-6">
                        <CodeBlock 
                            title="WatchMainScreen.tsx (React Native / Expo)"
                            language="TYPESCRIPT"
                            code={`import { View, Text, TouchableOpacity } from 'react-native';

function WatchMainScreen() {
  return (
    <ScrollView>
      {/* Next Prayer Card */}
      <View style={styles.prayerCard}>
        <Text style={styles.prayerName}>DHUHR</Text>
        <Text style={styles.countdown}>dans 47min</Text>
        <Text style={styles.time}>12:45</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn}>
          <Text>🤲 Dua</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Text>🧭 Qibla</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}`} 
                        />
                        <CodeBlock 
                            title="PrayerNotification.swift (Native)"
                            language="SWIFT"
                            code={`import UserNotifications
import CoreHaptics

func sendPrayerNotification(prayer: Prayer) {
    let content = UNMutableNotificationContent()
    content.title = "🕌 \(prayer.name)"
    content.categoryIdentifier = "PRAYER_CATEGORY"
    
    // Haptic pattern unique
    content.userInfo = ["hapticPattern": prayer.hapticPattern]
    
    // Actions rapides
    let markDoneAction = UNNotificationAction(
        identifier: "MARK_DONE",
        title: "✓ Fait",
        options: [.foreground]
    )
    
    // ... Add categories & Request
}`} 
                        />
                    </div>
                </div>
            </section>

            {/* Comparison & Pricing */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Comparison */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Compatibilité</h3>
                        <div className="overflow-hidden rounded-xl border border-white/10">
                            <table className="w-full text-left text-sm text-slate-400">
                                <thead className="bg-white/5 text-white font-bold">
                                    <tr>
                                        <th className="p-4">Feature</th>
                                        <th className="p-4 text-center">Series 6-8</th>
                                        <th className="p-4 text-center text-indigo-400">Series 9</th>
                                        <th className="p-4 text-center text-orange-400">Ultra</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    <tr className="hover:bg-white/5">
                                        <td className="p-4 font-medium text-white">App Complète</td>
                                        <td className="p-4 text-center">✅</td>
                                        <td className="p-4 text-center">✅</td>
                                        <td className="p-4 text-center">✅</td>
                                    </tr>
                                    <tr className="hover:bg-white/5">
                                        <td className="p-4 font-medium text-white">Haptics</td>
                                        <td className="p-4 text-center">Std</td>
                                        <td className="p-4 text-center">Avancé</td>
                                        <td className="p-4 text-center">Fort</td>
                                    </tr>
                                    <tr className="hover:bg-white/5">
                                        <td className="p-4 font-medium text-white">Double Tap</td>
                                        <td className="p-4 text-center opacity-30">❌</td>
                                        <td className="p-4 text-center">✅</td>
                                        <td className="p-4 text-center">✅</td>
                                    </tr>
                                    <tr className="hover:bg-white/5">
                                        <td className="p-4 font-medium text-white">Action Button</td>
                                        <td className="p-4 text-center opacity-30">❌</td>
                                        <td className="p-4 text-center opacity-30">❌</td>
                                        <td className="p-4 text-center">✅</td>
                                    </tr>
                                    <tr className="hover:bg-white/5">
                                        <td className="p-4 font-medium text-white">GPS Précis</td>
                                        <td className="p-4 text-center">L1</td>
                                        <td className="p-4 text-center">L1</td>
                                        <td className="p-4 text-center">L1+L5</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pricing */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Modèle Économique</h3>
                        <div className="space-y-4">
                            {/* Free */}
                            <div className="p-6 rounded-2xl border border-white/10 bg-slate-900">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-bold text-lg">Gratuit</h4>
                                    <span className="text-xs font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">BASIQUE</span>
                                </div>
                                <ul className="space-y-2 text-sm text-slate-400 mb-4">
                                    <li>• Notifications prières simples</li>
                                    <li>• 3 Complications de base</li>
                                    <li>• Mode autonome (cache 7 jours)</li>
                                </ul>
                            </div>
                            
                            {/* Premium */}
                            <div className="p-6 rounded-2xl border border-indigo-500/50 bg-gradient-to-br from-indigo-900/20 to-slate-900 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">INCLUS DANS PREMIUM</div>
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-bold text-lg text-white">Watch Pro</h4>
                                    <span className="text-indigo-400 font-bold">9.99€/mois</span>
                                </div>
                                <ul className="space-y-2 text-sm text-slate-300 mb-6">
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-400 text-xs"></i> Complications illimitées & custom</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-400 text-xs"></i> Autonomie Offline 30 jours</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-400 text-xs"></i> Haptiques personnalisés (créateur)</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-400 text-xs"></i> Audio HD Duas & Coran</li>
                                </ul>
                                <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-lg transition text-sm">
                                    Passer Premium
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roadmap Timeline */}
            <section className="py-20 px-6 max-w-4xl mx-auto">
                <SectionTitle title="Roadmap Développement" />
                <div className="relative border-l-2 border-white/10 ml-4 space-y-12">
                    {[
                        { phase: "Phase 1 : MVP", date: "Q2 2026", items: ["Complications essentielles", "Notifications", "Validation rapide"] },
                        { phase: "Phase 2 : Avancé", date: "Q3 2026", items: ["Haptics custom", "Santé complète", "Siri Shortcuts"] },
                        { phase: "Phase 3 : Premium", date: "Q4 2026", items: ["IA prédictive", "Routines auto", "Social features"] },
                        { phase: "Phase 4 : Innovation", date: "2027", items: ["Analyse HRV spirituelle", "Coach IA Watch", "AR Qibla"] }
                    ].map((milestone, idx) => (
                        <div key={idx} className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-black"></div>
                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1 block">{milestone.date}</span>
                            <h4 className="text-xl font-bold text-white mb-2">{milestone.phase}</h4>
                            <ul className="space-y-1 text-sm text-slate-400">
                                {milestone.items.map((item, i) => <li key={i}>• {item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <section className="py-16 text-center border-t border-white/10 bg-slate-900/30">
                <h2 className="text-2xl font-bold text-white mb-6">Prêt à porter votre foi ?</h2>
                <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition shadow-xl">
                    M'avertir au lancement
                </button>
            </section>

        </div>
    );
};

export default AppleWatchView;
