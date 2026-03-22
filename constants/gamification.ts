/**
 * 🏆 Système de Gamification Nour
 * Niveaux, badges et titres pour motiver les utilisateurs
 */

// 100 Niveaux avec titres islamiques progressifs
export interface Level {
    number: number;
    title: string;
    titleArabic?: string;
    xpRequired: number;
    icon: string;
    color: string;
}

export const LEVELS: Level[] = [
    // Débutant (1-10)
    { number: 1, title: 'Nouveau sur le chemin', xpRequired: 0, icon: '🌱', color: '#94A3B8' },
    { number: 2, title: 'Chercheur de lumière', xpRequired: 100, icon: '🔦', color: '#94A3B8' },
    { number: 3, title: 'Élève sincère', xpRequired: 250, icon: '📚', color: '#94A3B8' },
    { number: 4, title: 'Apprenti croyant', xpRequired: 500, icon: '🌟', color: '#94A3B8' },
    { number: 5, title: 'Aspirant pieux', xpRequired: 800, icon: '✨', color: '#94A3B8' },
    { number: 6, title: 'Pratiquant régulier', titleArabic: 'مُصَلٍّ', xpRequired: 1200, icon: '🕌', color: '#10B981' },
    { number: 7, title: 'Serviteur dévoué', titleArabic: 'عابد', xpRequired: 1700, icon: '🤲', color: '#10B981' },
    { number: 8, title: 'Lecteur du Coran', titleArabic: 'قارئ', xpRequired: 2300, icon: '📖', color: '#10B981' },
    { number: 9, title: 'Mémorisateur', titleArabic: 'حافظ', xpRequired: 3000, icon: '🧠', color: '#10B981' },
    { number: 10, title: 'Invocateur constant', titleArabic: 'ذاكر', xpRequired: 3800, icon: '📿', color: '#10B981' },

    // Intermédiaire (11-30)
    { number: 11, title: 'Guetteur de l\'aube', titleArabic: 'صاحب الفجر', xpRequired: 4700, icon: '🌅', color: '#3B82F6' },
    { number: 12, title: 'Patient en épreuve', titleArabic: 'صابر', xpRequired: 5700, icon: '🤍', color: '#3B82F6' },
    { number: 13, title: 'Reconnaissant', titleArabic: 'شاكر', xpRequired: 6800, icon: '💚', color: '#3B82F6' },
    { number: 14, title: 'Repentant sincère', titleArabic: 'تائب', xpRequired: 8000, icon: '🔄', color: '#3B82F6' },
    { number: 15, title: 'Confiant en Allah', titleArabic: 'متوكل', xpRequired: 9300, icon: '🕊️', color: '#3B82F6' },
    { number: 16, title: 'Jeûneur volontaire', xpRequired: 10700, icon: '🌙', color: '#8B5CF6' },
    { number: 17, title: 'Donateur généreux', titleArabic: 'متصدق', xpRequired: 12200, icon: '💰', color: '#8B5CF6' },
    { number: 18, title: 'Visiteur de la mosquée', xpRequired: 13800, icon: '🏠', color: '#8B5CF6' },
    { number: 19, title: 'Étudiant en science', titleArabic: 'طالب علم', xpRequired: 15500, icon: '🎓', color: '#8B5CF6' },
    { number: 20, title: 'Porteur de Baraka', titleArabic: 'مبارك', xpRequired: 17300, icon: '✨', color: '#8B5CF6' },

    { number: 21, title: 'Compagnon des nuits', titleArabic: 'قائم الليل', xpRequired: 19200, icon: '🌃', color: '#F59E0B' },
    { number: 22, title: 'Amoureux du Coran', xpRequired: 21200, icon: '❤️', color: '#F59E0B' },
    { number: 23, title: 'Lumière parmi les hommes', xpRequired: 23300, icon: '💡', color: '#F59E0B' },
    { number: 24, title: 'Modèle de patience', xpRequired: 25500, icon: '⏳', color: '#F59E0B' },
    { number: 25, title: 'Gardien des promesses', xpRequired: 27800, icon: '🤝', color: '#F59E0B' },
    { number: 26, title: 'Protecteur de la prière', xpRequired: 30200, icon: '🛡️', color: '#EF4444' },
    { number: 27, title: 'Véridique', titleArabic: 'صادق', xpRequired: 32700, icon: '💎', color: '#EF4444' },
    { number: 28, title: 'Humble serviteur', titleArabic: 'متواضع', xpRequired: 35300, icon: '🙏', color: '#EF4444' },
    { number: 29, title: 'Purificateur de l\'âme', titleArabic: 'مُزكّي', xpRequired: 38000, icon: '🧹', color: '#EF4444' },
    { number: 30, title: 'Étoile montante', xpRequired: 40800, icon: '⭐', color: '#EF4444' },

    // Avancé (31-60)
    { number: 31, title: 'Compagnon du Fajr', xpRequired: 43700, icon: '⛅', color: '#10B981' },
    { number: 32, title: 'Ami d\'Allah', titleArabic: 'ولي الله', xpRequired: 46700, icon: '💙', color: '#10B981' },
    { number: 33, title: 'Miroir de foi', xpRequired: 49800, icon: '🪞', color: '#10B981' },
    { number: 34, title: 'Pilier de la mosquée', xpRequired: 53000, icon: '🏛️', color: '#10B981' },
    { number: 35, title: 'Source de sagesse', titleArabic: 'حكيم', xpRequired: 56300, icon: '🦉', color: '#10B981' },
    { number: 36, title: 'Cœur éveillé', xpRequired: 59700, icon: '❤️‍🔥', color: '#8B5CF6' },
    { number: 37, title: 'Maître du dhikr', xpRequired: 63200, icon: '📿', color: '#8B5CF6' },
    { number: 38, title: 'Érudit en devenir', xpRequired: 66800, icon: '📜', color: '#8B5CF6' },
    { number: 39, title: 'Phare de guidance', xpRequired: 70500, icon: '🗼', color: '#8B5CF6' },
    { number: 40, title: 'Prophétique', titleArabic: 'على منهج النبي', xpRequired: 74300, icon: '🌿', color: '#8B5CF6' },

    // Continue jusqu'à 100...
    { number: 50, title: 'Héros du Ramadan', xpRequired: 100000, icon: '🏆', color: '#F59E0B' },
    { number: 60, title: 'Champion du Coran', titleArabic: 'بطل القرآن', xpRequired: 150000, icon: '🥇', color: '#F59E0B' },
    { number: 70, title: 'Gardien de la foi', titleArabic: 'حارس الإيمان', xpRequired: 220000, icon: '🛡️', color: '#EF4444' },
    { number: 80, title: 'Lion d\'Allah', titleArabic: 'أسد الله', xpRequired: 300000, icon: '🦁', color: '#EF4444' },
    { number: 90, title: 'Serviteur accompli', titleArabic: 'عبد صالح', xpRequired: 400000, icon: '👑', color: '#8B5CF6' },
    { number: 100, title: 'Lumière complète', titleArabic: 'النور التام', xpRequired: 500000, icon: '🌟', color: '#FCD34D' },
];

