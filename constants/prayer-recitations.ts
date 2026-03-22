// ─── PRAYER RECITATIONS DATABASE ──────────────────────────────
// Complete recitations for every prayer position with transliteration,
// Arabic text, translation, and context.

export interface Recitation {
    id: string;
    arabic: string;
    transliteration: string;
    translation: string;
    repeat?: number;         // How many times to repeat
    context?: string;        // When to say this
    audioUrl?: string;
}

export interface PrayerPosition {
    id: string;
    name: string;
    arabicName: string;
    emoji: string;
    description: string;
    recitations: Recitation[];
    tips?: string[];
    video?: any; // Module require or URI object
}

export interface SunnahPrayer {
    id: string;
    name: string;
    arabicName: string;
    emoji: string;
    rakat: number;
    timing: string;
    merit: string;
    hadithSource: string;
    description: string;
}

export interface PostPrayerDhikr {
    id: string;
    arabic: string;
    transliteration: string;
    translation: string;
    repeat: number;
    merit?: string;
}

// ─── PRAYER POSITIONS WITH RECITATIONS ────────────────────────

export const PRAYER_POSITIONS: PrayerPosition[] = [
    {
        id: 'niyyah',
        name: 'Intention (Niyyah)',
        arabicName: 'النية',
        emoji: '🤲',
        description: 'Formez l\'intention dans votre cœur pour la prière que vous allez accomplir. L\'intention se fait dans le cœur, pas à voix haute.',
        recitations: [],
        tips: [
            'L\'intention doit être faite avant le takbir',
            'Elle se fait dans le cœur, pas verbalement',
            'Précisez quelle prière (Fajr, Dhuhr, etc.)',
        ],
        // Animation: Standing prayer preparation
        // video: require('../../assets/animations/prayer/niyyah.json'), // Placeholder, will fallback if not found
        video: null,
    },
    {
        id: 'takbir',
        name: 'Takbir Al-Ihram',
        arabicName: 'تكبيرة الإحرام',
        emoji: '🙌',
        description: 'Levez les mains à hauteur des oreilles ou des épaules et prononcez le takbir pour entrer en prière.',
        recitations: [
            {
                id: 'takbir-ihram',
                arabic: 'اللَّهُ أَكْبَرُ',
                transliteration: 'Allahu Akbar',
                translation: 'Allah est le Plus Grand',
                context: 'En levant les mains',
            },
        ],
        tips: [
            'Les mains au niveau des oreilles pour les hommes',
            'Les mains au niveau des épaules pour les femmes',
            'Les doigts sont écartés et orientés vers la Qibla',
        ],
        video: { uri: 'https://lottie.host/9d8c56fa-5028-4e89-8042-88846c4f52f3/5X2l8FkC8W.json' }, // Takbir animation
    },
    {
        id: 'qiyam',
        name: 'Al-Qiyam (Debout)',
        arabicName: 'القيام',
        emoji: '🧍',
        description: 'Placez votre main droite sur votre main gauche, sur la poitrine. Récitez l\'invocation d\'ouverture puis la Fatiha.',
        recitations: [
            {
                id: 'istiftah',
                arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ',
                transliteration: 'Subhanaka Allahumma wa bihamdika, wa tabaraka ismuka, wa ta\'ala jadduka, wa la ilaha ghayruka',
                translation: 'Gloire à Toi ô Allah, et louange à Toi. Béni est Ton Nom et exaltée est Ta Majesté. Il n\'y a de divinité que Toi.',
                context: 'Invocation d\'ouverture (dou\'a istiftah) — 1ère rakat seulement',
            },
            {
                id: 'taawwudh',
                arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
                transliteration: 'A\'udhu billahi min ash-shaytanir rajim',
                translation: 'Je cherche refuge auprès d\'Allah contre Satan le lapidé',
                context: 'Avant la récitation de la Fatiha',
            },
            {
                id: 'basmala',
                arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
                transliteration: 'Bismillahir Rahmanir Rahim',
                translation: 'Au Nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux',
            },
            {
                id: 'fatiha',
                arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
                transliteration: 'Al-hamdu lillahi Rabbil \'alamin, Ar-Rahmanir Rahim, Maliki yawmid-din, Iyyaka na\'budu wa iyyaka nasta\'in, Ihdinas-siratal mustaqim, Siratal-ladhina an\'amta \'alayhim, ghayril maghdubi \'alayhim wa lad-dallin',
                translation: 'Louange à Allah, Seigneur des mondes, le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour du Jugement. C\'est Toi que nous adorons et c\'est Toi dont nous implorons le secours. Guide-nous dans le droit chemin, le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.',
                context: 'Obligatoire dans chaque rakat — suivie de "Ameen"',
            },
        ],
        tips: [
            'Regardez le lieu de prosternation',
            'Récitez à voix haute pour Fajr, Maghrib, Isha (imam)',
            'Après la Fatiha, ajoutez une autre sourate (1ère et 2ème rakat)',
        ],
        video: { uri: 'https://lottie.host/9d8c56fa-5028-4e89-8042-88846c4f52f3/5X2l8FkC8W.json' }, // Qiyam (same as standing start)
    },
    {
        id: 'ruku',
        name: 'Ruku (Inclinaison)',
        arabicName: 'الركوع',
        emoji: '🙇',
        description: 'Inclinez-vous en disant "Allahu Akbar". Placez les mains sur les genoux, dos parfaitement droit.',
        recitations: [
            {
                id: 'takbir-ruku',
                arabic: 'اللَّهُ أَكْبَرُ',
                transliteration: 'Allahu Akbar',
                translation: 'Allah est le Plus Grand',
                context: 'En s\'inclinant',
            },
            {
                id: 'dhikr-ruku',
                arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
                transliteration: 'Subhana Rabbiyal \'Azim',
                translation: 'Gloire à mon Seigneur le Très Grand',
                repeat: 3,
                context: 'Pendant le ruku — minimum 3 fois',
            },
        ],
        tips: [
            'Le dos doit être parallèle au sol',
            'Les genoux ne doivent pas être pliés',
            'Regardez entre vos pieds',
        ],
        video: { uri: 'https://lottie.host/1c313437-12c8-4777-9d7a-1234567890ab/Ruku.json' }, // Placeholder URL for Ruku
    },
    {
        id: 'itidal',
        name: 'I\'tidal (Redressement)',
        arabicName: 'الاعتدال',
        emoji: '🧍',
        description: 'Redressez-vous du ruku jusqu\'à la position debout.',
        recitations: [
            {
                id: 'sami-allah',
                arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
                transliteration: 'Sami\' Allahu liman hamidah',
                translation: 'Allah entend celui qui Le loue',
                context: 'En se relevant',
            },
            {
                id: 'rabbana',
                arabic: 'رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
                transliteration: 'Rabbana wa lakal hamdu, hamdan kathiran tayyiban mubarakan fih',
                translation: 'Notre Seigneur, à Toi la louange, une louange abondante, bonne et bénie',
                context: 'Debout, après le redressement',
            },
        ],
        video: { uri: 'https://lottie.host/9d8c56fa-5028-4e89-8042-88846c4f52f3/5X2l8FkC8W.json' }, // Back to standing
    },
    {
        id: 'sujud',
        name: 'Sujud (Prosternation)',
        arabicName: 'السجود',
        emoji: '🤲',
        description: '7 points de contact au sol : front + nez, les 2 mains, les 2 genoux, les orteils des 2 pieds.',
        recitations: [
            {
                id: 'takbir-sujud',
                arabic: 'اللَّهُ أَكْبَرُ',
                transliteration: 'Allahu Akbar',
                translation: 'Allah est le Plus Grand',
                context: 'En descendant au sol',
            },
            {
                id: 'dhikr-sujud',
                arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى',
                transliteration: 'Subhana Rabbiyal A\'la',
                translation: 'Gloire à mon Seigneur le Très Haut',
                repeat: 3,
                context: 'Pendant la prosternation — minimum 3 fois',
            },
        ],
        tips: [
            'Le front et le nez doivent toucher le sol',
            'Les coudes ne touchent pas le sol',
            'Moment le plus proche d\'Allah — faites des duas !',
            'Les orteils sont orientés vers la Qibla',
        ],
        video: { uri: 'https://lottie.host/2d5e1f6a-4b9c-8d1e-2f3a-4b5c6d7e8f9a/Sujud.json' }, // Placeholder Sujud
    },
    {
        id: 'jalsa',
        name: 'Jalsa (Assis entre les 2 sujud)',
        arabicName: 'الجلسة',
        emoji: '🧎',
        description: 'Asseyez-vous brièvement entre les deux prosternations.',
        recitations: [
            {
                id: 'takbir-jalsa',
                arabic: 'اللَّهُ أَكْبَرُ',
                transliteration: 'Allahu Akbar',
                translation: 'Allah est le Plus Grand',
                context: 'En se relevant du sujud',
            },
            {
                id: 'dua-jalsa',
                arabic: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
                transliteration: 'Rabbighfir li, Rabbighfir li',
                translation: 'Seigneur, pardonne-moi, Seigneur, pardonne-moi',
                context: 'Assis entre les deux prosternations',
            },
        ],
        video: { uri: 'https://lottie.host/3e6f2a7b-5c0d-9e2f-3a4b-5c6d7e8f9a0b/Sitting.json' }, // Placeholder Sitting
    },
    {
        id: 'tashahhud',
        name: 'Tashahhud (Attestation)',
        arabicName: 'التشهد',
        emoji: '☝️',
        description: 'Assis à la fin de la 2ème rakat (et dernière rakat). Levez l\'index de la main droite.',
        recitations: [
            {
                id: 'tashahhud-text',
                arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
                transliteration: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu \'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu \'alayna wa \'ala \'ibadillahis-salihin. Ash-hadu an la ilaha illallah wa ash-hadu anna Muhammadan \'abduhu wa rasuluh.',
                translation: 'Les salutations sont pour Allah, ainsi que les prières et les bonnes œuvres. Que la paix soit sur toi, ô Prophète, ainsi que la miséricorde d\'Allah et Ses bénédictions. Que la paix soit sur nous et sur les serviteurs pieux d\'Allah. J\'atteste qu\'il n\'y a de divinité qu\'Allah et j\'atteste que Muhammad est Son serviteur et Son messager.',
                context: 'Assis, après la 2ème prosternation de chaque 2ème rakat',
            },
            {
                id: 'salat-ibrahimiyya',
                arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
                transliteration: 'Allahumma salli \'ala Muhammad wa \'ala ali Muhammad, kama sallayta \'ala Ibrahim wa \'ala ali Ibrahim, innaka hamidun majid. Allahumma barik \'ala Muhammad wa \'ala ali Muhammad, kama barakta \'ala Ibrahim wa \'ala ali Ibrahim, innaka hamidun majid.',
                translation: 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d\'Ibrahim. Tu es digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d\'Ibrahim. Tu es digne de louange et de gloire.',
                context: 'Après le tashahhud, dans le dernier tashahhud uniquement',
            },
        ],
        tips: [
            'Levez l\'index droit en disant "Ash-hadu an la ilaha illallah"',
            'Dans la dernière rakat, ajoutez la Salat Ibrahimiyya',
            'Vous pouvez faire une dua personnelle avant le taslim',
        ],
        video: { uri: 'https://lottie.host/4f7a3b8c-6d1e-0f3a-4b5c-6d7e8f9a0c1d/Tashahhud.json' }, // Placeholder Tashahhud
    },
    {
        id: 'taslim',
        name: 'Taslim (Salutations finales)',
        arabicName: 'التسليم',
        emoji: '👋',
        description: 'Tournez la tête vers la droite puis vers la gauche pour conclure la prière.',
        recitations: [
            {
                id: 'taslim-right',
                arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
                transliteration: 'Assalamu \'alaykum wa rahmatullah',
                translation: 'Que la paix et la miséricorde d\'Allah soient sur vous',
                context: 'En tournant la tête vers la droite',
            },
            {
                id: 'taslim-left',
                arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
                transliteration: 'Assalamu \'alaykum wa rahmatullah',
                translation: 'Que la paix et la miséricorde d\'Allah soient sur vous',
                context: 'En tournant la tête vers la gauche',
            },
        ],
        video: { uri: 'https://lottie.host/5a8b4c9d-1e2f-3a4b-5c6d-7e8f9a0d2e3f/Taslim.json' }, // Placeholder Taslim
    },
];

