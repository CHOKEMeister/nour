
export interface JourneyStep {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    isUnlocked: boolean;
    isCompleted: boolean;
    challenges: {
        id: string;
        text: string;
        target: number;
        current: number;
        unit: string;
    }[];
}

export const JOURNEY_STEPS: JourneyStep[] = [
    {
        id: 'station-1',
        title: "La Vallée de l'Intention",
        description: "Tout commence par la Niyyah. Purifiez votre cœur avant d'entreprendre le voyage.",
        icon: "fa-heart",
        color: "rose",
        isUnlocked: true,
        isCompleted: false,
        challenges: [
            { id: 'c1-1', text: "Faire 3 prières à l'heure", target: 3, current: 2, unit: "prières" },
            { id: 'c1-2', text: "Écouter le Hadith 'Les actes ne valent que...'", target: 1, current: 0, unit: "écoute" }
        ]
    },
    {
        id: 'station-2',
        title: "Le Sentier de la Constance",
        description: "La goutte d'eau perce la pierre non par la force, mais par la constance.",
        icon: "fa-shoe-prints",
        color: "amber",
        isUnlocked: false,
        isCompleted: false,
        challenges: [
            { id: 'c2-1', text: "Maintenir une série de 3 jours", target: 3, current: 0, unit: "jours" },
            { id: 'c2-2', text: "Lire Sourate Al-Mulk 3 soirs de suite", target: 3, current: 0, unit: "soirs" }
        ]
    },
    {
        id: 'station-3',
        title: "La Montagne de la Gratitude",
        description: "Reconnaître les bienfaits d'Allah pour en recevoir davantage.",
        icon: "fa-hands-praying",
        color: "emerald",
        isUnlocked: false,
        isCompleted: false,
        challenges: [
            { id: 'c3-1', text: "Dire Alhamdulillah 100 fois", target: 100, current: 0, unit: "fois" },
            { id: 'c3-2', text: "Noter 5 bienfaits dans le journal", target: 5, current: 0, unit: "bienfaits" }
        ]
    },
    {
        id: 'station-4',
        title: "L'Océan du Savoir",
        description: "Cherchez la science du berceau à la tombe.",
        icon: "fa-book-open",
        color: "blue",
        isUnlocked: false,
        isCompleted: false,
        challenges: [
            { id: 'c4-1', text: "Terminer le Niveau 1 d'Arabe", target: 1, current: 0, unit: "niveau" },
            { id: 'c4-2', text: "Écouter 2 podcasts", target: 2, current: 0, unit: "podcasts" }
        ]
    },
    {
        id: 'station-5',
        title: "Le Sommet de l'Ihsan",
        description: "Adorer Allah comme si tu Le voyais.",
        icon: "fa-star",
        color: "violet",
        isUnlocked: false,
        isCompleted: false,
        challenges: [
            { id: 'c5-1', text: "Prier Qiyam al-Layl", target: 1, current: 0, unit: "nuit" },
            { id: 'c5-2', text: "Faire une Sadaqah anonyme", target: 1, current: 0, unit: "don" }
        ]
    }
];
