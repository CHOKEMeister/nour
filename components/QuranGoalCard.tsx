import React from 'react';
import { useData } from '../context/DataContext.tsx';
import type { View } from '../types';

interface QuranGoalCardProps {
    onNavigate: (view: View) => void;
}

const QuranGoalCard: React.FC<QuranGoalCardProps> = ({ onNavigate }) => {
    const { quranCompletion, currentUser } = useData();
    const completion = quranCompletion(currentUser.id);

    return (
         <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-[rgb(var(--color-text-base))] mb-2">Progression du Coran</h3>
            <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                     <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path
                            className="stroke-current text-[rgb(var(--color-bg-muted))]"
                            d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            strokeWidth="3"
                        />
                        <path
                            className="stroke-current text-[rgb(var(--color-primary))]"
                            strokeDasharray={`${completion}, 100`}
                            d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-bold text-sm">{completion.toFixed(0)}%</span>
                    </div>
                </div>
                 <div className="flex-1">
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">Vous avez complété {completion.toFixed(0)}% de votre quête.</p>
                     <button onClick={() => onNavigate('quran-quest')} className="text-sm font-semibold text-[rgb(var(--color-primary))] hover:underline mt-1">
                        Continuer l'aventure <i className="fa-solid fa-arrow-right fa-xs ml-1"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuranGoalCard;