// ─── POST-PRAYER DHIKR ────────────────────────────────────────

export const POST_PRAYER_DHIKR: PostPrayerDhikr[] = [
    {
        id: 'astaghfirullah',
        arabic: 'أَسْتَغْفِرُ اللَّهَ',
        transliteration: 'Astaghfirullah',
        translation: 'Je demande pardon à Allah',
        repeat: 3,
    },
    {
        id: 'allahumma-antas-salam',
        arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالإِكْرَامِ',
        transliteration: 'Allahumma antas-salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram',
        translation: 'Ô Allah, Tu es la Paix et de Toi vient la paix. Béni es-Tu, ô Possesseur de majesté et de générosité.',
        repeat: 1,
    },
    {
        id: 'subhanallah',
        arabic: 'سُبْحَانَ اللَّهِ',
        transliteration: 'SubhanAllah',
        translation: 'Gloire à Allah',
        repeat: 33,
        merit: 'Le Prophète ﷺ a dit : "Celui qui dit SubhanAllah 33 fois, Al-Hamdulillah 33 fois, Allahu Akbar 33 fois..."',
    },
    {
        id: 'alhamdulillah',
        arabic: 'الْحَمْدُ لِلَّهِ',
        transliteration: 'Al-Hamdulillah',
        translation: 'Louange à Allah',
        repeat: 33,
    },
    {
        id: 'allahu-akbar',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        translation: 'Allah est le Plus Grand',
        repeat: 33,
    },
    {
        id: 'la-ilaha-illallah',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir',
        translation: 'Il n\'y a de divinité qu\'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.',
        repeat: 1,
        merit: 'Pour compléter le 100 (33+33+33+1)',
    },
    {
        id: 'ayat-kursi',
        arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
        transliteration: 'Allahu la ilaha illa huwal-hayyul-qayyum, la ta\'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard...',
        translation: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui tout ce qui est dans les cieux et sur la terre.',
        repeat: 1,
        merit: 'Celui qui la récite après chaque prière, seule la mort le sépare du Paradis.',
    },
];

