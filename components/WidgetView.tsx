// components/WidgetView.tsx
import React from 'react';

interface WidgetViewProps {
    onBack: () => void;
}

const FeatureSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-4">{title}</h3>
        <div className="space-y-6">
            {children}
        </div>
    </div>
);

const WidgetView: React.FC<WidgetViewProps> = ({ onBack }) => {
    return (
        <div className="max-w-4xl mx-auto pb-20 md:pb-6 space-y-8 animate-fade-in">
            <div className="flex items-center">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    <span className="text-sm font-semibold">Retour au profil</span>
                </button>
            </div>

            <div className="text-center p-8 bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl overflow-hidden relative">
                 <div className="absolute -top-16 -right-16 w-60 h-60 bg-blue-400/10 rounded-full filter blur-3xl"></div>
                 <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-400/10 rounded-full filter blur-2xl"></div>

                <div className="relative z-10">
                    <div className="inline-block p-4 bg-slate-100 dark:bg-slate-800 rounded-3xl">
                         <i className="fa-solid fa-mobile-screen-button text-7xl text-[rgb(var(--color-primary))]"></i>
                    </div>
                    <h1 className="text-4xl font-extrabold text-[rgb(var(--color-text-base))] mt-6">Intégration Widgets iOS</h1>
                    <p className="text-lg text-[rgb(var(--color-text-muted))] mt-2">Concept : L'essentiel de votre pratique, directement sur l'écran d'accueil.</p>
                    <p className="mt-4 text-sm font-bold bg-amber-400 text-amber-900 px-3 py-1 rounded-full inline-block">Bientôt Disponible</p>
                </div>
            </div>

            <FeatureSection title="Widgets d'Écran d'Accueil">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {/* Small Widget */}
                    <div className="bg-slate-800 p-1.5 rounded-3xl shadow-lg w-full max-w-[200px] mx-auto">
                        <div className="bg-black text-white p-4 rounded-2xl aspect-square flex flex-col justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-400 uppercase">Prochaine Prière</p>
                                <p className="text-3xl font-bold">Asr</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xl font-semibold">-01:23:45</p>
                                <p className="text-xs text-gray-400 flex items-center justify-end gap-1"><i className="fa-solid fa-check-circle text-teal-400"></i> Appuyer pour valider</p>
                            </div>
                        </div>
                    </div>
                    {/* Medium Widget */}
                    <div className="bg-slate-800 p-1.5 rounded-3xl shadow-lg w-full max-w-[420px] mx-auto">
                         <div className="bg-black text-white p-4 rounded-2xl aspect-[2/1] flex gap-4">
                            <div className="w-1/3 flex flex-col items-center justify-center bg-gray-900 rounded-lg p-2">
                                <i className="fa-solid fa-fire text-4xl text-orange-400"></i>
                                <p className="text-2xl font-bold mt-1">12</p>
                                <p className="text-xs text-gray-400">jours</p>
                            </div>
                            <div className="w-2/3">
                                <ul className="space-y-1 text-sm">
                                    <li className="flex justify-between items-center"><span className="opacity-50 line-through">Fajr</span> <i className="fa-solid fa-check-circle text-teal-400"></i></li>
                                    <li className="flex justify-between items-center"><span className="opacity-50 line-through">Dhuhr</span> <i className="fa-solid fa-check-circle text-teal-400"></i></li>
                                    <li className="flex justify-between items-center font-bold">Asr <i className="fa-regular fa-circle text-gray-600"></i></li>
                                    <li className="flex justify-between items-center">Maghrib <i className="fa-regular fa-circle text-gray-600"></i></li>
                                    <li className="flex justify-between items-center">Isha <i className="fa-regular fa-circle text-gray-600"></i></li>
                                </ul>
                            </div>
                         </div>
                    </div>
                </div>
                {/* Large Widget */}
                 <div className="bg-slate-800 p-1.5 rounded-3xl shadow-lg w-full max-w-[420px] mx-auto md:col-span-2">
                     <div className="bg-black text-white p-4 rounded-2xl aspect-square flex flex-col justify-between">
                        <div>
                             <h3 className="text-sm font-bold mb-2">Aperçu du Jour</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <ul className="space-y-0.5 text-xs">
                                     <li className="flex justify-between items-center"><span className="opacity-50">Fajr</span> <i className="fa-solid fa-check text-teal-400"></i></li>
                                     <li className="flex justify-between items-center"><span className="opacity-50">Dhuhr</span> <i className="fa-solid fa-check text-teal-400"></i></li>
                                     <li className="flex justify-between items-center font-bold">Asr <i className="fa-regular fa-circle text-gray-600"></i></li>
                                </ul>
                                <div className="grid grid-cols-7 gap-1">
                                    {[...Array(28)].map((_,i) => <div key={i} className={`w-full aspect-square rounded-sm ${[2,5,6,10,12,13,14,18,19,20,21,24,25,26,27].includes(i) ? 'bg-teal-700' : 'bg-gray-800'}`}></div>)}
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                             <div className="bg-gray-900 p-1 rounded-md"><p className="font-bold text-lg">2/5</p><p className="opacity-60">Prières</p></div>
                             <div className="bg-gray-900 p-1 rounded-md"><p className="font-bold text-lg">7</p><p className="opacity-60">Duas</p></div>
                             <div className="bg-gray-900 p-1 rounded-md"><p className="font-bold text-lg">15</p><p className="opacity-60">Versets</p></div>
                        </div>
                         <div className="grid grid-cols-3 gap-2">
                            <button className="bg-gray-800 p-2 rounded-lg text-center text-xs hover:bg-gray-700"><i className="fa-solid fa-hand-dots block mb-1"></i>Tasbih</button>
                            <button className="bg-gray-800 p-2 rounded-lg text-center text-xs hover:bg-gray-700"><i className="fa-solid fa-hands-praying block mb-1"></i>Dua Jour</button>
                            <button className="bg-gray-800 p-2 rounded-lg text-center text-xs hover:bg-gray-700"><i className="fa-solid fa-robot block mb-1"></i>Coach IA</button>
                         </div>
                     </div>
                </div>
            </FeatureSection>

            <FeatureSection title="Widgets d'Écran de Verrouillage">
                 <div className="bg-slate-900 p-6 rounded-2xl shadow-lg w-full max-w-md mx-auto">
                     <p className="text-center text-sm font-semibold text-gray-400">Prochaine prière dans 01:23:45 • Série 12🔥</p>
                     <p className="text-center text-7xl font-bold text-white my-4">16:21</p>
                    <div className="flex justify-center items-center gap-4">
                        <div className="bg-black/50 backdrop-blur-sm rounded-full w-20 h-20 flex flex-col items-center justify-center text-white">
                             <p className="font-bold text-2xl">Asr</p>
                             <div className="w-12 h-1 bg-gray-600 rounded-full mt-1"><div className="w-1/3 h-1 bg-teal-400 rounded-full"></div></div>
                        </div>
                         <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-3 h-20 flex-1 text-white flex items-center justify-center">
                            <p className="font-semibold text-xl">Prochaine: Asr à 17:45</p>
                        </div>
                    </div>
                </div>
            </FeatureSection>

             <FeatureSection title="Interactivité (iOS 17+)">
                <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg">
                    <ul className="space-y-3">
                         <li className="flex items-start gap-3"><i className="fa-solid fa-check-circle text-teal-500 mt-1"></i><span>Validez une prière directement depuis le widget, sans ouvrir l'application.</span></li>
                         <li className="flex items-start gap-3"><i className="fa-solid fa-check-circle text-teal-500 mt-1"></i><span>Balayez (swipe) pour voir les détails ou les prochaines prières.</span></li>
                         <li className="flex items-start gap-3"><i className="fa-solid fa-check-circle text-teal-500 mt-1"></i><span>Appuyez longuement pour accéder à un menu d'actions rapides (ex: lancer Tasbih).</span></li>
                    </ul>
                </div>
            </FeatureSection>
        </div>
    );
};

export default WidgetView;
