export interface Slide {
    id: number;
    type: 'intro' | 'letter' | 'practice' | 'quiz';
    title: string;
    content: string;
    letter?: string;
    audioUrl?: string; // Placeholder for future audio
    question?: string;
    options?: string[];
    correctAnswer?: number;
}

export interface Lesson {
    id: number;
    title: string;
    description: string;
    slides: Slide[];
}

export const LESSONS: Record<number, Lesson> = {
    1: {
        id: 1,
        title: "Niveau 1: Les Bases (Alif - Tha)",
        description: "Découvrez les 4 premières lettres de l'alphabet arabe.",
        slides: [
            {
                id: 1,
                type: 'intro',
                title: 'Bienvenue !',
                content: "Dans cette première leçon, nous allons apprendre les 4 premières lettres de l'alphabet arabe. L'arabe s'écrit de droite à gauche."
            },
            {
                id: 2,
                type: 'letter',
                title: 'Alif (ا)',
                letter: 'ا',
                content: "C'est la première lettre. Elle ressemble à un bâton vertical. Elle se prononce comme un 'A' long ou sert de support."
            },
            {
                id: 3,
                type: 'letter',
                title: 'Ba (ب)',
                letter: 'ب',
                content: "La lettre Ba ressemble à un bateau avec un point en bas. Elle se prononce comme le 'B' en français."
            },
            {
                id: 4,
                type: 'letter',
                title: 'Ta (ت)',
                letter: 'ت',
                content: "La lettre Ta ressemble aussi à un bateau, mais avec deux points au-dessus. Elle se prononce comme le 'T' en français."
            },
            {
                id: 5,
                type: 'letter',
                title: 'Tha (ث)',
                letter: 'ث',
                content: "La lettre Tha a trois points au-dessus. C'est un son interdental, comme le 'th' dans 'think' en anglais."
            },
            {
                id: 6,
                type: 'quiz',
                title: 'Quiz Rapide',
                question: "Quelle lettre a un point en bas ?",
                options: ['Alif (ا)', 'Ba (ب)', 'Ta (ت)', 'Tha (ث)'],
                correctAnswer: 1
            },
            {
                id: 7,
                type: 'quiz',
                title: 'Quiz Rapide',
                question: "Combien de points a la lettre Tha (ث) ?",
                options: ['1 point', '2 points', '3 points', 'Aucun point'],
                correctAnswer: 2
            }
        ]
    },
    2: {
        id: 2,
        title: "Niveau 2: Lettres Solaires (Jim - Kha)",
        description: "Apprenez les lettres de la gorge.",
        slides: [
            {
                id: 1,
                type: 'intro',
                title: 'La Famille Jim',
                content: "Ces trois lettres ont la même forme de base, mais les points changent tout !"
            },
            {
                id: 2,
                type: 'letter',
                title: 'Jim (ج)',
                letter: 'ج',
                content: "Jim a un point à l'intérieur (ou en bas). Il se prononce comme 'J' dans 'Jamais' ou 'Dj'."
            },
            {
                id: 3,
                type: 'letter',
                title: 'Ha (ح)',
                letter: 'ح',
                content: "Ha n'a aucun point. C'est un 'H' soufflé, qui vient du milieu de la gorge. Comme quand on souffle de l'air chaud."
            },
            {
                id: 4,
                type: 'letter',
                title: 'Kha (خ)',
                letter: 'خ',
                content: "Kha a un point au-dessus. C'est un son raclé, comme la 'Jota' espagnole ou le 'R' allemand."
            },
            {
                id: 5,
                type: 'quiz',
                title: 'Quiz',
                question: "Quelle lettre n'a aucun point ?",
                options: ['Jim (ج)', 'Ha (ح)', 'Kha (خ)'],
                correctAnswer: 1
            }
        ]
    }
};