// ─── SUNNAH PRAYERS ───────────────────────────────────────────

export const SUNNAH_PRAYERS: SunnahPrayer[] = [
    {
        id: 'rawatib-fajr',
        name: 'Sunna du Fajr',
        arabicName: 'سنة الفجر',
        emoji: '🌅',
        rakat: 2,
        timing: 'Avant la prière du Fajr',
        merit: 'Les deux rakat du Fajr sont meilleures que le monde et ce qu\'il contient.',
        hadithSource: 'Muslim',
        description: 'Prière rapide et légère. On récite sourate Al-Kafirun dans la 1ère rakat et sourate Al-Ikhlas dans la 2ème.',
    },
    {
        id: 'rawatib-dhuhr-before',
        name: 'Sunna du Dhuhr (avant)',
        arabicName: 'سنة الظهر القبلية',
        emoji: '☀️',
        rakat: 4,
        timing: 'Avant la prière du Dhuhr',
        merit: 'Quiconque prie 4 rakat avant le Dhuhr et 4 après, Allah lui interdit le Feu.',
        hadithSource: 'Tirmidhi, Abu Dawud',
        description: '4 rakat avec un seul taslim (ou 2×2 rakat). On y récite ce qu\'on veut du Coran.',
    },
    {
        id: 'rawatib-dhuhr-after',
        name: 'Sunna du Dhuhr (après)',
        arabicName: 'سنة الظهر البعدية',
        emoji: '☀️',
        rakat: 2,
        timing: 'Après la prière du Dhuhr',
        merit: 'Fait partie des 12 rakat Rawatib qui donnent une maison au Paradis.',
        hadithSource: 'Muslim',
        description: '2 rakat accomplies après la prière obligatoire du Dhuhr.',
    },
    {
        id: 'rawatib-maghrib',
        name: 'Sunna du Maghrib',
        arabicName: 'سنة المغرب',
        emoji: '🌆',
        rakat: 2,
        timing: 'Après la prière du Maghrib',
        merit: 'Fait partie des 12 rakat Rawatib régulières.',
        hadithSource: 'Muslim',
        description: '2 rakat après la prière du Maghrib.',
    },
    {
        id: 'rawatib-isha',
        name: 'Sunna de l\'Isha',
        arabicName: 'سنة العشاء',
        emoji: '🌙',
        rakat: 2,
        timing: 'Après la prière de l\'Isha',
        merit: 'Fait partie des 12 rakat Rawatib — une maison au Paradis pour celui qui les accomplit.',
        hadithSource: 'Muslim',
        description: '2 rakat après la prière de l\'Isha, avant le Witr.',
    },
    {
        id: 'witr',
        name: 'Prière du Witr',
        arabicName: 'صلاة الوتر',
        emoji: '🌟',
        rakat: 3,
        timing: 'Après l\'Isha, avant le Fajr',
        merit: 'Le Prophète ﷺ n\'a jamais abandonné le Witr, même en voyage.',
        hadithSource: 'Bukhari, Muslim',
        description: 'Prière impaire (1, 3, 5, 7 ou 9 rakat). Le plus courant : 3 rakat. On récite sourate Al-A\'la, Al-Kafirun et Al-Ikhlas. Inclut le Qunut (invocation spéciale).',
    },
    {
        id: 'duha',
        name: 'Prière de Duha',
        arabicName: 'صلاة الضحى',
        emoji: '🌤️',
        rakat: 2,
        timing: '15-20 min après le lever du soleil jusqu\'avant le Dhuhr',
        merit: 'Chaque matin, une aumône est due pour chacune de vos articulations (360). 2 rakat de Duha suffisent pour cela.',
        hadithSource: 'Muslim',
        description: '2 à 8 rakat, le plus recommandé est 4. C\'est la "prière des revenants" (al-awwabin).',
    },
    {
        id: 'istikhara',
        name: 'Prière de l\'Istikhara',
        arabicName: 'صلاة الاستخارة',
        emoji: '🤔',
        rakat: 2,
        timing: 'Quand on doit prendre une décision importante',
        merit: 'Ne sera jamais déçu celui qui consulte Allah et demande conseil aux gens.',
        hadithSource: 'Bukhari',
        description: '2 rakat suivies de la dua d\'Istikhara. On la fait quand on hésite sur un choix (mariage, travail, voyage, etc.).',
    },
    {
        id: 'qiyam',
        name: 'Qiyam al-Layl',
        arabicName: 'قيام الليل',
        emoji: '🌌',
        rakat: 2,
        timing: 'Dernier tiers de la nuit (avant le Fajr)',
        merit: 'La meilleure prière après les 5 obligatoires est la prière de nuit.',
        hadithSource: 'Muslim',
        description: '2 à 12 rakat, par paire de 2. Le dernier tiers de la nuit est le moment le plus exaucé pour les duas.',
    },
];

