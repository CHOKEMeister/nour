// ─── MEMORIZATION PLANNER (HIFZ) ──────────────────────────────
// Leitner-based spaced repetition for Quran memorization

export interface MemorizationGoal {
    id: string;
    label: string;
    emoji: string;
    description: string;
    totalPages: number;
    surahs?: number[];  // Surah IDs if specific
}

export interface DailyPlan {
    date: string;
    newVerses: { surahId: number; startVerse: number; endVerse: number }[];
    reviewVerses: { surahId: number; startVerse: number; endVerse: number; box: number }[];
}

export interface MemorizationProgress {
    goalId: string;
    startDate: string;
    currentPage: number;
    versesMemorized: number;
    totalVerses: number;
    streakDays: number;
    boxes: Record<string, number>; // verseKey → box level (1-5)
}

// ─── GOALS ────────────────────────────────────────────────────

export const MEMORIZATION_GOALS: MemorizationGoal[] = [
    {
        id: 'juz-amma',
        label: 'Juz Amma (30ème partie)',
        emoji: '📖',
        description: '37 sourates courtes, du chapitre 78 (An-Naba) au 114 (An-Nas). Idéal pour débuter.',
        totalPages: 20,
        surahs: Array.from({ length: 37 }, (_, i) => 78 + i),
    },
    {
        id: '10-surahs',
        label: '10 sourates essentielles',
        emoji: '🌟',
        description: 'Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas, Al-Kawthar, Al-Asr, Al-Fil, Quraish, Al-Masad, An-Nasr',
        totalPages: 4,
        surahs: [1, 112, 113, 114, 108, 103, 105, 106, 111, 110],
    },
    {
        id: '5-long',
        label: '5 sourates importantes',
        emoji: '📚',
        description: 'Ya-Sin, Al-Mulk, Al-Kahf, Ar-Rahman, Al-Waqi\'a — sourates majeures du Coran.',
        totalPages: 25,
        surahs: [36, 67, 18, 55, 56],
    },
    {
        id: 'full-quran',
        label: 'Le Coran entier',
        emoji: '🏆',
        description: 'Le parcours complet du Hafidh. 604 pages, 6236 versets. Un objectif sur 2-3 ans.',
        totalPages: 604,
    },
];

// ─── LEITNER SPACED REPETITION ────────────────────────────────
// Box 1: Review every day
// Box 2: Review every 2 days
// Box 3: Review every 4 days
// Box 4: Review every 8 days
// Box 5: Review every 16 days

const REVIEW_INTERVALS = [1, 2, 4, 8, 16];

export function getReviewInterval(box: number): number {
    return REVIEW_INTERVALS[Math.min(box - 1, REVIEW_INTERVALS.length - 1)];
}

export function shouldReviewToday(box: number, lastReviewDate: string): boolean {
    const interval = getReviewInterval(box);
    const last = new Date(lastReviewDate);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= interval;
}

// ─── DAILY PLAN GENERATOR ─────────────────────────────────────

export function generateDailyNewVerses(
    goalId: string,
    versesPerDay: number = 5
): { surahId: number; startVerse: number; endVerse: number } | null {
    // Simplified: in production, this would track actual progress
    const goal = MEMORIZATION_GOALS.find(g => g.id === goalId);
    if (!goal) return null;

    // Default first surah
    const firstSurah = goal.surahs?.[0] || 1;
    return { surahId: firstSurah, startVerse: 1, endVerse: Math.min(versesPerDay, 7) };
}

// ─── TIPS ─────────────────────────────────────────────────────

export const MEMORIZATION_TIPS = [
    {
        id: 'consistency',
        emoji: '📅',
        title: 'Régularité > Quantité',
        tip: 'Mémorisez un peu chaque jour plutôt que beaucoup d\'un coup. 5 versets/jour = 1825 versets/an.',
    },
    {
        id: 'fajr',
        emoji: '🌅',
        title: 'Après Fajr',
        tip: 'Le meilleur moment pour mémoriser est après la prière du Fajr, quand l\'esprit est frais.',
    },
    {
        id: 'repetition',
        emoji: '🔄',
        title: 'Répétition 20x',
        tip: 'Lisez chaque verset 20 fois avant de passer au suivant. 10x en regardant, 10x de mémoire.',
    },
    {
        id: 'recite-prayer',
        emoji: '🕌',
        title: 'Récitez en prière',
        tip: 'Le meilleur moyen de consolider : récitez vos nouveaux versets dans vos prières sunna.',
    },
    {
        id: 'teacher',
        emoji: '👨‍🏫',
        title: 'Un professeur',
        tip: 'Trouvez un sheikh ou un hafidh qui corrige votre récitation et vous motive.',
    },
    {
        id: 'listen',
        emoji: '🎧',
        title: 'Écoute active',
        tip: 'Écoutez le passage que vous mémorisez en boucle (en voiture, en marchant, avant de dormir).',
    },
];
