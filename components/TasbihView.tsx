import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';

const DAILY_TASBIHS = [
    {
        arabic: "سُبْحَانَ اللهِ",
        transliteration: "Subḥānallāh",
        translation: "Gloire à Allah",
        usage: "Dire 33 fois après chaque prière, ou à tout moment.",
        virtue: "Le Prophète ﷺ a dit : « Dire Subhanallah 33 fois, Alhamdulillah 33 fois et Allahu Akbar 34 fois après la prière équivaut à un trésor du Paradis. »"
    },
    {
        arabic: "الْحَمْدُ لِلَّهِ",
        transliteration: "Alḥamdulillāh",
        translation: "Louange à Allah",
        usage: "Après un bienfait, un repas, ou chaque prière.",
        virtue: "Remercier Allah pour tout ce qu’Il accorde."
    },
    {
        arabic: "اللَّهُ أَكْبَرُ",
        transliteration: "Allāhu Akbar",
        translation: "Allah est le Plus Grand",
        usage: "34 fois après chaque prière, ou pour se fortifier avant un effort.",
        virtue: "Éveille la conscience d’Allah à chaque instant."
    },
    {
        arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ",
        transliteration: "Lā ilāha illā Allāh",
        translation: "Il n’y a de divinité qu’Allah",
        usage: "À tout moment du jour, surtout le matin et le soir.",
        virtue: "Meilleure des paroles, elle renouvelle la foi."
    },
    {
        arabic: "أَسْتَغْفِرُ اللّٰهَ",
        transliteration: "Astaghfirullāh",
        translation: "Je demande pardon à Allah",
        usage: "Répéter souvent dans la journée.",
        virtue: "Efface les péchés et ouvre les portes du bien."
    },
    {
        arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ",
        transliteration: "Subḥānallāhi wa biḥamdih",
        translation: "Gloire et louange à Allah",
        usage: "100 fois par jour.",
        virtue: "Efface les péchés, même nombreux comme l’écume de la mer."
    },
    {
        arabic: "سُبْحَانَ اللهِ الْعَظِيمِ",
        transliteration: "Subḥānallāhi al-ʿAẓīm",
        translation: "Gloire à Allah, le Très Grand",
        usage: "En dhikr général, ou avec le précédent.",
        virtue: "“Deux paroles légères sur la langue, lourdes dans la balance : Subḥānallāhi wa biḥamdih, Subḥānallāhi al-ʿAẓīm.”"
    },
    {
        arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ",
        transliteration: "Lā ḥawla wa lā quwwata illā billāh",
        translation: "Il n’y a de force ni de puissance qu’en Allah",
        usage: "Dans les difficultés, ou quand on cherche du courage.",
        virtue: "Trésor du Paradis, apaise le cœur."
    },
    {
        arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
        transliteration: "Allāhumma ṣalli ‘alā Muḥammad",
        translation: "Ô Allah, bénis Muhammad",
        usage: "Autant de fois que possible, surtout le vendredi.",
        virtue: "Chaque invocation pour le Prophète ﷺ apporte 10 bénédictions."
    },
    {
        arabic: "سُبْحَانَ اللهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ",
        transliteration: "Subḥānallāh walḥamdulillāh wa lā ilāha illā Allāh wallāhu Akbar",
        translation: "Gloire à Allah, louange à Allah, nul dieu sauf Allah, et Allah est le Plus Grand",
        usage: "Tasbih complet, souvent récité ensemble.",
        virtue: "Rassemble les meilleures paroles citées dans le Coran et la Sunna."
    }
];

