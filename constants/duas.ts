// Complete Duas Database
// All duas with Arabic, Transliteration, and French translation

export interface DuaItem {
    id: number;
    categoryId: string;
    title: string;
    arabic: string;
    phonetic: string;
    translation: string;
    reference: string;
}

export const DUAS_CATEGORIES = [
    { id: 'morning-evening', name: 'Matin & Soir', icon: '🌅', count: 8 },
    { id: 'meals', name: 'Repas', icon: '🍽️', count: 6 },
    { id: 'mosque', name: 'Mosquée', icon: '🕌', count: 4 },
    { id: 'travel', name: 'Voyage', icon: '✈️', count: 5 },
    { id: 'family', name: 'Famille', icon: '👨‍👩‍👧‍👦', count: 7 },
    { id: 'health', name: 'Santé', icon: '🏥', count: 5 },
];

export const ALL_DUAS: DuaItem[] = [
    // MATIN & SOIR (morning-evening)
    {
        id: 1,
        categoryId: 'morning-evening',
        title: 'Dua du réveil',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        phonetic: 'Alhamdulillahil-ladhi ahyana baAAda ma amatana wa-ilayhin-nushur',
        translation: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui que se fera le retour.',
        reference: 'Bukhari',
    },
    {
        id: 2,
        categoryId: 'morning-evening',
        title: 'Dua du matin',
        arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',
        phonetic: 'Asbahna wa asbaha-lmulku lillah',
        translation: 'Nous voilà au matin et le royaume appartient à Allah.',
        reference: 'Muslim',
    },
    {
        id: 3,
        categoryId: 'morning-evening',
        title: 'Dua du soir',
        arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ',
        phonetic: 'Amsayna wa amsa-lmulku lillah',
        translation: 'Nous voilà au soir et le royaume appartient à Allah.',
        reference: 'Muslim',
    },
    {
        id: 4,
        categoryId: 'morning-evening',
        title: 'Protection du matin',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        phonetic: 'A\'udhu bikalimatillahit-tammati min sharri ma khalaq',
        translation: 'Je cherche protection par les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim',
    },

    // REPAS (meals)
    {
        id: 10,
        categoryId: 'meals',
        title: 'Avant de manger',
        arabic: 'بِسْمِ اللَّهِ',
        phonetic: 'Bismillah',
        translation: 'Au nom d\'Allah',
        reference: 'Abu Dawud, Tirmidhi',
    },
    {
        id: 11,
        categoryId: 'meals',
        title: 'Après avoir mangé',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        phonetic: 'Alhamdulillahil-ladhi atAAamana wasaqana wajaAAalana muslimeen',
        translation: 'Louange à Allah qui nous a nourris, nous a abreuvés et a fait de nous des musulmans.',
        reference: 'Abu Dawud, Tirmidhi',
    },
    {
        id: 12,
        categoryId: 'meals',
        title: 'En buvant de l\'eau',
        arabic: 'الْحَمْدُ لِلَّهِ',
        phonetic: 'Alhamdulillah',
        translation: 'Louange à Allah',
        reference: 'Bukhari',
    },

    // MOSQUÉE (mosque)
    {
        id: 20,
        categoryId: 'mosque',
        title: 'En entrant à la mosquée',
        arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        phonetic: 'Allahumma-ftah li abwaba rahmatik',
        translation: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
        reference: 'Muslim',
    },
    {
        id: 21,
        categoryId: 'mosque',
        title: 'En sortant de la mosquée',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
        phonetic: 'Allahumma inni as-aluka min fadlik',
        translation: 'Ô Allah, je Te demande de Ta grâce.',
        reference: 'Muslim',
    },

    // VOYAGE (travel)
    {
        id: 30,
        categoryId: 'travel',
        title: 'En montant en véhicule',
        arabic: 'بِسْمِ اللَّهِ وَالْحَمْدُ لِلَّهِ',
        phonetic: 'Bismillah walhamdulillah',
        translation: 'Au nom d\'Allah et louange à Allah.',
        reference: 'Abu Dawud',
    },
    {
        id: 31,
        categoryId: 'travel',
        title: 'Dua du voyage',
        arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
        phonetic: 'Subhanal-ladhi sakhkhara lana hadha wama kunna lahu muqrinin',
        translation: 'Gloire à Celui qui a mis ceci à notre service alors que nous n\'étions pas capables de les dominer.',
        reference: 'Tirmidhi',
    },

    // FAMILLE (family)
    {
        id: 40,
        categoryId: 'family',
        title: 'Pour les parents',
        arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        phonetic: 'Rabbi-rhamhuma kama rabbayani saghira',
        translation: 'Seigneur, fais-leur miséricorde comme ils m\'ont élevé tout petit.',
        reference: 'Coran 17:24',
    },
    {
        id: 41,
        categoryId: 'family',
        title: 'Pour les enfants',
        arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
        phonetic: 'Rabbana hab lana min azwajina wadhurriyyatina qurrata aAAyun',
        translation: 'Seigneur, accorde-nous une progéniture qui nous réjouisse.',
        reference: 'Coran 25:74',
    },

    // SANTÉ (health)
    {
        id: 50,
        categoryId: 'health',
        title: 'Pour la guérison',
        arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِ أَنْتَ الشَّافِي',
        phonetic: 'Allahumma rabban-nasi adh-hibil-ba\'s ishfi anta-sh-shafi',
        translation: 'Ô Allah, Seigneur des gens, enlève le mal, guéris, Tu es le Guérisseur.',
        reference: 'Bukhari, Muslim',
    },
    {
        id: 51,
        categoryId: 'health',
        title: 'En visitant un malade',
        arabic: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
        phonetic: 'La ba\'s tahur in sha Allah',
        translation: 'Pas de mal, que ce soit une purification, si Allah le veut.',
        reference: 'Bukhari',
    },
];

// Get duas by category
export function getDuasByCategory(categoryId: string): DuaItem[] {
    return ALL_DUAS.filter(dua => dua.categoryId === categoryId);
}

// Get dua by ID
export function getDuaById(id: number): DuaItem | undefined {
    return ALL_DUAS.find(dua => dua.id === id);
}

// Get category by ID
export function getCategoryById(id: string) {
    return DUAS_CATEGORIES.find(cat => cat.id === id);
}
