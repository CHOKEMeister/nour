
// data/nouraniyah-data.ts
import { NouraniyahLevel } from '../types.ts';
import { ARABIC_LETTER_AUDIO } from './audio-sources.ts';

export const NOURANIYAH_LEVELS: NouraniyahLevel[] = [
    {
        id: 1,
        title: "Les Lettres Isolées",
        description: "Reconnaître et prononcer les 28 lettres arabes et leurs points d'articulation.",
        icon: "fa-font",
        color: "indigo",
        lessons: [
            {
                id: 'l1-1',
                title: "Introduction à l'alphabet",
                subtitle: "Comprendre le système d'écriture arabe",
                duration: "10 min",
                sections: [
                    {
                        type: "text",
                        title: "Bienvenue !",
                        content: "L'alphabet arabe contient 28 lettres. Contrairement au français, on écrit de droite à gauche. Dans ce niveau, nous allons apprendre le nom de chaque lettre et son son."
                    },
                    {
                        type: "info_box",
                        content: "Astuce : Ne cherchez pas à tout mémoriser d'un coup. La répétition est la clé."
                    }
                ],
                quiz: [
                    {
                        id: "q1-1-1",
                        type: "true_false",
                        question: "L'arabe s'écrit de la gauche vers la droite.",
                        options: ["Vrai", "Faux"],
                        correctAnswerIndex: 1,
                        explanation: "L'arabe s'écrit toujours de la droite vers la gauche."
                    }
                ]
            },
            {
                id: 'l1-2',
                title: "Groupe 1 : Alif, Ba, Ta, Tha",
                subtitle: "Les premières lettres de base",
                duration: "15 min",
                sections: [
                    {
                        type: "text",
                        content: "Voici les 4 premières lettres. Écoutez bien la différence entre Ta (ت) et Tha (ث)."
                    },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "ا", transliteration: "Alif", audioSrc: ARABIC_LETTER_AUDIO['ا'] },
                            { arabic: "ب", transliteration: "Ba", audioSrc: ARABIC_LETTER_AUDIO['ب'] },
                            { arabic: "ت", transliteration: "Ta", audioSrc: ARABIC_LETTER_AUDIO['ت'] },
                            { arabic: "ث", transliteration: "Tha", audioSrc: ARABIC_LETTER_AUDIO['ث'] }
                        ]
                    },
                    {
                        type: "text",
                        title: "Atelier d'écriture",
                        content: "Entraînez-vous à écrire la lettre 'Ba' (ب). Elle ressemble à un bateau avec un point en dessous."
                    },
                    {
                        type: "writing_practice",
                        letterToTrace: "ب"
                    }
                ],
                quiz: [
                    {
                        id: "q1-2-1",
                        type: "multiple_choice",
                        question: "Quelle lettre correspond au son 'Ba' ?",
                        options: ["ت", "ب", "ا", "ث"],
                        correctAnswerIndex: 1
                    },
                    {
                        id: "q1-2-2",
                        type: "audio_recognition",
                        question: "Quelle lettre entendez-vous ?",
                        audioSrc: ARABIC_LETTER_AUDIO['ث'], // Tha
                        options: ["Ta (ت)", "Tha (ث)", "Ba (ب)"],
                        correctAnswerIndex: 1,
                        explanation: "C'est le 'Tha' (ث), prononcé avec le bout de la langue entre les dents (comme 'think' en anglais)."
                    }
                ]
            },
            { 
                id: 'l1-3', 
                title: 'Groupe 2 : Jim, Ha, Kha', 
                duration: '15 min', 
                sections: [
                    { type: "text", content: "Ces trois lettres ont la même forme de base, mais les points changent tout." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "ج", transliteration: "Jim", audioSrc: ARABIC_LETTER_AUDIO['ج'] },
                            { arabic: "ح", transliteration: "Ha", audioSrc: ARABIC_LETTER_AUDIO['ح'] },
                            { arabic: "خ", transliteration: "Kha", audioSrc: ARABIC_LETTER_AUDIO['خ'] }
                        ]
                    },
                    { type: "writing_practice", letterToTrace: "ج" }
                ], 
                quiz: [] 
            },
            { 
                id: 'l1-4', 
                title: 'Groupe 3 : Dal, Dhal, Ra, Zay', 
                duration: '15 min', 
                sections: [
                    { type: "text", content: "Dal et Dhal s'écrivent sur la ligne. Ra et Zay descendent sous la ligne." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "د", transliteration: "Dal", audioSrc: ARABIC_LETTER_AUDIO['د'] },
                            { arabic: "ذ", transliteration: "Dhal", audioSrc: ARABIC_LETTER_AUDIO['ذ'] },
                            { arabic: "ر", transliteration: "Ra", audioSrc: ARABIC_LETTER_AUDIO['ر'] },
                            { arabic: "ز", transliteration: "Zay", audioSrc: ARABIC_LETTER_AUDIO['ز'] }
                        ]
                    }
                ], 
                quiz: [] 
            },
            { 
                id: 'l1-5', 
                title: 'Groupe 4 : Sin, Shin, Sad, Dad', 
                duration: '20 min', 
                sections: [
                    { type: "text", content: "Attention aux lettres emphatiques (graves) : Sad et Dad." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "س", transliteration: "Sin", audioSrc: ARABIC_LETTER_AUDIO['س'] },
                            { arabic: "ش", transliteration: "Shin", audioSrc: ARABIC_LETTER_AUDIO['ش'] },
                            { arabic: "ص", transliteration: "Sad", audioSrc: ARABIC_LETTER_AUDIO['ص'] },
                            { arabic: "ض", transliteration: "Dad", audioSrc: ARABIC_LETTER_AUDIO['ض'] }
                        ]
                    }
                ], 
                quiz: [] 
            },
            { 
                id: 'l1-6', 
                title: 'Groupe 5 : Ta, Dha, Ayn, Ghayn', 
                duration: '20 min', 
                sections: [
                    { type: "text", content: "Ta et Dha sont emphatiques. Ayn et Ghayn sont gutturales." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "ط", transliteration: "Ta", audioSrc: ARABIC_LETTER_AUDIO['ط'] },
                            { arabic: "ظ", transliteration: "Dha", audioSrc: ARABIC_LETTER_AUDIO['ظ'] },
                            { arabic: "ع", transliteration: "Ayn", audioSrc: ARABIC_LETTER_AUDIO['ع'] },
                            { arabic: "غ", transliteration: "Ghayn", audioSrc: ARABIC_LETTER_AUDIO['غ'] }
                        ]
                    }
                ], 
                quiz: [] 
            },
            { 
                id: 'l1-7', 
                title: 'Groupe 6 : Fa, Qaf, Kaf, Lam', 
                duration: '15 min', 
                sections: [
                    { type: "text", content: "Qaf est emphatique et sort du fond de la gorge. Kaf est plus léger." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "ف", transliteration: "Fa", audioSrc: ARABIC_LETTER_AUDIO['ف'] },
                            { arabic: "ق", transliteration: "Qaf", audioSrc: ARABIC_LETTER_AUDIO['ق'] },
                            { arabic: "ك", transliteration: "Kaf", audioSrc: ARABIC_LETTER_AUDIO['ك'] },
                            { arabic: "ل", transliteration: "Lam", audioSrc: ARABIC_LETTER_AUDIO['ل'] }
                        ]
                    }
                ], 
                quiz: [] 
            },
            { 
                id: 'l1-8', 
                title: 'Groupe 7 : Mim, Nun, Ha, Waw, Ya', 
                duration: '15 min', 
                sections: [
                    { type: "text", content: "Les dernières lettres de l'alphabet." },
                    {
                        type: "audio_grid",
                        items: [
                            { arabic: "م", transliteration: "Mim", audioSrc: ARABIC_LETTER_AUDIO['م'] },
                            { arabic: "ن", transliteration: "Nun", audioSrc: ARABIC_LETTER_AUDIO['ن'] },
                            { arabic: "ه", transliteration: "Ha", audioSrc: ARABIC_LETTER_AUDIO['ه'] },
                            { arabic: "و", transliteration: "Waw", audioSrc: ARABIC_LETTER_AUDIO['و'] },
                            { arabic: "ي", transliteration: "Ya", audioSrc: ARABIC_LETTER_AUDIO['ي'] }
                        ]
                    }
                ], 
                quiz: [] 
            },
            { id: 'l1-9', title: 'Révision alphabet complet', duration: '25 min', sections: [], quiz: [] },
            { 
                id: 'l1-10', 
                title: 'Quiz final Niveau 1', 
                subtitle: 'Validation des acquis',
                duration: '30 min', 
                sections: [{ type: 'text', content: "C'est l'heure du test final pour débloquer le niveau 2 ! Bonne chance." }],
                quiz: [
                    { id: 'q1-f-1', type: 'multiple_choice', question: 'Quelle est la lettre "Jim" ?', options: ['ح', 'خ', 'ج'], correctAnswerIndex: 2 },
                    { id: 'q1-f-2', type: 'multiple_choice', question: 'Quelle est la lettre "Qaf" ?', options: ['ك', 'ف', 'ق'], correctAnswerIndex: 2 },
                    { id: 'q1-f-3', type: 'true_false', question: 'Le "Ra" (ر) se prononce toujours finement.', options: ['Vrai', 'Faux'], correctAnswerIndex: 1, explanation: 'Le Ra peut être emphatique (gras) ou fin selon le contexte.' }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Les Voyelles Courtes",
        description: "Apprendre à lire des syllabes ouvertes avec Fatha, Kasra, et Damma.",
        icon: "fa-language",
        color: "teal",
        lessons: [
            {
                id: 'l2-1',
                title: "Introduction aux Harakat",
                subtitle: "Les mouvements qui donnent vie aux lettres",
                duration: "10 min",
                sections: [
                    { type: 'text', content: "En arabe, les voyelles courtes sont des signes ajoutés sur ou sous les lettres." },
                    { type: 'example', content: "Fatha ( َ ) = A | Kasra ( ِ ) = I | Damma ( ُ ) = OU" }
                ],
                quiz: []
            },
            { id: 'l2-2', title: "La Fatha (Son 'A')", duration: "15 min", sections: [], quiz: [] },
            { id: 'l2-3', title: "La Kasra (Son 'I')", duration: "15 min", sections: [], quiz: [] },
            { id: 'l2-4', title: "La Damma (Son 'OU')", duration: "15 min", sections: [], quiz: [] },
            { id: 'l2-5', title: "Le Sukun (Absence de voyelle)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l2-6', title: "Combinaisons de voyelles", duration: "25 min", sections: [], quiz: [] },
            { id: 'l2-7', title: "Lecture de mots simples", duration: "30 min", sections: [], quiz: [] },
            { id: 'l2-8', title: "Quiz Niveau 2", duration: "30 min", sections: [], quiz: [] }
        ]
    },
    {
        id: 3,
        title: "Règles Avancées",
        description: "Maîtriser la Shadda, le Tanwin et les prolongations (Madd).",
        icon: "fa-book-open",
        color: "amber",
        isPremium: true,
        lessons: [
            { id: 'l3-1', title: "La Shadda (Doublement)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l3-2', title: "Le Tanwin (Nunation)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l3-3', title: "Madd Naturel (2 temps)", duration: "15 min", sections: [], quiz: [] },
            { id: 'l3-4', title: "Madd Obligatoire (4-6 temps)", duration: "25 min", sections: [], quiz: [] },
            { id: 'l3-5', title: "Lettres Solaires et Lunaires", duration: "20 min", sections: [], quiz: [] },
            { id: 'l3-6', title: "Ta Marbouta", duration: "15 min", sections: [], quiz: [] },
            { id: 'l3-7', title: "Hamzat al-Wasl", duration: "20 min", sections: [], quiz: [] },
            { id: 'l3-8', title: "Alif Khanjariyah", duration: "15 min", sections: [], quiz: [] },
            { id: 'l3-9', title: "Lecture versets complexes", duration: "30 min", sections: [], quiz: [] },
            { id: 'l3-10', title: "Vocabulaire coranique", duration: "20 min", sections: [], quiz: [] },
            { id: 'l3-11', title: "Révision Niveau 3", duration: "30 min", sections: [], quiz: [] },
            { id: 'l3-12', title: "Quiz final Niveau 3", duration: "30 min", sections: [], quiz: [] }
        ]
    },
    {
        id: 4,
        title: "Tajwid de Base",
        description: "Appliquer les règles essentielles pour embellir la récitation.",
        icon: "fa-star",
        color: "rose",
        isPremium: true,
        lessons: [
            { id: 'l4-1', title: "Introduction au Tajwid", duration: "15 min", sections: [], quiz: [] },
            { id: 'l4-2', title: "Qalqalah (Écho)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-3', title: "Ghunnah (Nasalisation)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-4', title: "Idgham (Assimilation)", duration: "25 min", sections: [], quiz: [] },
            { id: 'l4-5', title: "Iqlab (Conversion)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-6', title: "Ikhfa (Dissimulation)", duration: "30 min", sections: [], quiz: [] },
            { id: 'l4-7', title: "Izhar (Clarté)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-8', title: "Règles du Ra", duration: "25 min", sections: [], quiz: [] },
            { id: 'l4-9', title: "Règles du Lam", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-10', title: "Waqf (Arrêts)", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-11', title: "Mim Sakinah", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-12', title: "Lecture Sourate Al-Baqarah (v.1-5)", duration: "30 min", sections: [], quiz: [] },
            { id: 'l4-13', title: "Erreurs fréquentes", duration: "20 min", sections: [], quiz: [] },
            { id: 'l4-14', title: "Entraînement intensif", duration: "40 min", sections: [], quiz: [] },
            { id: 'l4-15', title: "Examen Tajwid Niveau 4", duration: "40 min", sections: [], quiz: [] }
        ]
    },
    {
        id: 5,
        title: "Lecture Fluide",
        description: "Lire le Coran à vitesse normale en appliquant les règles.",
        icon: "fa-book-quran",
        color: "violet",
        isPremium: true,
        lessons: [
            { id: 'l5-1', title: "Techniques de vitesse", duration: "20 min", sections: [], quiz: [] },
            { id: 'l5-2', title: "Sourates courtes (Juz Amma)", duration: "30 min", sections: [], quiz: [] },
            { id: 'l5-3', title: "Sourate Al-Mulk", duration: "30 min", sections: [], quiz: [] },
            { id: 'l5-4', title: "Sourate Yasin (Extraits)", duration: "40 min", sections: [], quiz: [] },
            { id: 'l5-5', title: "Marathon de lecture", duration: "60 min", sections: [], quiz: [] },
            { id: 'l5-6', title: "Examen Lecture Fluide", duration: "45 min", sections: [], quiz: [] }
        ]
    },
    {
        id: 6,
        title: "Maîtrise & Spécialisation",
        description: "Perfectionnement, mémorisation et enseignement.",
        icon: "fa-crown",
        color: "sky",
        isPremium: true,
        lessons: [
            { id: 'l6-1', title: "Tajwid Avancé", duration: "30 min", sections: [], quiz: [] },
            { id: 'l6-2', title: "Maqamat (Modes)", duration: "40 min", sections: [], quiz: [] },
            { id: 'l6-3', title: "Techniques de Mémorisation (Hifz)", duration: "30 min", sections: [], quiz: [] },
            { id: 'l6-4', title: "Analyse Linguistique", duration: "40 min", sections: [], quiz: [] },
            { id: 'l6-5', title: "Les Lectures (Qira'at)", duration: "30 min", sections: [], quiz: [] },
            { id: 'l6-6', title: "Enseigner aux autres", duration: "30 min", sections: [], quiz: [] },
            { id: 'l6-7', title: "Projet Final", duration: "60 min", sections: [], quiz: [] },
            { id: 'l6-8', title: "Certification Maître Lecteur", duration: "60 min", sections: [], quiz: [] }
        ]
    }
];
