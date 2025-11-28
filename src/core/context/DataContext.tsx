
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, PrayerLog, Streak, SurahProgress, GamificationData } from '../types/index.ts';

// Mock Data & Logic simplifiée pour la structure
interface DataContextType {
    currentUser: User;
    gamification: GamificationData;
    streak: Streak;
    updateXP: (amount: number) => void;
    getStreak: (userId: string) => Streak;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser] = useState<User>({ 
        id: '1', 
        displayName: 'Serviteur', 
        email: 'user@nour.app',
        bio: 'En quête de lumière.'
    });

    const [gamification, setGamification] = useState<GamificationData>({
        level: 7,
        xp: 850,
        xpToNextLevel: 1000,
        totalDeeds: 142
    });

    const [streak] = useState<Streak>({
        currentDays: 12,
        bestDays: 20,
        lastUpdate: new Date().toISOString()
    });

    const updateXP = (amount: number) => {
        setGamification(prev => {
            const newXP = prev.xp + amount;
            if (newXP >= prev.xpToNextLevel) {
                return {
                    ...prev,
                    level: prev.level + 1,
                    xp: newXP - prev.xpToNextLevel,
                    xpToNextLevel: Math.floor(prev.xpToNextLevel * 1.2)
                };
            }
            return { ...prev, xp: newXP };
        });
    };

    const getStreak = () => streak;

    return (
        <DataContext.Provider value={{ currentUser, gamification, streak, updateXP, getStreak }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error('useData must be used within DataProvider');
    return context;
};
