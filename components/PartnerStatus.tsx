import React, { useMemo } from 'react';
import { useData } from '../context/DataContext.tsx';
import { PRAYER_NAMES } from '../types.ts';
import type { View } from '../types';

interface PartnerStatusProps {
    onNavigate: (view: View) => void;
}

const PartnerStatus: React.FC<PartnerStatusProps> = ({ onNavigate }) => {
    const { partner, getPrayerLogForDate, prayerReadyStates, prayerTimes } = useData();

    if (!partner) {
        return (
            <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-full flex items-center justify-center">
                        <i className="fa-solid fa-user-group text-2xl text-[rgb(var(--color-primary))]"></i>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">Invitez votre partenaire</h3>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">Partagez vos progrès et motivez-vous mutuellement.</p>
                    </div>
                </div>
                <button
                    onClick={() => onNavigate('profile')}
                    className="w-full text-sm font-semibold bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] py-2.5 rounded-lg hover:bg-[rgb(var(--color-primary-focus))] transition shadow"
                >
                    Inviter et se synchroniser
                </button>
            </div>
        );
    }

    const today = new Date().toISOString().split('T')[0];
    const partnerLog = getPrayerLogForDate(partner.id, today);
    const partnerCompletedCount = partnerLog.prayers.filter(p => p.completed).length;
    const partnerReadyFor = prayerReadyStates[partner.id];

    const lastCompletedPrayerInfo = useMemo(() => {
        if (!prayerTimes) return null;

        const now = new Date();
        const completedPrayers = partnerLog.prayers.filter(p => p.completed).map(p => p.name);

        const pastCompletedPrayers = PRAYER_NAMES
            .map(name => {
                const [h, m] = prayerTimes[name].split(':').map(Number);
                const time = new Date();
                time.setHours(h, m, 0, 0);
                return { name, time };
            })
            .filter(p => completedPrayers.includes(p.name) && p.time <= now)
            .sort((a, b) => b.time.getTime() - a.time.getTime());

        if (pastCompletedPrayers.length === 0) {
            return null;
        }

        const lastPrayer = pastCompletedPrayers[0];
        const diffMs = now.getTime() - lastPrayer.time.getTime();
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

        let timeString = 'il y a ';
        if (diffHours > 0) {
            timeString += `${diffHours}h `;
        }
        timeString += `${diffMinutes}m`;

        return {
            name: lastPrayer.name,
            timeSince: timeString
        };
    }, [partnerLog, prayerTimes]);

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-[rgb(var(--color-text-base))]">Progression de {partner.displayName}</h3>
            <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center font-bold text-xl text-[rgb(var(--color-text-muted))]">
                    {partner.displayName.charAt(0)}
                </div>
                <div className="space-y-1">
                    <p className="font-bold text-[rgb(var(--color-text-base))]">Vous vous motivez mutuellement !</p>
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">{partner.displayName} a complété {partnerCompletedCount} prière(s) aujourd'hui.</p>
                     {lastCompletedPrayerInfo ? (
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">
                            Dernière prière : <strong>{lastCompletedPrayerInfo.name}</strong> ({lastCompletedPrayerInfo.timeSince})
                        </p>
                    ) : (
                        partnerCompletedCount === 0 && <p className="text-sm text-[rgb(var(--color-text-muted))]">Aucune prière complétée pour le moment.</p>
                    )}
                </div>
            </div>
            <div className="flex justify-around bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg">
                {PRAYER_NAMES.map(name => {
                    const isCompleted = partnerLog.prayers.find(p => p.name === name)?.completed || false;
                    const isReady = partnerReadyFor === name;
                    return (
                        <div key={name} className="text-center w-12">
                            <div className="h-10 flex flex-col items-center justify-center">
                                {isReady && !isCompleted && <i className="fa-solid fa-person-walking text-2xl text-sky-500 animate-fade-in" title="Prêt(e)"></i>}
                                {isCompleted && <i className="fa-solid fa-check-circle text-2xl text-teal-500" title="Complétée"></i>}
                                {!isReady && !isCompleted && <i className="fa-solid fa-hourglass-start text-xl text-slate-300"></i>}
                            </div>
                            <p className={`text-xs font-semibold mt-1 truncate ${isCompleted || isReady ? 'text-[rgb(var(--color-text-base))]' : 'text-slate-400'}`}>{name}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PartnerStatus;