import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext.tsx';
import { PRAYER_NAMES, PrayerName } from '../types.ts';

const StatusIndicator: React.FC<{ name: string, isReady: boolean }> = ({ name, isReady }) => (
    <div className="flex items-center justify-between py-2">
        <span className="font-semibold text-sm">{name}</span>
        <div className={`flex items-center gap-2 text-sm font-bold ${isReady ? 'text-teal-500' : 'text-slate-400'}`}>
            <i className={`fa-solid ${isReady ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
            <span>{isReady ? 'Prêt(e)' : 'Pas prêt(e)'}</span>
        </div>
    </div>
);


const NextPrayerCard: React.FC = () => {
    const { prayerTimes, currentUser, partner, prayerReadyStates } = useData();
    const [nextPrayer, setNextPrayer] = useState<{ name: PrayerName; time: string; diff: number } | null>(null);

    useEffect(() => {
        if (!prayerTimes) return;
        
        const calculateNextPrayer = () => {
            const now = new Date();
            let next: { name: PrayerName, time: string, diff: number } | null = null;
            
            for (const name of PRAYER_NAMES) {
                const prayerTime = new Date();
                const [h, m] = prayerTimes[name].split(':').map(Number);
                prayerTime.setHours(h, m, 0, 0);

                if (prayerTime > now) {
                    const diff = prayerTime.getTime() - now.getTime();
                    if (!next || diff < next.diff) {
                        next = { name, time: prayerTimes[name], diff };
                    }
                }
            }

            if (!next) {
                const tomorrowFajr = new Date();
                tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
                const [h, m] = prayerTimes.Fajr.split(':').map(Number);
                tomorrowFajr.setHours(h, m, 0, 0);
                next = { name: "Fajr", time: prayerTimes.Fajr, diff: tomorrowFajr.getTime() - now.getTime() };
            }
            
            setNextPrayer(next);
        };
        
        calculateNextPrayer();
        const interval = setInterval(calculateNextPrayer, 1000);

        return () => clearInterval(interval);
    }, [prayerTimes]);

    const formatDiff = (ms: number) => {
        if (ms < 0) return '00:00:00';
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    if (!prayerTimes) {
        return <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg text-center"><p className="text-[rgb(var(--color-text-muted))]">Définissez votre localisation...</p></div>;
    }

    if (!nextPrayer) {
        return <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg text-center"><p className="text-[rgb(var(--color-text-muted))]">Calcul...</p></div>;
    }
    
    const myReadyStatus = prayerReadyStates[currentUser.id] === nextPrayer.name;
    const partnerReadyStatus = partner ? prayerReadyStates[partner.id] === nextPrayer.name : false;

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
            <div className="text-center">
                <p className="font-semibold text-sm text-[rgb(var(--color-text-muted))]">Prochaine Prière</p>
                <h3 className="text-2xl font-bold my-1 text-[rgb(var(--color-primary))]">{nextPrayer.name} à {nextPrayer.time}</h3>
                <p className="text-xl font-mono font-bold text-[rgb(var(--color-text-base))]">{formatDiff(nextPrayer.diff)}</p>
            </div>

            {partner && (
                <div className="mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
                     <h4 className="font-bold text-center text-sm text-[rgb(var(--color-text-muted))] mb-2">Statut de Préparation</h4>
                     <div className="divide-y divide-[rgb(var(--color-border))]">
                        <StatusIndicator name="Vous" isReady={myReadyStatus} />
                        <StatusIndicator name={partner.displayName} isReady={partnerReadyStatus} />
                     </div>
                </div>
            )}
        </div>
    );
};

export default NextPrayerCard;