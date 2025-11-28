import React from 'react';
import { useData } from '../context/DataContext.tsx';

const StreakCard: React.FC = () => {
    const { getStreak, currentUser } = useData();
    const streak = getStreak(currentUser.id);

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg flex items-center gap-4">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-fire text-4xl text-orange-500"></i>
            </div>
            <div>
                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">{streak.currentDays} Jours</h3>
                <p className="text-[rgb(var(--color-text-muted))]">Série de prières</p>
                <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">Meilleure série : {streak.bestDays} jours</p>
            </div>
        </div>
    );
};

export default StreakCard;
