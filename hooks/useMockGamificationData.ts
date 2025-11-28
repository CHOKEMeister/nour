
import { useState } from 'react';
import type { GamificationData, Quest, Skill, Badge } from '../types.ts';

export const useMockGamificationData = () => {
    const [gamificationData, setGamificationData] = useState<GamificationData>({
        level: 5,
        xp: 150,
        xpToNextLevel: 500,
        skillPoints: 3,
        totalDeeds: 42,
    });
    const [quests, setQuests] = useState<Quest[]>([
        { id: 'd1', type: 'daily', title: 'Compléter les 5 prières', description: 'Accomplir toutes les prières obligatoires de la journée.', xpReward: 50, status: 'complete', progress: 5, goal: 5 },
        { id: 'd2', type: 'daily', title: 'Lire 10 versets du Coran', description: 'Lire et méditer sur 10 versets de votre choix.', xpReward: 20, status: 'incomplete', progress: 3, goal: 10 },
        { id: 'w1', type: 'weekly', title: 'Lire la sourate Al-Kahf', description: 'Lire la sourate Al-Kahf le vendredi.', xpReward: 100, status: 'incomplete', progress: 0, goal: 1 },
        { id: 'm1', type: 'monthly', title: 'Faire un don', description: 'Donner une sadaqa, peu importe le montant.', xpReward: 250, status: 'claimed', progress: 1, goal: 1 },
    ]);
    const [skills, setSkills] = useState<Skill[]>([
        { id: 's1', name: 'Fondations de la Foi', description: 'Point de départ de votre voyage.', icon: 'fa-solid fa-mosque', cost: 0, isUnlocked: true, dependencies: [], position: { x: 50, y: 5 } },
        { id: 's2', name: 'Concentration (Niv. 1)', description: 'Améliore la concentration pendant la prière.', icon: 'fa-solid fa-person-praying', cost: 1, isUnlocked: true, dependencies: ['s1'], position: { x: 20, y: 25 } },
        { id: 's3', name: 'Sagesse Coranique (Niv. 1)', description: 'Débloque des rappels quotidiens sur le Coran.', icon: 'fa-solid fa-book-quran', cost: 1, isUnlocked: true, dependencies: ['s1'], position: { x: 80, y: 25 } },
        { id: 's4', name: 'Discipline de Fajr', description: 'Aide à se réveiller pour la prière de Fajr.', icon: 'fa-solid fa-cloud-moon', cost: 2, isUnlocked: false, dependencies: ['s2'], position: { x: 5, y: 50 } },
        { id: 's5', name: 'Maîtrise du Tajwid', description: 'Améliore la récitation du Coran.', icon: 'fa-solid fa-gem', cost: 2, isUnlocked: true, dependencies: ['s3'], position: { x: 95, y: 50 } },
        { id: 's6', name: 'Générosité', description: 'Augmente les récompenses symboliques de la sadaqa.', icon: 'fa-solid fa-hand-holding-heart', cost: 1, isUnlocked: false, dependencies: ['s1'], position: { x: 50, y: 50 } },
        { id: 's7', name: 'Qiyam al-Layl', description: 'Motivation pour la prière nocturne.', icon: 'fa-solid fa-star-and-crescent', cost: 3, isUnlocked: false, dependencies: ['s4', 's6'], position: { x: 25, y: 75 } },
    ]);
    const [badges, setBadges] = useState<Badge[]>([
        { id: 'b1', name: 'Premier Pas', description: 'Vous avez complété votre première prière !', icon: 'fa-solid fa-shoe-prints', isEarned: true },
        { id: 'b2', name: 'Série de 7 Jours', description: '7 jours consécutifs de prières complétées.', icon: 'fa-solid fa-fire', isEarned: true },
        { id: 'b3', name: 'Lecteur Novice', description: 'Vous avez commencé à suivre votre lecture du Coran.', icon: 'fa-solid fa-book-open-reader', isEarned: true },
        { id: 'b4', name: 'Bienfaiteur', description: 'Vous avez enregistré votre première sadaqa.', icon: 'fa-solid fa-leaf', isEarned: false },
        { id: 'b5', name: 'Nuit d\'Adoration', description: 'Vous avez prié Qiyam al-Layl.', icon: 'fa-solid fa-moon', isEarned: false },
    ]);

    // Exposing setters for interaction within GamificationSystem component
    return { gamificationData, quests, skills, badges, setSkills, setQuests, setGamificationData };
};
