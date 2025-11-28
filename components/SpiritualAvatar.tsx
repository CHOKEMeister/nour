
import React, { useState, useMemo, useRef } from 'react';
import { useData } from '../context/DataContext.tsx';
import { useMockGamificationData } from '../hooks/useMockGamificationData.ts';
import { SURAHS } from '../constants.ts';
import { NOURANIYAH_LEVELS } from '../data/nouraniyah-data.ts';
import type { DuaUserData } from '../types.ts';

// Helper to get tree stage based on level
const getTreeStage = (level: number) => {
    if (level <= 10) return { name: "Pousse", stage: 1 };
    if (level <= 25) return { name: "Arbre jeune", stage: 2 };
    if (level <= 50) return { name: "Arbre mature", stage: 3 };
    if (level <= 75) return { name: "Arbre ancestral", stage: 4 };
    if (level <= 99) return { name: "Arbre de lumière", stage: 5 };
    return { name: "Arbre du Paradis", stage: 6 };
};

const SpiritualAvatar: React.FC = () => {
    // State for customization
    const [treeType, setTreeType] = useState<'palm' | 'olive' | 'cedar'>('cedar');
    const [background, setBackground] = useState<'oasis' | 'mountain' | 'mosque'>('oasis');
    const [lastWatered, setLastWatered] = useState(() => localStorage.getItem('lastWatered') || '');
    const [isWatering, setIsWatering] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const sceneRef = useRef<HTMLDivElement>(null);

    // Get data from contexts
    const { currentUser, surahProgress, duaUserData, completedLessons, getStreak, allGroupMembers, getUser } = useData();
    const { gamificationData } = useMockGamificationData();

    // Memoized calculations for tree elements
    const treeData = useMemo(() => {
        const userSurahProgress = surahProgress[currentUser.id] || [];
        const fruitCount = userSurahProgress.filter(p => p.status === 'done').length;
        const lastReadSurah = userSurahProgress.length > 0 ? SURAHS.find(s => s.id === userSurahProgress[userSurahProgress.length - 1].surahId)?.name : 'Aucune';

        const userDuaData = duaUserData[currentUser.id] || {};
        // FIX: Cast `d` to `DuaUserData` because Object.values infers `unknown` for this specific record structure.
        const flowerCount = Object.values(userDuaData).filter(d => (d as DuaUserData).isFavorite).length;

        const allLessons = NOURANIYAH_LEVELS.flatMap(l => l.lessons);
        const userCompletedLessons = completedLessons[currentUser.id] || [];
        const goldenLeafCount = allLessons.filter(l => userCompletedLessons.includes(l.id)).length;

        const streak = getStreak(currentUser.id);

        return {
            level: gamificationData.level,
            xp: gamificationData.xp,
            xpToNextLevel: gamificationData.xpToNextLevel,
            stageInfo: getTreeStage(gamificationData.level),
            fruitCount,
            lastReadSurah,
            flowerCount,
            goldenLeafCount,
            streak: streak.currentDays,
        };
    }, [gamificationData, surahProgress, duaUserData, completedLessons, getStreak, currentUser.id]);

    const handleWatering = () => {
        const today = new Date().toISOString().split('T')[0];
        if (lastWatered === today) return;
        
        setIsWatering(true);
        setTimeout(() => {
            setLastWatered(today);
            localStorage.setItem('lastWatered', today);
            setIsWatering(false);
        }, 2000);
    };

    const handleExport = () => {
        // Simulation d'export
        setIsExporting(true);
        setTimeout(() => {
            alert("Image de votre arbre sauvegardée ! (Simulation)");
            setIsExporting(false);
        }, 1000);
    };

    const isWateredToday = lastWatered === new Date().toISOString().split('T')[0];

    const treeElements = {
        fruits: Math.min(treeData.fruitCount, 20), // Max 20 visible fruits
        flowers: Math.min(treeData.flowerCount, 20), // Max 20 visible flowers
        leaves: Math.min(treeData.goldenLeafCount, 20), // Max 20 visible golden leaves
    };
    
    // Generate random positions for elements
    const positions = useMemo(() => {
        const pos: {fruits: any[], flowers: any[], leaves: any[]} = { fruits: [], flowers: [], leaves: [] };
        for(let i = 0; i < 20; i++) {
            pos.fruits.push({ top: `${Math.random() * 50 + 20}%`, left: `${Math.random() * 60 + 20}%`, animationDelay: `${Math.random() * 2}s`});
            pos.flowers.push({ top: `${Math.random() * 50 + 20}%`, left: `${Math.random() * 60 + 20}%`, animationDelay: `${Math.random() * 2}s` });
            pos.leaves.push({ top: `${Math.random() * 50 + 20}%`, left: `${Math.random() * 60 + 20}%`, animationDelay: `${Math.random() * 2}s` });
        }
        return pos;
    }, []);

    const buttonBaseClass = "p-3 rounded-lg text-center transition-all duration-200 flex flex-col items-center justify-center h-20";
    const selectedClass = "bg-teal-500/10 text-[rgb(var(--color-primary))] ring-2 ring-inset ring-[rgb(var(--color-primary))]";
    const unselectedClass = "bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-border))] hover:text-[rgb(var(--color-text-base))]";


    return (
        <div className="pb-20 md:pb-6 space-y-6">
            {/* Scene Container */}
            <div ref={sceneRef} className={`relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 group`}>
                {/* Dynamic Background */}
                <div className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
                    background === 'oasis' ? 'bg-[url("https://images.unsplash.com/photo-1548266652-99cf27701ced?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")]' :
                    background === 'mountain' ? 'bg-[url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")]' :
                    'bg-[url("https://images.unsplash.com/photo-1564121211835-e88c852648ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")]'
                }`}>
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Sun/Light */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-200/80 blur-xl rounded-full animate-pulse-slow"></div>

                {/* The Tree */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full flex items-end justify-center pb-10">
                    <div className={`relative transition-all duration-1000 ${
                        treeData.stageInfo.stage === 1 ? 'w-4 h-12' : 
                        treeData.stageInfo.stage === 2 ? 'w-8 h-32' : 
                        treeData.stageInfo.stage === 3 ? 'w-16 h-48' : 
                        treeData.stageInfo.stage === 4 ? 'w-24 h-64' : 
                        'w-32 h-72'
                    }`}>
                        {/* Trunk */}
                        <div className={`w-full h-full mx-auto rounded-t-full relative ${
                            treeType === 'palm' ? 'bg-amber-700' : 
                            treeType === 'olive' ? 'bg-stone-600' : 
                            'bg-amber-900'
                        }`}>
                            {/* Texture */}
                            <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#000_5px,#000_10px)]"></div>
                        </div>

                        {/* Foliage Area */}
                        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none">
                            
                            {/* Leaves Clumps */}
                            <div className={`absolute top-1/4 left-1/4 w-full h-full rounded-full blur-sm opacity-90 ${
                                treeType === 'palm' ? 'bg-green-600 clip-path-palm' :
                                treeType === 'olive' ? 'bg-olive-700 rounded-[60%]' :
                                'bg-emerald-800 rounded-t-full'
                            }`}></div>

                            {/* FRUITS (Surahs) */}
                            {[...Array(treeElements.fruits)].map((_, i) => (
                                 <div key={`fruit-${i}`} className="absolute w-4 h-4 bg-red-500 rounded-full shadow-sm animate-bounce-subtle" 
                                      style={positions.fruits[i]}
                                      title={`Sourate lue !`}>
                                    <div className="absolute top-0 right-0 w-1 h-1 bg-white/50 rounded-full"></div>
                                </div>
                            ))}

                            {/* FLOWERS (Duas) */}
                             {[...Array(treeElements.flowers)].map((_, i) => (
                                 <div key={`flower-${i}`} className="absolute w-3 h-3 bg-pink-300 rounded-full shadow-sm animate-pulse" 
                                      style={positions.flowers[i]}>
                                </div>
                            ))}

                            {/* GOLDEN LEAVES (Arabic) */}
                            {[...Array(treeElements.leaves)].map((_, i) => (
                                 <div key={`leaf-${i}`} className="absolute w-3 h-3 bg-yellow-400 rounded-tr-lg rounded-bl-lg shadow-sm animate-wiggle" 
                                      style={positions.leaves[i]}>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Watering Animation Overlay */}
                {isWatering && (
                    <div className="absolute inset-0 pointer-events-none z-20">
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-6xl animate-bounce">💧</div>
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="absolute bg-blue-400 w-1 h-4 rounded-full animate-rain" style={{
                                left: `${40 + Math.random() * 20}%`,
                                top: `${20 + Math.random() * 10}%`,
                                animationDelay: `${Math.random() * 0.5}s`
                            }}></div>
                        ))}
                    </div>
                )}

                {/* Overlay Info */}
                <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    <p className="text-white text-xs font-bold">{treeType.toUpperCase()} • {treeData.stageInfo.name}</p>
                </div>
            </div>
            
            {/* UI Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Stats & Progress */}
                <div className="lg:col-span-2 bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">L'État de votre Jardin</h3>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Niveau {treeData.level}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center">
                            <i className="fa-solid fa-droplet text-sky-500 text-xl mb-1"></i>
                            <p className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{treeData.streak}</p>
                            <p className="text-[10px] uppercase text-[rgb(var(--color-text-muted))] font-bold">Série (Jours)</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center">
                            <i className="fa-solid fa-apple-whole text-red-500 text-xl mb-1"></i>
                            <p className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{treeData.fruitCount}</p>
                            <p className="text-[10px] uppercase text-[rgb(var(--color-text-muted))] font-bold">Fruits (Sourates)</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center">
                            <i className="fa-solid fa-fan text-pink-400 text-xl mb-1"></i>
                            <p className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{treeData.flowerCount}</p>
                            <p className="text-[10px] uppercase text-[rgb(var(--color-text-muted))] font-bold">Fleurs (Duas)</p>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center">
                            <i className="fa-solid fa-leaf text-yellow-500 text-xl mb-1"></i>
                            <p className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{treeData.goldenLeafCount}</p>
                            <p className="text-[10px] uppercase text-[rgb(var(--color-text-muted))] font-bold">Feuilles d'Or (Savoir)</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-[rgb(var(--color-text-muted))]">Prochaine floraison (Niveau {treeData.level + 1})</span>
                            <span className="font-bold text-[rgb(var(--color-primary))]">{treeData.xp} / {treeData.xpToNextLevel} XP</span>
                        </div>
                        <div className="w-full h-2 bg-[rgb(var(--color-bg-muted))] rounded-full overflow-hidden">
                            <div className="h-full bg-[rgb(var(--color-primary))]" style={{ width: `${(treeData.xp / treeData.xpToNextLevel) * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-4">Entretenir</h3>
                    <div className="space-y-3">
                         <button onClick={handleWatering} disabled={isWateredToday} className={`w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg transition border-2 ${isWateredToday ? 'bg-green-100 border-green-200 text-green-700 cursor-default' : 'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100'}`}>
                             <i className={`fa-solid ${isWateredToday ? 'fa-check' : 'fa-hand-holding-droplet'} text-xl`}></i>
                             <div className="text-left">
                                 <p className="font-bold text-sm">{isWateredToday ? "Arrosé aujourd'hui" : "Arroser l'arbre"}</p>
                                 {!isWateredToday && <p className="text-[10px] opacity-80">Validez vos actions du jour</p>}
                             </div>
                         </button>
                         <button onClick={handleExport} disabled={isExporting} className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[rgb(var(--color-bg-muted))] rounded-lg hover:bg-[rgb(var(--color-border))] transition disabled:opacity-50">
                            {isExporting ? (
                                <i className="fa-solid fa-spinner fa-spin text-lg"></i>
                            ) : (
                                <i className="fa-solid fa-camera-retro text-lg"></i>
                            )}
                            <span className="font-semibold text-sm">Souvenir (Photo)</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Customization */}
                <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
                     <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-4">Personnalisation</h3>
                     <div className="space-y-6">
                         <div>
                            <label className="font-semibold text-sm mb-2 block text-[rgb(var(--color-text-muted))]">Espèce d'arbre</label>
                            <div className="grid grid-cols-3 gap-3">
                                <button onClick={() => setTreeType('palm')} className={`${buttonBaseClass} ${treeType === 'palm' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-tree text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Palmier</span>
                                </button>
                                <button onClick={() => setTreeType('olive')} className={`${buttonBaseClass} ${treeType === 'olive' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-leaf text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Olivier</span>
                                </button>
                                <button onClick={() => setTreeType('cedar')} className={`${buttonBaseClass} ${treeType === 'cedar' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-tree text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Cèdre</span>
                                </button>
                            </div>
                         </div>
                         <div>
                            <label className="font-semibold text-sm mb-2 block text-[rgb(var(--color-text-muted))]">Arrière-plan</label>
                            <div className="grid grid-cols-3 gap-3">
                                <button onClick={() => setBackground('oasis')} className={`${buttonBaseClass} ${background === 'oasis' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-water text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Oasis</span>
                                </button>
                                <button onClick={() => setBackground('mountain')} className={`${buttonBaseClass} ${background === 'mountain' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-mountain text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Montagne</span>
                                </button>
                                <button onClick={() => setBackground('mosque')} className={`${buttonBaseClass} ${background === 'mosque' ? selectedClass : unselectedClass}`}>
                                    <i className="fa-solid fa-mosque text-2xl mb-1"></i>
                                    <span className="text-xs font-semibold">Mosquée</span>
                                </button>
                            </div>
                         </div>
                     </div>
                </div>

                {/* Community Forest */}
                <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
                     <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-4">La Forêt Communautaire</h3>
                     <p className="text-sm text-[rgb(var(--color-text-muted))] mb-4">Voyez comment grandissent les arbres de votre groupe.</p>
                     
                     <div className="h-40 bg-gradient-to-b from-sky-100 to-emerald-100 dark:from-slate-800 dark:to-slate-900 rounded-xl p-4 flex justify-around items-end gap-2 relative overflow-hidden">
                        {allGroupMembers.slice(0, 5).map((member, idx) => {
                            const memberStreak = getStreak(member.id).currentDays;
                            const height = 30 + Math.min(memberStreak * 2, 60); // Max 90%
                            return (
                                <div key={member.id} className="text-center group relative flex flex-col items-center justify-end h-full">
                                    <div className="relative transition-all duration-500 hover:scale-110 cursor-pointer" style={{ height: `${height}%` }}>
                                        <i className={`fa-solid fa-tree text-${idx % 2 === 0 ? 'emerald' : 'green'}-600 h-full w-auto block text-4xl md:text-6xl drop-shadow-md`}></i>
                                    </div>
                                    <div className="bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-md mt-1 shadow-sm">
                                        <span className="text-[10px] font-bold text-slate-700 block">{member.displayName}</span>
                                    </div>
                                </div>
                            );
                        })}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default SpiritualAvatar;