const TasbihView: React.FC = () => {
    const { 
        currentUser,
        syncMode,
        partner,
        incrementTasbih,
        getTasbihCountForDate,
        getTasbihCountForWeek,
        getLifetimeTasbihCount,
        resetLifetimeTasbih,
        sharedDhikr,
        incrementSharedDhikr,
        changeSharedDhikrPhrase,
        resetSharedDhikr
    } = useData();

    const [count, setCount] = useState(0);
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    
    const todayStr = new Date().toISOString().split('T')[0];
    const dailyCount = getTasbihCountForDate(currentUser.id, todayStr);
    const weeklyCount = getTasbihCountForWeek(currentUser.id);
    const lifetimeCount = getLifetimeTasbihCount(currentUser.id);

    const increment = () => {
        const newCount = count + 1;
        if (newCount === 33 || newCount === 66 || newCount === 99) {
            if (window.navigator.vibrate) {
                window.navigator.vibrate(100);
            }
        }
        setCount(newCount > 99 ? 1 : newCount);
        incrementTasbih();
    };

    const reset = () => setCount(0);
    
    const nextPhrase = () => {
        setPhraseIndex((prevIndex) => (prevIndex + 1) % DAILY_TASBIHS.length);
        reset();
    };

    const prevPhrase = () => {
        setPhraseIndex((prevIndex) => (prevIndex - 1 + DAILY_TASBIHS.length) % DAILY_TASBIHS.length);
        reset();
    };
    
    const currentDhikr = DAILY_TASBIHS[phraseIndex];
    const currentSharedDhikr = DAILY_TASBIHS[sharedDhikr.phraseIndex];

    return (
        <div className="max-w-md mx-auto text-center pb-20 md:pb-6 animate-fade-in space-y-8">
            {/* Individual Tasbih */}
            <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="mb-6">
                    <div className="flex justify-between items-center">
                        <p className="text-lg font-semibold text-[rgb(var(--color-text-muted))]">Mon Dhikr Quotidien</p>
                        <button onClick={() => setIsInfoOpen(v => !v)} title="Information" className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                            <i className={`fa-solid fa-circle-info ${isInfoOpen ? 'text-[rgb(var(--color-primary))]' : ''}`}></i>
                        </button>
                    </div>
                    <div className="flex items-center justify-center gap-2 sm:gap-4 mt-2">
                        <button onClick={prevPhrase} title="Précédent" className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <div className="flex-grow text-center">
                            <h2 className="text-3xl font-bold text-[rgb(var(--color-primary))] font-serif" dir="rtl">{currentDhikr.arabic}</h2>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">{currentDhikr.transliteration}</p>
                            <p className="text-md font-semibold text-[rgb(var(--color-text-base))]">{currentDhikr.translation}</p>
                        </div>
                         <button onClick={nextPhrase} title="Suivant" className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
                
                {isInfoOpen && (
                    <div className="text-left bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg mb-6 animate-fade-in">
                        <h4 className="font-bold text-[rgb(var(--color-text-base))]">Usage Recommandé</h4>
                        <p className="text-sm text-[rgb(var(--color-text-muted))] mb-2">{currentDhikr.usage}</p>
                        <h4 className="font-bold text-[rgb(var(--color-text-base))]">Vertu</h4>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">{currentDhikr.virtue}</p>
                    </div>
                )}


                <div onClick={increment} className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto bg-gradient-to-br from-[rgb(var(--color-bg-muted))] to-[rgb(var(--color-bg-card))] rounded-full flex items-center justify-center flex-col cursor-pointer select-none shadow-inner group">
                    <div className="absolute inset-4 border-[10px] border-[rgb(var(--color-primary))] rounded-full transition-transform duration-200 group-active:scale-95"></div>
                    <span className="text-7xl sm:text-8xl font-bold text-[rgb(var(--color-text-base))] z-10">{count}</span>
                    <span className="text-lg font-semibold text-[rgb(var(--color-text-muted))] z-10">/ 99</span>
                </div>

                <div className="flex items-center justify-center mt-8">
                     <button onClick={reset} className="px-5 py-2 text-sm font-semibold text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition">
                        <i className="fa-solid fa-arrow-rotate-left mr-2"></i>Réinitialiser cycle
                    </button>
                </div>
                 <div className="mt-6 pt-6 border-t border-[rgb(var(--color-border))]">
                     <div className="grid grid-cols-3 gap-4">
                         <div className="text-center">
                            <p className="font-bold text-2xl text-[rgb(var(--color-text-base))]">{dailyCount}</p>
                            <p className="text-xs text-[rgb(var(--color-text-muted))] uppercase font-semibold">Aujourd'hui</p>
                        </div>
                         <div className="text-center">
                            <p className="font-bold text-2xl text-[rgb(var(--color-text-base))]">{weeklyCount}</p>
                            <p className="text-xs text-[rgb(var(--color-text-muted))] uppercase font-semibold">Cette semaine</p>
                        </div>
                         <div className="text-center">
                            <p className="font-bold text-2xl text-[rgb(var(--color-text-base))]">{lifetimeCount}</p>
                            <p className="text-xs text-[rgb(var(--color-text-muted))] uppercase font-semibold">Total Absolu</p>
                        </div>
                     </div>
                      <button onClick={resetLifetimeTasbih} className="mt-4 text-xs text-red-500 hover:underline">
                        Réinitialiser le total absolu
                    </button>
                 </div>
            </div>
            
            {/* Shared Tasbih for Duo Mode */}
            {syncMode === 'couple' && (
                <div className="bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <i className="fa-solid fa-handshake-angle text-2xl text-[rgb(var(--color-primary))]"></i>
                        <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">Réciter Ensemble</h3>
                    </div>
                    <div className="flex items-center justify-center gap-2 sm:gap-4 mt-2 mb-6">
                        <button onClick={() => changeSharedDhikrPhrase('prev')} title="Précédent" className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <div className="flex-grow text-center">
                            <h2 className="text-2xl font-bold text-[rgb(var(--color-primary))] font-serif" dir="rtl">{currentSharedDhikr.arabic}</h2>
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1">{currentSharedDhikr.translation}</p>
                        </div>
                         <button onClick={() => changeSharedDhikrPhrase('next')} title="Suivant" className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition-colors">
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>

                     <div onClick={incrementSharedDhikr} className="relative w-48 h-48 mx-auto bg-gradient-to-br from-[rgb(var(--color-bg-muted))] to-[rgb(var(--color-bg-card))] rounded-full flex items-center justify-center flex-col cursor-pointer select-none shadow-inner group">
                        <div className="absolute inset-3 border-8 border-[rgb(var(--color-primary))] rounded-full transition-transform duration-200 group-active:scale-95 flex items-center justify-center">
                            <div className="flex items-center">
                                <span className="font-bold text-sm text-[rgb(var(--color-text-muted))]">{currentUser.displayName.charAt(0)}</span>
                                <i className="fa-solid fa-plus fa-xs mx-1 text-[rgb(var(--color-text-muted))]"></i>
                                <span className="font-bold text-sm text-[rgb(var(--color-text-muted))]">{partner?.displayName.charAt(0) || '?'}</span>
                            </div>
                        </div>
                        <span className="text-6xl font-bold text-[rgb(var(--color-text-base))] z-10">{sharedDhikr.count}</span>
                    </div>

                     <div className="flex items-center justify-center mt-6">
                        <button onClick={resetSharedDhikr} className="px-5 py-2 text-sm font-semibold text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition">
                            <i className="fa-solid fa-arrow-rotate-left mr-2"></i>Réinitialiser
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TasbihView;