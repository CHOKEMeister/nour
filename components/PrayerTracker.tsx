import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext.tsx';
import { PRAYER_NAMES, PrayerName } from '../types.ts';

const PrayerTracker: React.FC = () => {
    const { getPrayerLogForDate, togglePrayer, currentUser, prayerTimes, prayerReadyStates, togglePrayerReady } = useData();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000 * 60); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const today = new Date().toISOString().split('T')[0];
    const prayerLog = getPrayerLogForDate(currentUser.id, today);
    const userReadyFor = prayerReadyStates[currentUser.id];

    const parseTimeToDate = (timeStr: string) => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        const date = new Date();
        date.setHours(hours, minutes, 0, 0);
        return date;
    };
    
    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-[rgb(var(--color-text-base))]">Suivi des Prières du Jour</h3>
            <div className="space-y-3">
                {PRAYER_NAMES.map(name => {
                    const prayer = prayerLog.prayers.find(p => p.name === name);
                    const isCompleted = prayer?.completed || false;
                    const prayerTimeStr = prayerTimes ? prayerTimes[name] : '--:--';
                    const prayerTime = prayerTimes ? parseTimeToDate(prayerTimeStr) : null;
                    const hasPrayerTimePassed = prayerTime ? currentTime > prayerTime : false;
                    const isReady = userReadyFor === name;

                    return (
                        <div
                            key={name}
                            className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${isCompleted ? 'bg-teal-500/10' : 'bg-[rgb(var(--color-bg-muted))]'}`}
                        >
                            <div>
                                <p className={`font-bold text-lg ${isCompleted ? 'text-teal-600' : 'text-[rgb(var(--color-text-base))]'}`}>{name}</p>
                                <p className="text-sm text-[rgb(var(--color-text-muted))]">{prayerTimeStr}</p>
                            </div>
                            
                            <div className="flex items-center justify-end" style={{ minWidth: '130px', height: '38px' }}>
                                {isCompleted ? (
                                    <i className="fa-solid fa-check-circle text-2xl text-teal-500 animate-check" aria-label="Prière complétée"></i>
                                ) : hasPrayerTimePassed ? (
                                    <button
                                        onClick={() => togglePrayer(name)}
                                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition flex items-center justify-center ${
                                            isReady 
                                                ? 'bg-green-500 text-white hover:bg-green-600'
                                                : 'bg-sky-500 text-white hover:bg-sky-600'
                                        }`}
                                        aria-label={`Valider la prière de ${name}`}
                                    >
                                        {isReady && <i className="fa-solid fa-user-check mr-2" aria-hidden="true"></i>}
                                        Valider
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => togglePrayerReady(name)}
                                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition w-[120px] text-center ${
                                            isReady 
                                                ? 'bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))]' 
                                                : 'bg-white text-slate-700 dark:bg-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-500'
                                        }`}
                                        aria-pressed={isReady}
                                        aria-label={`Marquer comme prêt(e) pour la prière de ${name}`}
                                    >
                                        {isReady ? 'Prêt(e) !' : 'Je suis prêt(e)'}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PrayerTracker;