// ─── RAKAT COUNT PER PRAYER ───────────────────────────────────
export const RAKAT_COUNT: Record<string, { fard: number; sunna_before: number; sunna_after: number }> = {
    Fajr: { fard: 2, sunna_before: 2, sunna_after: 0 },
    Dhuhr: { fard: 4, sunna_before: 4, sunna_after: 2 },
    Asr: { fard: 4, sunna_before: 0, sunna_after: 0 },
    Maghrib: { fard: 3, sunna_before: 0, sunna_after: 2 },
    Isha: { fard: 4, sunna_before: 0, sunna_after: 2 },
};

// ─── JUMUAH GUIDE ─────────────────────────────────────────────
export const JUMUAH_SUNNAHS = [
    {
        id: 'ghusl',
        title: 'Le Ghusl (Grande ablution)',
        emoji: '🚿',
        description: 'Faire le ghusl le jour de Jumu\'ah est une sunna fortement recommandée.',
        hadith: 'Le bain du vendredi est obligatoire pour tout pubère.',
        source: 'Bukhari & Muslim',
    },
    {
        id: 'perfume',
        title: 'Se parfumer',
        emoji: '🌸',
        description: 'Appliquer du parfum (pour les hommes) avant d\'aller à la mosquée.',
        hadith: 'Quiconque fait le ghusl le vendredi, se parfume, met ses plus beaux habits...',
        source: 'Ahmad',
    },
    {
        id: 'early',
        title: 'Aller tôt à la mosquée',
        emoji: '🕌',
        description: 'Plus on arrive tôt, plus la récompense est grande.',
        hadith: 'Celui qui arrive à la 1ère heure, c\'est comme s\'il avait sacrifié un chameau.',
        source: 'Bukhari & Muslim',
    },
    {
        id: 'kahf',
        title: 'Réciter Sourate Al-Kahf',
        emoji: '📖',
        description: 'Lire la sourate Al-Kahf le vendredi est une sunna recommandée.',
        hadith: 'Celui qui lit sourate Al-Kahf le vendredi sera éclairé d\'une lumière entre deux vendredis.',
        source: 'Bayhaqi, Hakim',
    },
    {
        id: 'salawat',
        title: 'Multiplier les salawat',
        emoji: '💚',
        description: 'Envoyer beaucoup de prières sur le Prophète ﷺ ce jour-là.',
        hadith: 'Le meilleur de vos jours est le vendredi. Multipliez-y les prières sur moi.',
        source: 'Abu Dawud',
    },
    {
        id: 'dua-hour',
        title: 'L\'heure exaucée',
        emoji: '⏰',
        description: 'Il y a une heure le vendredi pendant laquelle toute dua est exaucée.',
        hadith: 'Il y a, le vendredi, une heure pendant laquelle si un musulman fait une dua, elle sera exaucée.',
        source: 'Bukhari & Muslim',
    },
];