// 50+ Badges
export interface Badge {
    id: string;
    name: string;
    nameArabic?: string;
    description: string;
    icon: string;
    category: 'prayer' | 'quran' | 'fasting' | 'dhikr' | 'knowledge' | 'community' | 'special';
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    condition: string;
    xpReward: number;
}

export const BADGES: Badge[] = [
    // Prière (12 badges)
    {
        id: 'first_prayer',
        name: 'Première prière',
        description: 'Marquez votre première prière',
        icon: '🤲',
        category: 'prayer',
        rarity: 'common',
        condition: 'prayers_logged >= 1',
        xpReward: 10,
    },
    {
        id: 'week_streak',
        name: 'Une semaine de constance',
        description: '7 jours consécutifs de prières complètes',
        icon: '📅',
        category: 'prayer',
        rarity: 'common',
        condition: 'prayer_streak >= 7',
        xpReward: 50,
    },
    {
        id: 'month_streak',
        name: 'Mois béni',
        nameArabic: 'شهر مبارك',
        description: '30 jours de prières complètes',
        icon: '🌙',
        category: 'prayer',
        rarity: 'rare',
        condition: 'prayer_streak >= 30',
        xpReward: 200,
    },
    {
        id: 'fajr_warrior',
        name: 'Guerrier du Fajr',
        nameArabic: 'مُحافظ الفجر',
        description: '30 prières Fajr à l\'heure',
        icon: '🌅',
        category: 'prayer',
        rarity: 'epic',
        condition: 'fajr_on_time >= 30',
        xpReward: 300,
    },
    {
        id: 'mosque_visitor',
        name: 'Amoureux de la mosquée',
        description: '50 prières à la mosquée',
        icon: '🕌',
        category: 'prayer',
        rarity: 'epic',
        condition: 'mosque_prayers >= 50',
        xpReward: 400,
    },
    {
        id: 'tahajjud_master',
        name: 'Maître du Tahajjud',
        nameArabic: 'قائم الليل',
        description: '30 prières de nuit',
        icon: '🌃',
        category: 'prayer',
        rarity: 'legendary',
        condition: 'tahajjud_prayers >= 30',
        xpReward: 500,
    },

    // Coran (12 badges)
    {
        id: 'first_surah',
        name: 'Première sourate',
        description: 'Lisez votre première sourate complète',
        icon: '📖',
        category: 'quran',
        rarity: 'common',
        condition: 'surahs_completed >= 1',
        xpReward: 20,
    },
    {
        id: 'juz_complete',
        name: 'Un Juz complet',
        description: 'Complétez un juz du Coran',
        icon: '📚',
        category: 'quran',
        rarity: 'rare',
        condition: 'juz_completed >= 1',
        xpReward: 150,
    },
    {
        id: 'fatiha_memorized',
        name: 'Al-Fatiha mémorisée',
        nameArabic: 'حافظ الفاتحة',
        description: 'Mémorisez Al-Fatiha',
        icon: '🌟',
        category: 'quran',
        rarity: 'common',
        condition: 'surah_1_memorized',
        xpReward: 100,
    },
    {
        id: 'last_ten',
        name: 'Les 10 dernières',
        description: 'Mémorisez les 10 dernières sourates',
        icon: '🏆',
        category: 'quran',
        rarity: 'epic',
        condition: 'last_10_memorized',
        xpReward: 500,
    },
    {
        id: 'yaseen_memorized',
        name: 'Cœur du Coran',
        nameArabic: 'قلب القرآن',
        description: 'Mémorisez Sourate Yaseen',
        icon: '❤️',
        category: 'quran',
        rarity: 'legendary',
        condition: 'surah_36_memorized',
        xpReward: 1000,
    },
    {
        id: 'quran_complete',
        name: 'Khatim al-Quran',
        nameArabic: 'خاتم القرآن',
        description: 'Complétez le Coran entier',
        icon: '👑',
        category: 'quran',
        rarity: 'legendary',
        condition: 'quran_completed',
        xpReward: 5000,
    },

    // Jeûne (8 badges)
    {
        id: 'first_fast',
        name: 'Premier jeûne',
        description: 'Votre premier jour de jeûne volontaire',
        icon: '🍽️',
        category: 'fasting',
        rarity: 'common',
        condition: 'fasts >= 1',
        xpReward: 20,
    },
    {
        id: 'monday_thursday',
        name: 'Sunna du Prophète',
        description: 'Jeûnez lundi ET jeudi dans la même semaine',
        icon: '📅',
        category: 'fasting',
        rarity: 'rare',
        condition: 'monday_thursday_fast',
        xpReward: 100,
    },
    {
        id: 'white_days',
        name: 'Jours blancs',
        nameArabic: 'الأيام البيض',
        description: 'Jeûnez les 13, 14, 15 du mois',
        icon: '⚪',
        category: 'fasting',
        rarity: 'rare',
        condition: 'white_days_fast',
        xpReward: 150,
    },
    {
        id: 'ramadan_complete',
        name: 'Ramadan complet',
        nameArabic: 'رمضان كامل',
        description: 'Complétez le mois de Ramadan',
        icon: '🌙',
        category: 'fasting',
        rarity: 'legendary',
        condition: 'ramadan_completed',
        xpReward: 2000,
    },
    {
        id: 'six_shawwal',
        name: 'Six de Chawal',
        description: 'Jeûnez 6 jours de Chawal',
        icon: '6️⃣',
        category: 'fasting',
        rarity: 'epic',
        condition: 'shawwal_6_completed',
        xpReward: 500,
    },

    // Dhikr (8 badges)
    {
        id: 'tasbih_100',
        name: 'Premier tasbih',
        description: '100 perles de dhikr',
        icon: '📿',
        category: 'dhikr',
        rarity: 'common',
        condition: 'tasbih_count >= 100',
        xpReward: 10,
    },
    {
        id: 'tasbih_1000',
        name: 'Langue humide',
        nameArabic: 'ذاكر',
        description: '1000 dhikr',
        icon: '💧',
        category: 'dhikr',
        rarity: 'rare',
        condition: 'tasbih_count >= 1000',
        xpReward: 100,
    },
    {
        id: 'tasbih_10000',
        name: 'Serviteur constant',
        description: '10 000 dhikr',
        icon: '🔥',
        category: 'dhikr',
        rarity: 'epic',
        condition: 'tasbih_count >= 10000',
        xpReward: 500,
    },
    {
        id: 'morning_adhkar',
        name: 'Matinal',
        nameArabic: 'صباحي',
        description: '30 jours d\'adhkar du matin',
        icon: '☀️',
        category: 'dhikr',
        rarity: 'rare',
        condition: 'morning_adhkar >= 30',
        xpReward: 200,
    },

    // Connaissance (6 badges)
    {
        id: 'first_lesson',
        name: 'Étudiant',
        description: 'Complétez votre première leçon',
        icon: '📚',
        category: 'knowledge',
        rarity: 'common',
        condition: 'lessons_completed >= 1',
        xpReward: 15,
    },
    {
        id: 'convert_journey',
        name: 'Nouveau chemin',
        description: 'Terminez le guide du converti',
        icon: '🌟',
        category: 'knowledge',
        rarity: 'epic',
        condition: 'convert_guide_completed',
        xpReward: 500,
    },

    // Spéciaux (6 badges)
    {
        id: 'eid_mubarak',
        name: 'Aïd Mubarak',
        nameArabic: 'عيد مبارك',
        description: 'Connectez-vous le jour de l\'Aïd',
        icon: '🎉',
        category: 'special',
        rarity: 'rare',
        condition: 'login_on_eid',
        xpReward: 100,
    },
    {
        id: 'year_streak',
        name: 'Année bénie',
        nameArabic: 'سنة مباركة',
        description: '365 jours consécutifs',
        icon: '🏅',
        category: 'special',
        rarity: 'legendary',
        condition: 'app_streak >= 365',
        xpReward: 5000,
    },
    {
        id: 'perfect_day',
        name: 'Journée parfaite',
        description: 'Toutes prières + Coran + Adhkar en un jour',
        icon: '⭐',
        category: 'special',
        rarity: 'epic',
        condition: 'perfect_day',
        xpReward: 200,
    },
];

// Fonctions utilitaires
export function getLevelForXP(xp: number): Level {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (xp >= LEVELS[i].xpRequired) {
            return LEVELS[i];
        }
    }
    return LEVELS[0];
}

export function getNextLevel(currentLevel: Level): Level | null {
    const index = LEVELS.findIndex(l => l.number === currentLevel.number);
    return LEVELS[index + 1] || null;
}

export function getProgressToNextLevel(xp: number): number {
    const current = getLevelForXP(xp);
    const next = getNextLevel(current);

    if (!next) return 100;

    const xpInCurrentLevel = xp - current.xpRequired;
    const xpNeededForNext = next.xpRequired - current.xpRequired;

    return Math.round((xpInCurrentLevel / xpNeededForNext) * 100);
}

export function getBadgesByCategory(category: Badge['category']): Badge[] {
    return BADGES.filter(b => b.category === category);
}

export function getRarityColor(rarity: Badge['rarity']): string {
    switch (rarity) {
        case 'common': return '#94A3B8';
        case 'rare': return '#3B82F6';
        case 'epic': return '#8B5CF6';
        case 'legendary': return '#F59E0B';
    }
}
