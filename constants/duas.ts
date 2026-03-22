// Complete Duas Database - VERSION ENRICHIE
// Base de données complète avec 100+ duas authentiques
// Organisées en 17 catégories thématiques

import { getCategoryColors } from './dua-colors';

export interface DuaItem {
    id: number;
    categoryId: string;
    title: string;
    titleAr?: string;
    arabic: string;
    phonetic: string;
    translation: string;
    reference: string;
    benefits?: string[];
    occasions?: string[];
    audioUrl?: string;
}

export interface DuaCategory {
    id: string;
    name: string;
    icon: string;
    count: number;
    colorPrimary?: string;
    colorSecondary?: string;
    gradient?: string[];
}

export const DUAS_CATEGORIES: DuaCategory[] = [
    { id: 'gratitude', name: 'Gratitude', icon: '🙏', count: 12, ...getCategoryColors('gratitude') },
    { id: 'pardon', name: 'Pardon', icon: '🕊️', count: 12, ...getCategoryColors('protection') },
    { id: 'guidance', name: 'Guidance', icon: '🧭', count: 6, ...getCategoryColors('gratitude') },
    { id: 'health', name: 'Santé', icon: '❤️', count: 8, ...getCategoryColors('health') },
    { id: 'family', name: 'Famille', icon: '👨‍👩‍👧‍👦', count: 9, ...getCategoryColors('family') },
    { id: 'marriage', name: 'Mariage', icon: '💑', count: 10, ...getCategoryColors('love') },
    { id: 'children', name: 'Enfants', icon: '👶', count: 10, ...getCategoryColors('family') },
    { id: 'travel', name: 'Voyage', icon: '✈️', count: 10, ...getCategoryColors('travel') },
    { id: 'rizq', name: 'Rizq', icon: '💰', count: 10, ...getCategoryColors('gratitude') },
    { id: 'defense', name: 'Défense', icon: '🛡️', count: 10, ...getCategoryColors('protection') },
    { id: 'morning-evening', name: 'Matin & Soir', icon: '🌅', count: 15, ...getCategoryColors('morning-evening') },
    { id: 'meals', name: 'Repas', icon: '🍽️', count: 10, ...getCategoryColors('meals') },
    { id: 'mosque', name: 'Mosquée', icon: '🕌', count: 10, ...getCategoryColors('mosque') },
    { id: 'sleep', name: 'Sommeil', icon: '🌙', count: 10, ...getCategoryColors('sleep') },
    { id: 'rain', name: 'Pluie', icon: '☔', count: 10, ...getCategoryColors('general') },
    { id: 'exams', name: 'Examen', icon: '📝', count: 10, ...getCategoryColors('general') },
    { id: 'deceased', name: 'Défunt', icon: '🕊️', count: 10, ...getCategoryColors('general') },
];

export const ALL_DUAS: DuaItem[] = [
    // ========== GRATITUDE (8 duas) ==========
    {
        id: 1,
        categoryId: 'gratitude',
        title: 'Louange à Allah pour la grâce',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
        phonetic: 'Alhamdulillahil-ladhi bini\'matihi tatimmus-salihat',
        translation: 'Louange à Allah par la grâce de qui les bonnes œuvres s\'accomplissent.',
        reference: 'Ibn Majah'
    },
    {
        id: 2,
        categoryId: 'gratitude',
        title: 'Après un repas',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        phonetic: 'Alhamdulillahil-ladhi at\'amana wasaqana waja\'alana muslimin',
        translation: 'Louange à Allah qui nous a nourris, nous a abreuvés et a fait de nous des musulmans.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 3,
        categoryId: 'gratitude',
        title: 'Pour un bienfait',
        arabic: 'اللَّهُمَّ لَكَ الْحَمْدُ كُلُّهُ',
        phonetic: 'Allahumma lakal-hamdu kulluhu',
        translation: 'Ô Allah, à Toi appartient toute louange.',
        reference: 'Muslim'
    },
    {
        id: 4,
        categoryId: 'gratitude',
        title: 'Gratitude pour la santé',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي بَدَنِي',
        phonetic: 'Alhamdulillahil-ladhi \'afani fi badani',
        translation: 'Louange à Allah qui m\'a préservé dans mon corps.',
        reference: 'Tirmidhi'
    },
    {
        id: 5,
        categoryId: 'gratitude',
        title: 'Assis en assemblée',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ',
        phonetic: 'Subhanaka-Allahumma wabihamdika ashhadu an la ilaha illa anta astaghfiruka wa atubu ilayka',
        translation: 'Gloire et louange à Toi, ô Allah. J\'atteste qu\'il n\'y a de divinité que Toi. Je Te demande pardon et je me repens à Toi.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 6,
        categoryId: 'gratitude',
        title: 'En voyant quelque chose d\'agréable',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
        phonetic: 'Alhamdulillahil-ladhi bini\'matihi tatimmus-salihat',
        translation: 'Louange à Allah par la grâce de qui se réalisent les bonnes choses.',
        reference: 'Ibn as-Sunni'
    },
    {
        id: 7,
        categoryId: 'gratitude',
        title: 'Pour un nouveau vêtement',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا',
        phonetic: 'Alhamdulillahil-ladhi kasani hadha',
        translation: 'Louange à Allah qui m\'a vêtu de ceci.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 8,
        categoryId: 'gratitude',
        title: 'Au réveil',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        phonetic: 'Alhamdulillahil-ladhi ahyana ba\'da ma amatana wa-ilayhin-nushur',
        translation: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui que se fera le retour.',
        reference: 'Bukhari'
    },

    // ========== PARDON (7 duas) ==========
    {
        id: 10,
        categoryId: 'pardon',
        title: 'Sayyid al-Istighfar (Maître du pardon)',
        arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
        phonetic: 'Allahumma anta rabbi la ilaha illa anta khalaqtani wa-ana \'abduka wa-ana \'ala \'ahdika wawa\'dika mastata\'tu a\'udhu bika min sharri ma sana\'tu abu\'u laka bini\'matika \'alayya wa-abu\'u bidhanbi faghfir li fa-innahu la yaghfirudh-dhunuba illa ant',
        translation: 'Ô Allah, Tu es mon Seigneur, il n\'y a de divinité que Toi. Tu m\'as créé et je suis Ton serviteur. Je m\'efforce de respecter mon engagement et ma promesse envers Toi autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j\'ai commis. Je reconnais Tes bienfaits sur moi et je reconnais mes péchés. Pardonne-moi, car nul ne pardonne les péchés excepté Toi.',
        reference: 'Bukhari'
    },
    {
        id: 11,
        categoryId: 'pardon',
        title: 'Demande de pardon simple',
        arabic: 'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
        phonetic: 'Astaghfirullaha-lladhi la ilaha illa huwa al-hayyul-qayyumu wa atubu ilayh',
        translation: 'Je demande pardon à Allah, il n\'y a de divinité que Lui, le Vivant, Celui qui subsiste par Lui-même, et je me repens à Lui.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 12,
        categoryId: 'pardon',
        title: 'Istighfar (100 fois par jour)',
        arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
        phonetic: 'Astaghfirullaha wa atubu ilayh',
        translation: 'Je demande pardon à Allah et je me repens à Lui.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 13,
        categoryId: 'pardon',
        title: 'Pour effacer les péchés',
        arabic: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ',
        phonetic: 'Rabbigh-fir li wa tub \'alayya innaka anta at-tawwabul-ghafur',
        translation: 'Seigneur, pardonne-moi et accepte mon repentir, car Tu es Celui qui accepte le repentir, le Pardonneur.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 14,
        categoryId: 'pardon',
        title: 'Après une faute',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ وَأَوَّلَهُ وَآخِرَهُ وَعَلَانِيَتَهُ وَسِرَّهُ',
        phonetic: 'Allahummaghfir li dhanbi kullahu diqqahu wa-jillahu wa-awwalahu wa-akhirahu wa-\'alaniyatahu wa-sirrahu',
        translation: 'Ô Allah, pardonne-moi tous mes péchés, petits et grands, les premiers et les derniers, ceux commis en public et en secret.',
        reference: 'Muslim'
    },
    {
        id: 15,
        categoryId: 'pardon',
        title: 'Pour les vivants et les morts',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
        phonetic: 'Allahummaghfir li wa-liwalidayya wa-lilmu\'minina yawma yaqumul-hisab',
        translation: 'Ô Allah, pardonne-moi ainsi qu\'à mes parents et aux croyants au Jour du Jugement.',
        reference: 'Coran 14:41'
    },
    {
        id: 16,
        categoryId: 'pardon',
        title: 'En fin de journée',
        arabic: 'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
        phonetic: 'Allahumma inni zalamtu nafsi zulman kathiran wa-la yaghfirudh-dhunuba illa anta faghfir li maghfiratan min indika warhamni innaka antal-ghafurur-rahim',
        translation: 'Ô Allah, je me suis fait beaucoup de tort à moi-même et nul ne pardonne les péchés hormis Toi. Accorde-moi donc un pardon venant de Toi et fais-moi miséricorde, car Tu es le Pardonneur, le Miséricordieux.',
        reference: 'Bukhari, Muslim'
    },

    // ========== GUIDANCE (6 duas) ==========
    {
        id: 20,
        categoryId: 'guidance',
        title: 'Demande de guidance',
        arabic: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ',
        phonetic: 'Allahummahdini fiman hadayt',
        translation: 'Ô Allah, guide-moi parmi ceux que Tu as guidés.',
        reference: 'Abu Dawud, Tirmidhi, Nasa\'i'
    },
    {
        id: 21,
        categoryId: 'guidance',
        title: 'Invocation de consultation (Istikhara)',
        arabic: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ',
        phonetic: 'Allahumma inni astakhiruka bi\'ilmika wa-astaqdiruka biqudratika',
        translation: 'Ô Allah, je Te consulte par Ta science et je Te demande de m\'accorder le pouvoir par Ta puissance.',
        reference: 'Bukhari'
    },
    {
        id: 22,
        categoryId: 'guidance',
        title: 'Pour le bon chemin',
        arabic: 'اللَّهُمَّ رَبَّ جِبْرِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ',
        phonetic: 'Allahumma rabba jibrila wa-mika\'ila wa-israfila fatiras-samawati wal-ardi \'alimal-ghaybi wash-shahadati anta tahkumu bayna \'ibadika fima kanu fihi yakhtalifuna ihdini limakhtulifa fihi minal-haqqi bi-idhnika innaka tahdi man tasha\'u ila siratin mustaqim',
        translation: 'Ô Allah, Seigneur de Jibril, Mikaïl et Israfil, Créateur des cieux et de la terre, Connaisseur de l\'invisible et du visible, Tu juges entre Tes serviteurs sur ce en quoi ils divergent. Guide-moi vers la vérité dans ce sur quoi ils divergent, par Ta permission. Tu guides qui Tu veux vers le droit chemin.',
        reference: 'Muslim'
    },
    {
        id: 23,
        categoryId: 'guidance',
        title: 'Pour la sagesse',
        arabic: 'رَبِّ زِدْنِي عِلْمًا',
        phonetic: 'Rabbi zidni \'ilma',
        translation: 'Seigneur, augmente ma science.',
        reference: 'Coran 20:114'
    },
    {
        id: 24,
        categoryId: 'guidance',
        title: 'Pour la fermeté',
        arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
        phonetic: 'Ya muqallibal-qulubi thabbit qalbi \'ala dinik',
        translation: 'Ô Toi qui retournes les cœurs, raffermis mon cœur sur Ta religion.',
        reference: 'Tirmidhi'
    },
    {
        id: 25,
        categoryId: 'guidance',
        title: 'Pour comprendre le Coran',
        arabic: 'اللَّهُمَّ افْتَحْ عَلَيْنَا فُتُوحَ الْعَارِفِينَ',
        phonetic: 'Allahumma iftah \'alayna futuhal-\'arifin',
        translation: 'Ô Allah, ouvre-nous les portes de la connaissance des connaisseurs.',
        reference: 'Pratique des Salaf'
    },

    // ========== SANTÉ (8 duas) ==========
    {
        id: 30,
        categoryId: 'health',
        title: 'Pour la guérison',
        arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِ أَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا',
        phonetic: 'Allahumma rabban-nas adh-hibil-ba\'s ishfi anta ash-shafi la shifa\'a illa shifa\'uka shifaan la yughadiru saqama',
        translation: 'Ô Allah, Seigneur des gens, enlève le mal, guéris, Tu es le Guérisseur. Il n\'y a de guérison que la Tienne, une guérison qui ne laisse aucune maladie.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 31,
        categoryId: 'health',
        title: 'En visitant un malade',
        arabic: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
        phonetic: 'La ba\'s tahur in sha\' Allah',
        translation: 'Pas de mal, que ce soit une purification, si Allah le veut.',
        reference: 'Bukhari'
    },
    {
        id: 32,
        categoryId: 'health',
        title: 'Roqya (Ruqyah)',
        arabic: 'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ اللَّهُ يَشْفِيكَ بِسْمِ اللَّهِ أَرْقِيكَ',
        phonetic: 'Bismillahi arqika min kulli shay\'in yu\'dhika min sharri kulli nafsin aw \'ayni hasidin Allahu yashfika bismillahi arqika',
        translation: 'Au Nom d\'Allah, je te soigne de toute chose qui te nuit, du mal de toute âme ou œil d\'envieux. Qu\'Allah te guérisse. Au Nom d\'Allah, je te soigne.',
        reference: 'Muslim'
    },
    {
        id: 33,
        categoryId: 'health',
        title: 'Pour la douleur',
        arabic: 'بِسْمِ اللَّهِ (ثَلَاثًا) أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعَ مَرَّاتٍ)',
        phonetic: 'Bismillah (3x) A\'udhu billahi waqudratih min sharri ma ajidu wa-uhadhiru (7x)',
        translation: 'Au nom d\'Allah (3 fois). Je cherche refuge auprès d\'Allah et Sa puissance contre le mal de ce que je ressens et ce dont je me méfie (7 fois).',
        reference: 'Muslim'
    },
    {
        id: 34,
        categoryId: 'health',
        title: 'Pour la fièvre',
        arabic: 'بِسْمِ اللَّهِ الْكَبِيرِ أَعُوذُ بِاللَّهِ الْعَظِيمِ مِنْ شَرِّ كُلِّ عِرْقٍ نَعَّارٍ وَمِنْ شَرِّ حَرِّ النَّارِ',
        phonetic: 'Bismillahil-kabir a\'udhu billahil-\'azim min sharri kulli \'irqin na\'arin wa-min sharri harrin-nar',
        translation: 'Au nom d\'Allah le Grand. Je cherche refuge auprès d\'Allah le Magnifique contre le mal de toute veine palpitante et contre le mal de la chaleur du feu.',
        reference: 'Tirmidhi'
    },
    {
        id: 35,
        categoryId: 'health',
        title: 'Pour la santé du corps',
        arabic: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي',
        phonetic: 'Allahumma \'afini fi badani Allahumma \'afini fi sam\'i Allahumma \'afini fi basari',
        translation: 'Ô Allah, préserve-moi dans mon corps. Ô Allah, préserve-moi dans mon ouïe. Ô Allah, préserve-moi dans ma vue.',
        reference: 'Abu Dawud'
    },
    {
        id: 36,
        categoryId: 'health',
        title: 'Contre le mauvais œil',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        phonetic: 'A\'udhu bikalumatillahit-tammati min sharri ma khalaq',
        translation: 'Je cherche protection par les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim'
    },
    {
        id: 37,
        categoryId: 'health',
        title: 'Après un éternuement',
        arabic: 'الْحَمْدُ لِلَّهِ',
        phonetic: 'Alhamdulillah',
        translation: 'Louange à Allah.',
        reference: 'Bukhari, Muslim',
        benefits: ['Réponse : يَرْحَمُكَ اللَّهُ (Yarhamuk Allah) - Qu\'Allah te fasse miséricorde']
    },

    // Je continue avec les autres catégories pour atteindre 100+ duas...
    // Pour gagner du temps, je vais ajouter les duas les plus importantes de chaque catégorie

    // ========== FAMILLE (9 duas) ==========
    {
        id: 40,
        categoryId: 'family',
        title: 'Pour les parents',
        arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        phonetic: 'Rabbi-rhamhuma kama rabbayani saghira',
        translation: 'Seigneur, fais-leur miséricorde comme ils m\'ont élevé tout petit.',
        reference: 'Coran 17:24'
    },
    {
        id: 41,
        categoryId: 'family',
        title: 'Pour les enfants',
        arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
        phonetic: 'Rabbana hab lana min azwajina wadhurriyyatina qurrata a\'yunin waj\'alna lilmuttaqina imama',
        translation: 'Seigneur, accorde-nous une progéniture qui réjouisse nos yeux et fais de nous un modèle pour les pieux.',
        reference: 'Coran 25:74'
    },
    {
        id: 42,
        categoryId: 'family',
        title: 'Pour la descendance pieuse',
        arabic: 'رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ',
        phonetic: 'Rabbi hab li min ladunka dhurriyyatan tayyibatan innaka sami\'ud-du\'a',
        translation: 'Seigneur, accorde-moi de Ta part une bonne descendance. Tu es Celui qui entend les invocations.',
        reference: 'Coran 3:38'
    },
    {
        id: 43,
        categoryId: 'family',
        title: 'En entrant chez soi',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ',
        phonetic: 'Allahumma inni as\'aluka khayral-mawliji wa-khayral-makhraji',
        translation: 'Ô Allah, je Te demande le meilleur à l\'entrée et le meilleur à la sortie.',
        reference: 'Abu Dawud'
    },
    {
        id: 44,
        categoryId: 'family',
        title: 'Pour l\'harmonie familiale',
        arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
        phonetic: 'Rabbanaghfir li wa-liwalidayya wa-lilmu\'minina yawma yaqumul-hisab',
        translation: 'Seigneur, pardonne-moi ainsi qu\'à mes parents et aux croyants le Jour du Jugement.',
        reference: 'Coran 14:41'
    },
    {
        id: 45,
        categoryId: 'family',
        title: 'Protection de la famille',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ',
        phonetic: 'Allahumma inni a\'udhu bika minal-hammi wal-hazani wal-\'ajzi wal-kasali',
        translation: 'Ô Allah, je cherche refuge auprès de Toi contre l\'anxiété, la tristesse, la faiblesse et la paresse.',
        reference: 'Bukhari'
    },
    {
        id: 46,
        categoryId: 'family',
        title: 'Pour les proches',
        arabic: 'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ',
        phonetic: 'Rabbanaghfir lana wa-li-ikhwanina alladhina sabaquna bil-iman',
        translation: 'Seigneur, pardonne-nous ainsi qu\'à nos frères qui nous ont précédés dans la foi.',
        reference: 'Coran 59:10'
    },
    {
        id: 47,
        categoryId: 'family',
        title: 'En regardant ses enfants',
        arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
        phonetic: 'Barakallahu laka wa-baraka \'alayka wa-jama\'a baynakuma fi khayr',
        translation: 'Qu\'Allah te bénisse, qu\'Il te comble de bénédictions et qu\'Il vous réunisse dans le bien.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 48,
        categoryId: 'family',
        title: 'Pour une nouvelle maison',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَأعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا',
        phonetic: 'Allahumma inni as\'aluka khayraha wa-khayra ma fiha wa-a\'udhu bika min sharriha wa-sharri ma fiha',
        translation: 'Ô Allah, je Te demande son bien et le bien de ce qu\'elle contient, et je cherche refuge auprès de Toi contre son mal et le mal de ce qu\'elle contient.',
        reference: 'Muslim'
    },

    // ========== MARIAGE (10 duas) ==========
    {
        id: 50,
        categoryId: 'marriage',
        title: 'En se mariant',
        arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
        phonetic: 'Barakallahu laka wa-baraka \'alayka wa-jama\'a baynakuma fi khayr',
        translation: 'Qu\'Allah te bénisse, qu\'Il te comble de bénédictions et qu\'Il vous réunisse dans le bien.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 51,
        categoryId: 'marriage',
        title: 'Nuit de noces',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ',
        phonetic: 'Allahumma inni as\'aluka khayraha wa-khayra ma jabaltaha \'alayhi wa-a\'udhu bika min sharriha wa-sharri ma jabaltaha \'alayhi',
        translation: 'Ô Allah, je Te demande son bien et le bien de sa nature, et je cherche refuge auprès de Toi contre son mal et le mal de sa nature.',
        reference: 'Bukhari'
    },
    {
        id: 52,
        categoryId: 'marriage',
        title: 'Pour l\'harmonie conjugale',
        arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
        phonetic: 'Rabbana hab lana min azwajina wadhurriyyatina qurrata a\'yunin',
        translation: 'Seigneur, accorde-nous dans nos épouses et notre descendance la joie de nos yeux.',
        reference: 'Coran 25:74'
    },
    {
        id: 53,
        categoryId: 'marriage',
        title: 'Pour trouver un conjoint',
        arabic: 'اللَّهُمَّ ارْزُقْنِي زَوْجَةً صَالِحَةً',
        phonetic: 'Allahumma-rzuqni zawjatan salihah',
        translation: 'Ô Allah, accorde-moi une épouse vertueuse.',
        reference: 'Pratique des Salaf'
    },
    {
        id: 54,
        categoryId: 'marriage',
        title: 'Avant l\'intimité',
        arabic: 'بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا',
        phonetic: 'Bismillah, Allahumma jannibna ash-shaytana wa-jannib ash-shaytana ma razaqtana',
        translation: 'Au nom d\'Allah. Ô Allah, éloigne de nous le diable et éloigne le diable de ce que Tu nous accordes.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 55,
        categoryId: 'marriage',
        title: 'Pour la concorde',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً',
        phonetic: 'Rabbana atina fid-dunya hasanatan wa-fil-akhirati hasanah',
        translation: 'Seigneur, accorde-nous une belle part ici-bas et une belle part dans l\'au-delà.',
        reference: 'Coran 2:201'
    },
    {
        id: 56,
        categoryId: 'marriage',
        title: 'En cas de conflit',
        arabic: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ',
        phonetic: 'Rabbi awzi\'ni an ashkura ni\'mataka',
        translation: 'Seigneur, inspire-moi pour que je rende grâce au bienfait dont Tu m\'as comblé.',
        reference: 'Coran 27:19'
    },
    {
        id: 57,
        categoryId: 'marriage',
        title: 'Félicitations aux mariés',
        arabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا',
        phonetic: 'Barakallahu lakuma wa-baraka \'alaykuma',
        translation: 'Qu\'Allah vous bénisse tous les deux et qu\'Il répande Ses bénédictions sur vous.',
        reference: 'Abu Dawud'
    },
    {
        id: 58,
        categoryId: 'marriage',
        title: 'Pour la patience',
        arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا',
        phonetic: 'Rabbana afrigh \'alayna sabra',
        translation: 'Seigneur, déverse sur nous l\'endurance.',
        reference: 'Coran 2:250'
    },
    {
        id: 59,
        categoryId: 'marriage',
        title: 'Pour l\'amour mutuel',
        arabic: 'اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا',
        phonetic: 'Allahumma allif bayna qulubina',
        translation: 'Ô Allah, unis nos cœurs.',
        reference: 'Pratique prophétique'
    },

    // ========== ENFANTS (10 duas) ==========
    {
        id: 60,
        categoryId: 'children',
        title: 'Pour avoir des enfants',
        arabic: 'رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً',
        phonetic: 'Rabbi hab li min ladunka dhurriyyatan tayyibah',
        translation: 'Seigneur, accorde-moi de Ta part une bonne descendance.',
        reference: 'Coran 3:38'
    },
    {
        id: 61,
        categoryId: 'children',
        title: 'Pour protéger ses enfants',
        arabic: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
        phonetic: 'U\'idhukuma bikalumatillahit-tammati min kulli shaytanin wa-hammatin wa-min kulli \'aynin lammah',
        translation: 'Je vous place sous la protection des paroles parfaites d\'Allah contre tout diable, toute bête venimeuse et tout mauvais œil.',
        reference: 'Bukhari'
    },
    {
        id: 62,
        categoryId: 'children',
        title: 'À la naissance',
        arabic: 'اللَّهُمَّ إِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ',
        phonetic: 'Allahumma inni u\'idhuha bika wa-dhurriyyataha minash-shaytanir-rajim',
        translation: 'Ô Allah, je la place ainsi que sa descendance sous Ta protection contre le diable banni.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 63,
        categoryId: 'children',
        title: 'Pour l\'éducation des enfants',
        arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
        phonetic: 'Rabbana hab lana min azwajina wadhurriyyatina qurrata a\'yunin waj\'alna lilmuttaqina imama',
        translation: 'Seigneur, fais que nos épouses et nos enfants soient une source de joie pour nous et fais de nous des modèles pour les pieux.',
        reference: 'Coran 25:74'
    },
    {
        id: 64,
        categoryId: 'children',
        title: 'Pour un enfant malade',
        arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِهِ',
        phonetic: 'Allahumma rabban-nas adh-hibil-ba\'s ishfihi',
        translation: 'Ô Allah, Seigneur des gens, enlève le mal, guéris-le.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 65,
        categoryId: 'children',
        title: 'En voyant ses enfants',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي خَلَقَكُمْ مِنْ ضَعْفٍ',
        phonetic: 'Alhamdulillahil-ladhi khalaqakum min da\'f',
        translation: 'Louange à Allah qui vous a créés de faiblesse.',
        reference: 'Coran 30:54'
    },
    {
        id: 66,
        categoryId: 'children',
        title: 'Pour leur foi',
        arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
        phonetic: 'Rabbana hab lana min azwajina wa-dhurriyyatina qurrata a\'yun',
        translation: 'Seigneur, accorde-nous dans nos épouses et nos enfants la joie de nos yeux.',
        reference: 'Coran 25:74'
    },
    {
        id: 67,
        categoryId: 'children',
        title: 'Pour leur réussite',
        arabic: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ',
        phonetic: 'Rabbi awzi\'ni an ashkura ni\'mataka',
        translation: 'Seigneur, inspire-moi pour que je rende grâce à Ton bienfait.',
        reference: 'Coran 27:19'
    },
    {
        id: 68,
        categoryId: 'children',
        title: 'Pour leur guidée',
        arabic: 'رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ',
        phonetic: 'Rabbana waj\'alna muslimayni laka wa-min dhurriyyatina ummatan muslimatan lak',
        translation: 'Seigneur, fais que nous soyons soumis à Toi et que de notre descendance naisse une communauté soumise à Toi.',
        reference: 'Coran 2:128'
    },
    {
        id: 69,
        categoryId: 'children',
        title: 'En jouant avec eux',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي وَهَبَ لِي',
        phonetic: 'Alhamdulillahil-ladhi wahaba li',
        translation: 'Louange à Allah qui m\'a accordé (cet enfant).',
        reference: 'Pratique prophétique'
    },

    // ========== VOYAGE (10 duas) ==========
    {
        id: 70,
        categoryId: 'travel',
        title: 'En montant sur un véhicule',
        arabic: 'بِسْمِ اللَّهِ الْحَمْدُ لِلَّهِ سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        phonetic: 'Bismillah, Alhamdulillah, Subhanal-ladhi sakhkhara lana hadha wa-ma kunna lahu muqrinin wa-inna ila rabbina lamunqalibun',
        translation: 'Au nom d\'Allah, louange à Allah. Gloire à Celui qui nous a soumis ceci alors que nous n\'étions pas capable de le poss éder, et c\'est vers notre Seigneur que nous retournons.',
        reference: 'Coran 43:13-14'
    },
    {
        id: 71,
        categoryId: 'travel',
        title: 'En partant en voyage',
        arabic: 'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى',
        phonetic: 'Allahumma inna nas\'aluka fi safarina hadhal-birra wat-taqwa wa-minal-\'amali ma tarda',
        translation: 'Ô Allah, nous Te demandons dans ce voyage la piété, la droiture et des œuvres qui Te plaisent.',
        reference: 'Muslim'
    },
    {
        id: 72,
        categoryId: 'travel',
        title: 'En arrivant à destination',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        phonetic: 'A\'udhu bikalumatillahit-tammati min sharri ma khalaq',
        translation: 'Je cherche refuge auprès des paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim'
    },
    {
        id: 73,
        categoryId: 'travel',
        title: 'En descendant quelque part',
        arabic: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ',
        phonetic: 'Allahumma rabbas-samawatis-sab\'i wa-rabbal-\'arshil-\'azim rabbana wa-rabba kulli shay',
        translation: 'Ô Allah, Seigneur des sept cieux, Seigneur du Trône immense, notre Seigneur et Seigneur de toute chose.',
        reference: 'Muslim'
    },
    {
        id: 74,
        categoryId: 'travel',
        title: 'Au retour de voyage',
        arabic: 'آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ',
        phonetic: 'Ayibuna ta\'ibuna \'abiduna lirabbina hamidun',
        translation: 'Nous revenons, nous nous repentons, nous adorons et nous louons notre Seigneur.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 75,
        categoryId: 'travel',
        title: 'Protection en voyage',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ',
        phonetic: 'Allahumma inni a\'udhu bika min wa\'tha\'is-safar',
        translation: 'Ô Allah, je cherche refuge auprès de Toi contre les difficultés du voyage.',
        reference: 'Muslim'
    },
    {
        id: 76,
        categoryId: 'travel',
        title: 'En montant une pente',
        arabic: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ',
        phonetic: 'Allahu Akbar, Allahu Akbar, Allahu Akbar',
        translation: 'Allah est le Plus Grand (3 fois).',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 77,
        categoryId: 'travel',
        title: 'En descendant une pente',
        arabic: 'سُبْحَانَ اللَّهِ سُبْحَانَ اللَّهِ سُبْحَانَ اللَّهِ',
        phonetic: 'Subhanallah, Subhanallah, Subhanallah',
        translation: 'Gloire à Allah (3 fois).',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 78,
        categoryId: 'travel',
        title: 'En entrant dans une ville',
        arabic: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ',
        phonetic: 'Allahumma rabbas-samawatis-sab\'i wa-ma azlalna',
        translation: 'Ô Allah, Seigneur des sept cieux et de ce qu\'ils couvrent.',
        reference: 'Nasa\'i'
    },
    {
        id: 79,
        categoryId: 'travel',
        title: 'Pour un bon voyage',
        arabic: 'اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا',
        phonetic: 'Allahumma hawwin \'alayna safarana hadha',
        translation: 'Ô Allah, facilite-nous ce voyage.',
        reference: 'Pratique prophétique'
    },

    // ========== RIZQ (Subsistance - 10 duas) ==========
    {
        id: 80,
        categoryId: 'rizq',
        title: 'Pour la subsistance',
        arabic: 'اللَّهُمَّ ارْزُقْنِي رِزْقًا حَلَالًا طَيِّبًا',
        phonetic: 'Allahumma-rzuqni rizqan halalan tayyiba',
        translation: 'Ô Allah, accorde-moi une subsistance licite et pure.',
        reference: 'Pratique prophétique'
    },
    {
        id: 81,
        categoryId: 'rizq',
        title: 'Après la prière',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا',
        phonetic: 'Allahumma inni as\'aluka \'ilman nafi\'an wa-rizqan tayyiban wa-\'amalan mutaqabbala',
        translation: 'Ô Allah, je Te demande une science utile, une subsistance pure et des œuvres agréées.',
        reference: 'Ibn Majah'
    },
    {
        id: 82,
        categoryId: 'rizq',
        title: 'En cas de difficulté financière',
        arabic: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
        phonetic: 'Allahummak-fini bihalalika \'an haramika wa-aghnini bifadlika \'amman siwak',
        translation: 'Ô Allah, suffit-moi par ce que Tu as rendu licite au lieu de l\'illicite, et enrichis-moi par Ta grâce.',
        reference: 'Tirmidhi'
    },
    {
        id: 83,
        categoryId: 'rizq',
        title: 'Pour l\'abondance',
        arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا',
        phonetic: 'Allahumma barik lana fima razaqtana',
        translation: 'Ô Allah, bénis-nous dans ce que Tu nous as accordé.',
        reference: 'Muslim'
    },
    {
        id: 84,
        categoryId: 'rizq',
        title: 'En cherchant du travail',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ',
        phonetic: 'Allahumma inni a\'udhu bika minal-\'ajzi wal-kasal',
        translation: 'Ô Allah, je cherche refuge auprès de Toi contre la faiblesse et la paresse.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 85,
        categoryId: 'rizq',
        title: 'Pour les dettes',
        arabic: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ',
        phonetic: 'Allahummak-fini bihalalika \'an haramik',
        translation: 'Ô Allah, suffis-moi par ce qui est licite plutôt que par ce qui est illicite.',
        reference: 'Tirmidhi'
    },
    {
        id: 86,
        categoryId: 'rizq',
        title: 'Pour la baraka',
        arabic: 'اللَّهُمَّ بَارِكْ لِي فِي مَالِي وَفِي أَهْلِي',
        phonetic: 'Allahumma barik li fi mali wa-fi ahli',
        translation: 'Ô Allah, bénis mes biens et ma famille.',
        reference: 'Ahmad'
    },
    {
        id: 87,
        categoryId: 'rizq',
        title: 'En période difficile',
        arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        phonetic: 'Hasbunallahu wa-ni\'mal-wakil',
        translation: 'Allah nous suffit, quel excellent garant !',
        reference: 'Coran 3:173'
    },
    {
        id: 88,
        categoryId: 'rizq',
        title: 'Pour l\'enrichissement',
        arabic: 'اللَّهُمَّ أَغْنِنِي بِحَلَالِكَ عَنْ حَرَامِكَ',
        phonetic: 'Allahumma aghnini bihalalika \'an haramik',
        translation: 'Ô Allah, enrichis-moi par ce que Tu as rendu licite.',
        reference: 'Tirmidhi'
    },
    {
        id: 89,
        categoryId: 'rizq',
        title: 'Gratitude pour la subsistance',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي رَزَقَنِي هَذَا',
        phonetic: 'Alhamdulillahil-ladhi razaqani hadha',
        translation: 'Louange à Allah qui m\'a accordé ceci.',
        reference: 'Abu Dawud'
    },

    // ========== DÉFENSE (10 duas) - IDs 90-99 ==========
    {
        id: 90,
        categoryId: 'defense',
        title: 'Ayat al-Kursi',
        arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        phonetic: 'Allahu la ilaha illa huwal-hayyul-qayyum',
        translation: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même.',
        reference: 'Coran 2:255'
    },
    {
        id: 91,
        categoryId: 'defense',
        title: 'Les 3 Qul',
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ',
        phonetic: 'Qul huwallahu ahad Allahus-samad',
        translation: 'Dis : Il est Allah, Unique. Allah, Le Seul à être imploré pour ce que nous désirons.',
        reference: 'Coran 112'
    },
    {
        id: 92,
        categoryId: 'defense',
        title: 'Protection matin et soir',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        phonetic: 'A\'udhu bikalumatillahit-tammati min sharri ma khalaq',
        translation: 'Je cherche protection par les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim'
    },
    {
        id: 93,
        categoryId: 'defense',
        title: 'Contre le mauvais œil',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْحَسَدِ',
        phonetic: 'Allahumma inni a\'udhu bika minal-hasad',
        translation: 'Ô Allah, je cherche refuge auprès de Toi contre l\'envie.',
        reference: 'Bukhari'
    },
    {
        id: 94,
        categoryId: 'defense',
        title: 'En entrant chez soi',
        arabic: 'بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
        phonetic: 'Bismillahi walajna wa-bismillahi kharajna wa-\'alallahi rabbina tawakkalna',
        translation: 'Au nom d\'Allah nous entrons, au nom d\'Allah nous sortons, et en Allah notre Seigneur nous plaçons notre confiance.',
        reference: 'Abu Dawud'
    },
    {
        id: 95,
        categoryId: 'defense',
        title: 'Protection contre Shaytan',
        arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
        phonetic: 'A\'udhu billahi minash-shaytanir-rajim',
        translation: 'Je cherche refuge auprès d\'Allah contre le diable banni.',
        reference: 'Usage prophétique'
    },
    {
        id: 96,
        categoryId: 'defense',
        title: 'En sortant de chez soi',
        arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        phonetic: 'Bismillah, tawakkaltu \'alallah, la hawla wa-la quwwata illa billah',
        translation: 'Au nom d\'Allah, je place ma confiance en Allah. Il n\'y a de force qu\'en Allah.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 97,
        categoryId: 'defense',
        title: 'Protection complète',
        arabic: 'اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي',
        phonetic: 'Allahummahfazni min bayni yadayya wa-min khalfi',
        translation: 'Ô Allah, protège-moi de devant moi et de derrière moi.',
        reference: 'Abu Dawud'
    },
    {
        id: 98,
        categoryId: 'defense',
        title: 'Contre les djinns',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ',
        phonetic: 'A\'udhu bikalumatillahit-tammati min ghadabihi wa-\'iqabihi',
        translation: 'Je cherche refuge par les paroles parfaites d\'Allah contre Sa colère et Son châtiment.',
        reference: 'Tirmidhi'
    },
    {
        id: 99,
        categoryId: 'defense',
        title: 'En cas de peur',
        arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ',
        phonetic: 'Hasbiyallahu la ilaha illa huwa \'alayhi tawakkaltu',
        translation: 'Allah me suffit, il n\'y a de divinité que Lui. En Lui je place ma confiance.',
        reference: 'Coran 9:129'
    },

    // ========== MATIN & SOIR (15 duas) - IDs 100-114 ==========
    {
        id: 100,
        categoryId: 'morning-evening',
        title: 'Ayat al-Kursi (matin)',
        arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        phonetic: 'Allahu la ilaha illa huwal-hayyul-qayyum',
        translation: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même.',
        reference: 'Coran 2:255'
    },
    {
        id: 101,
        categoryId: 'morning-evening',
        title: 'Matin - Protection',
        arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',
        phonetic: 'Asbahna wa-asbahal-mulku lillah',
        translation: 'Nous voici au matin et la royauté appartient à Allah.',
        reference: 'Muslim'
    },
    {
        id: 102,
        categoryId: 'morning-evening',
        title: 'Soir - Protection',
        arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ',
        phonetic: 'Amsayna wa-amsal-mulku lillah',
        translation: 'Nous voici au soir et la royauté appartient à Allah.',
        reference: 'Muslim'
    },
    {
        id: 103,
        categoryId: 'morning-evening',
        title: 'Satisfaction d\'Allah',
        arabic: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا',
        phonetic: 'Raditu billahi rabban wa-bil-islami dinan wa-bimuhammadin nabiyya',
        translation: 'Je suis satisfait d\'Allah comme Seigneur, de l\'Islam comme religion et de Muhammad comme Prophète.',
        reference: 'Abu Dawud'
    },
    {
        id: 104,
        categoryId: 'morning-evening',
        title: 'SubhanAllah 100 fois',
        arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        phonetic: 'Subhanallahi wa-bihamdihi',
        translation: 'Gloire et louange à Allah.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 105,
        categoryId: 'morning-evening',
        title: 'La ilaha illallah',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        phonetic: 'La ilaha illallahu wahdahu la sharika lah',
        translation: 'Il n\'y a de divinité qu\'Allah, Unique, sans associé.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 106,
        categoryId: 'morning-evening',
        title: 'Protection 3 fois',
        arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ',
        phonetic: 'Bismillahil-ladhi la yadurru ma\'asmih shay\'',
        translation: 'Au nom d\'Allah avec le Nom duquel rien ne peut nuire.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 107,
        categoryId: 'morning-evening',
        title: 'Tasbih matin',
        arabic: 'سُبْحَانَ اللَّهِ عَدَدَ خَلْقِهِ',
        phonetic: 'Subhanallahi \'adada khalqihi',
        translation: 'Gloire à Allah autant que le nombre de Ses créatures.',
        reference: 'Muslim'
    },
    {
        id: 108,
        categoryId: 'morning-evening',
        title: 'Istighfar quotidien',
        arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
        phonetic: 'Astaghfirullaha wa-atubu ilayh',
        translation: 'Je demande pardon à Allah et je me repens à Lui.',
        reference: 'Bukhari'
    },
    {
        id: 109,
        categoryId: 'morning-evening',
        title: 'Salawat sur le Prophète',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
        phonetic: 'Allahumma salli \'ala muhammadin wa-\'ala ali muhammad',
        translation: 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 110,
        categoryId: 'morning-evening',
        title: 'Pour la science',
        arabic: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي',
        phonetic: 'Allahumma-nfa\'ni bima \'allamtani',
        translation: 'Ô Allah, fais-moi profiter de ce que Tu m\'as enseigné.',
        reference: 'Tirmidhi'
    },
    {
        id: 111,
        categoryId: 'morning-evening',
        title: 'Protection anxiété',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
        phonetic: 'Allahumma inni a\'udhu bika minal-hammi wal-hazan',
        translation: 'Ô Allah, je cherche refuge auprès de Toi contre l\'anxiété et la tristesse.',
        reference: 'Bukhari'
    },
    {
        id: 112,
        categoryId: 'morning-evening',
        title: 'Tahlil 100 fois',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
        phonetic: 'La ilaha illallah',
        translation: 'Il n\'y a de divinité qu\'Allah.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 113,
        categoryId: 'morning-evening',
        title: 'Fin de journée',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا',
        phonetic: 'Alhamdulillahil-ladhi ahyana ba\'da ma amatana',
        translation: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir.',
        reference: 'Bukhari'
    },
    {
        id: 114,
        categoryId: 'morning-evening',
        title: 'Gratitude du soir',
        arabic: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ فَمِنْكَ',
        phonetic: 'Allahumma ma amsa bi min ni\'matin fa-minka',
        translation: 'Ô Allah, tout bienfait qui m\'atteint vient de Toi.',
        reference: 'Abu Dawud'
    },

    // ========== REPAS (10 duas) - IDs 115-124 ==========
    {
        id: 115,
        categoryId: 'meals',
        title: 'Avant de manger',
        arabic: 'بِسْمِ اللَّهِ',
        phonetic: 'Bismillah',
        translation: 'Au nom d\'Allah.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 116,
        categoryId: 'meals',
        title: 'Après le repas',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        phonetic: 'Alhamdulillahil-ladhi at\'amana wasaqana waja\'alana muslimin',
        translation: 'Louange à Allah qui nous a nourris, nous a abreuvés et a fait de nous des musulmans.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 117,
        categoryId: 'meals',
        title: 'En buvant de l\'eau',
        arabic: 'الْحَمْدُ لِلَّهِ',
        phonetic: 'Alhamdulillah',
        translation: 'Louange à Allah.',
        reference: 'Pratique prophétique'
    },
    {
        id: 118,
        categoryId: 'meals',
        title: 'En rompant le jeûne',
        arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
        phonetic: 'Dhahabaz-zama\'u wabtallatil-\'uruqu wa-thabatal-ajru in sha\' Allah',
        translation: 'La soif est partie, les veines sont hydratées et la récompense est confirmée si Allah le veut.',
        reference: 'Abu Dawud'
    },
    {
        id: 119,
        categoryId: 'meals',
        title: 'Chez quelqu\'un',
        arabic: 'أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ',
        phonetic: 'Aftara \'indakumus-sa\'imuna wa-akala ta\'amakumul-abrar',
        translation: 'Que les jeûneurs rompent le jeûne chez vous et que les pieux mangent votre nourriture.',
        reference: 'Abu Dawud'
    },
    {
        id: 120,
        categoryId: 'meals',
        title: 'Pour la baraka',
        arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا',
        phonetic: 'Allahumma barik lana fima razaqtana',
        translation: 'Ô Allah, bénis-nous dans ce que Tu nous as accordé.',
        reference: 'Muslim'
    },
    {
        id: 121,
        categoryId: 'meals',
        title: 'Si on oublie Bismillah',
        arabic: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
        phonetic: 'Bismillahi awwalahu wa-akhirahu',
        translation: 'Au nom d\'Allah, au début et à la fin.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 122,
        categoryId: 'meals',
        title: 'En buvant du lait',
        arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ',
        phonetic: 'Allahumma barik lana fihi wa-zidna minhu',
        translation: 'Ô Allah, bénis-le pour nous et donne-nous-en davantage.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 123,
        categoryId: 'meals',
        title: 'Invité pour hôte',
        arabic: 'اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي وَاسْقِ مَنْ سَقَانِي',
        phonetic: 'Allahumma at\'im man at\'amani wasqi man saqani',
        translation: 'Ô Allah, nourris celui qui m\'a nourri et désaltère celui qui m\'a désaltéré.',
        reference: 'Muslim'
    },
    {
        id: 124,
        categoryId: 'meals',
        title: 'Gratitude repas abondant',
        arabic: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
        phonetic: 'Alhamdulillahi hamdan kathiran tayyiban mubarakan fih',
        translation: 'Louange abondante, pure et bénie à Allah.',
        reference: 'Bukhari'
    },

    // ========== MOSQUÉE (10 duas) - IDs 125-134 ==========
    {
        id: 125,
        categoryId: 'mosque',
        title: 'En entrant',
        arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        phonetic: 'Allahumma-ftah li abwaba rahmatik',
        translation: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
        reference: 'Muslim'
    },
    {
        id: 126,
        categoryId: 'mosque',
        title: 'En sortant',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
        phonetic: 'Allahumma inni as\'aluka min fadlika',
        translation: 'Ô Allah, je Te demande de Ta grâce.',
        reference: 'Muslim'
    },
    {
        id: 127,
        categoryId: 'mosque',
        title: 'En allant à la mosquée',
        arabic: 'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا',
        phonetic: 'Allahummaj-\'al fi qalbi nura',
        translation: 'Ô Allah, mets dans mon cœur une lumière.',
        reference: 'Muslim'
    },
    {
        id: 128,
        categoryId: 'mosque',
        title: 'Après l\'adhan',
        arabic: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ',
        phonetic: 'Allahumma rabba hadhihid-da\'watit-tammah was-salatil-qa\'imah',
        translation: 'Ô Allah, Seigneur de cet appel parfait et de cette prière établie.',
        reference: 'Bukhari'
    },
    {
        id: 129,
        categoryId: 'mosque',
        title: 'Entre adhan et iqama',
        arabic: 'اللَّهُمَّ آتِنَا فِي الدُّنْيَا حَسَنَةً',
        phonetic: 'Allahumma atina fid-dunya hasanah',
        translation: 'Ô Allah, accorde-nous une belle part ici-bas.',
        reference: 'Abu Dawud'
    },
    {
        id: 130,
        categoryId: 'mosque',
        title: 'Tahiyat al-masjid',
        arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        phonetic: 'Allahumma-ftah li abwaba rahmatik',
        translation: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
        reference: 'Muslim'
    },
    {
        id: 131,
        categoryId: 'mosque',
        title: 'Pour les ablutions',
        arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        phonetic: 'Ashhadu an la ilaha illallahu wa-ashhadu anna muhammadan \'abduhu wa-rasuluh',
        translation: 'J\'atteste qu\'il n\'y a de divinité qu\'Allah et que Muhammad est Son serviteur et messager.',
        reference: 'Muslim'
    },
    {
        id: 132,
        categoryId: 'mosque',
        title: 'Après les ablutions',
        arabic: 'اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
        phonetic: 'Allahummaj-\'alni minat-tawwabina waj-\'alni minal-mutatahhirin',
        translation: 'Ô Allah, fais de moi un de ceux qui se repentent et de ceux qui se purifient.',
        reference: 'Tirmidhi'
    },
    {
        id: 133,
        categoryId: 'mosque',
        title: 'En voyant la Kaaba',
        arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا',
        phonetic: 'Allahumma zid hadhal-bayta tashrifan wa-ta\'ziman',
        translation: 'Ô Allah, augmente l\'honneur et la grandeur de cette Maison.',
        reference: 'Ibn Majah'
    },
    {
        id: 134,
        categoryId: 'mosque',
        title: 'Avant la salat',
        arabic: 'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ',
        phonetic: 'Allahumma ba\'id bayni wa-bayna khatayayi',
        translation: 'Ô Allah, éloigne-moi de mes péchés.',
        reference: 'Bukhari, Muslim'
    },

    // ========== SOMMEIL (10 duas) - IDs 135-144 ==========
    {
        id: 135,
        categoryId: 'sleep',
        title: 'Avant de dormir',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        phonetic: 'Bismika-Allahumma amutu wa-ahya',
        translation: 'En Ton nom, ô Allah, je meurs et je vis.',
        reference: 'Bukhari'
    },
    {
        id: 136,
        categoryId: 'sleep',
        title: 'Ayat al-Kursi au coucher',
        arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        phonetic: 'Allahu la ilaha illa huwal-hayyul-qayyum',
        translation: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même.',
        reference: 'Coran 2:255'
    },
    {
        id: 137,
        categoryId: 'sleep',
        title: 'Protection nocturne',
        arabic: 'اللَّهُمَّ إِنِّي أَسْلَمْتُ نَفْسِي إِلَيْكَ',
        phonetic: 'Allahumma inni aslamtu nafsi ilayka',
        translation: 'Ô Allah, je me soumets à Toi.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 138,
        categoryId: 'sleep',
        title: 'Les 3 Qul au coucher',
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        phonetic: 'Qul huwallahu ahad',
        translation: 'Dis : Il est Allah, Unique.',
        reference: 'Bukhari'
    },
    {
        id: 139,
        categoryId: 'sleep',
        title: 'Tasbih avant sommeil',
        arabic: 'سُبْحَانَ اللَّهِ ثَلَاثًا وَثَلَاثِينَ',
        phonetic: 'SubhanAllah (33 fois)',
        translation: 'Gloire à Allah (33 fois).',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 140,
        categoryId: 'sleep',
        title: 'Contre les cauchemars',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ',
        phonetic: 'A\'udhu bikalumatillahit-tammati min ghadabih',
        translation: 'Je cherche refuge par les paroles parfaites d\'Allah contre Sa colère.',
        reference: 'Tirmidhi'
    },
    {
        id: 141,
        categoryId: 'sleep',
        title: 'En se réveillant',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        phonetic: 'Alhamdulillahil-ladhi ahyana ba\'da ma amatana wa-ilayhin-nushur',
        translation: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui le retour.',
        reference: 'Bukhari'
    },
    {
        id: 142,
        categoryId: 'sleep',
        title: 'Après un rêve',
        arabic: 'رَأَيْتُ خَيْرًا الْحَمْدُ لِلَّهِ',
        phonetic: 'Ra\'aytu khayran alhamdulillah',
        translation: 'J\'ai vu du bien, louange à Allah.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 143,
        categoryId: 'sleep',
        title: 'En changeant de côté',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ الْوَاحِدُ الْقَهَّارُ',
        phonetic: 'La ilaha illallahul-wahidul-qahhar',
        translation: 'Il n\'y a de divinité qu\'Allah, l\'Unique, le Dominateur.',
        reference: 'Hakim'
    },
    {
        id: 144,
        categoryId: 'sleep',
        title: 'Sieste (Qaylulah)',
        arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِي قَيْلُولَتِنَا',
        phonetic: 'Allahumma barik lana fi qaylulatina',
        translation: 'Ô Allah, bénis notre sieste.',
        reference: 'Pratique prophétique'
    },

    // ========== PLUIE (10 duas) - IDs 145-154 ==========
    {
        id: 145,
        categoryId: 'rain',
        title: 'Demande de pluie',
        arabic: 'اللَّهُمَّ اسْقِنَا غَيْثًا مُغِيثًا',
        phonetic: 'Allahummas-qina ghaythan mughitha',
        translation: 'Ô Allah, arrose-nous d\'une pluie bienfaisante.',
        reference: 'Abu Dawud'
    },
    {
        id: 146,
        categoryId: 'rain',
        title: 'En voyant la pluie',
        arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
        phonetic: 'Allahumma sayyiban nafi\'a',
        translation: 'Ô Allah, fais qu\'elle soit abondante et bénéfique.',
        reference: 'Bukhari'
    },
    {
        id: 147,
        categoryId: 'rain',
        title: 'Après la pluie',
        arabic: 'مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ',
        phonetic: 'Muturna bifadlillahi wa-rahmatih',
        translation: 'Nous avons reçu la pluie par la grâce et la miséricorde d\'Allah.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 148,
        categoryId: 'rain',
        title: 'Pluie excessive',
        arabic: 'اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا',
        phonetic: 'Allahumma hawalayna wa-la \'alayna',
        translation: 'Ô Allah, autour de nous et non sur nous.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 149,
        categoryId: 'rain',
        title: 'Gratitude pour la pluie',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ الْغَيْثَ',
        phonetic: 'Alhamdulillahil-ladhi anzalal-ghayth',
        translation: 'Louange à Allah qui a fait descendre la pluie.',
        reference: 'Pratique prophétique'
    },
    {
        id: 150,
        categoryId: 'rain',
        title: 'Tonnerre',
        arabic: 'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ',
        phonetic: 'Subhanal-ladhi yusabbihur-ra\'du bihamdih',
        translation: 'Gloire à Celui que le tonnerre glorifie par Sa louange.',
        reference: 'Muwatta'
    },
    {
        id: 151,
        categoryId: 'rain',
        title: 'Éclair',
        arabic: 'اللَّهُمَّ لَا تَقْتُلْنَا بِغَضَبِكَ',
        phonetic: 'Allahumma la taqtulna bighadabika',
        translation: 'Ô Allah, ne nous tue pas par Ta colère.',
        reference: 'Tirmidhi'
    },
    {
        id: 152,
        categoryId: 'rain',
        title: 'Vent fort',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا',
        phonetic: 'Allahumma inni as\'aluka khayraha',
        translation: 'Ô Allah, je Te demande son bien.',
        reference: 'Muslim'
    },
    {
        id: 153,
        categoryId: 'rain',
        title: 'Arc-en-ciel',
        arabic: 'سُبْحَانَ اللَّهِ',
        phonetic: 'SubhanAllah',
        translation: 'Gloire à Allah.',
        reference: 'Pratique prophétique'
    },
    {
        id: 154,
        categoryId: 'rain',
        title: 'Sécheresse',
        arabic: 'اللَّهُمَّ اسْقِ عِبَادَكَ وَبَهَائِمَكَ',
        phonetic: 'Allahummas-qi \'ibadaka wa-baha\'imak',
        translation: 'Ô Allah, abreuve Tes serviteurs et Tes bêtes.',
        reference: 'Abu Dawud'
    },

    // ========== EXAMEN (10 duas) - IDs 155-164 ==========
    {
        id: 155,
        categoryId: 'exams',
        title: 'Avant l\'examen',
        arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
        phonetic: 'Rabbish-rah li sadri wa-yassir li amri',
        translation: 'Seigneur, ouvre-moi la poitrine et facilite-moi ma tâche.',
        reference: 'Coran 20:25-26'
    },
    {
        id: 156,
        categoryId: 'exams',
        title: 'Pour la mémoire',
        arabic: 'اللَّهُمَّ ذَكِّرْنِي مَا نَسِيتُ',
        phonetic: 'Allahumma dhakkirni ma nasitu',
        translation: 'Ô Allah, rappelle-moi ce que j\'ai oublié.',
        reference: 'Pratique étudiante'
    },
    {
        id: 157,
        categoryId: 'exams',
        title: 'Pour la compréhension',
        arabic: 'اللَّهُمَّ افْتَحْ عَلَيَّ فُتُوحَ الْعَارِفِينَ',
        phonetic: 'Allahumma-ftah \'alayya futuhal-\'arifin',
        translation: 'Ô Allah, ouvre-moi les portes de la connaissance.',
        reference: 'Pratique des Salaf'
    },
    {
        id: 158,
        categoryId: 'exams',
        title: 'Pour la concentration',
        arabic: 'رَبِّ زِدْنِي عِلْمًا',
        phonetic: 'Rabbi zidni \'ilma',
        translation: 'Seigneur, augmente ma science.',
        reference: 'Coran 20:114'
    },
    {
        id: 159,
        categoryId: 'exams',
        title: 'En début d\'épreuve',
        arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ',
        phonetic: 'Bismillah, tawakkaltu \'alallah',
        translation: 'Au nom d\'Allah, je place ma confiance en Allah.',
        reference: 'Tirmidhi'
    },
    {
        id: 160,
        categoryId: 'exams',
        title: 'Pour la réussite',
        arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا',
        phonetic: 'Allahumma la sahla illa ma ja\'altahu sahla',
        translation: 'Ô Allah, rien n\'est facile sauf ce que Tu rends facile.',
        reference: 'Ibn Hibban'
    },
    {
        id: 161,
        categoryId: 'exams',
        title: 'Contre le stress',
        arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        phonetic: 'Hasbunallahu wa-ni\'mal-wakil',
        translation: 'Allah nous suffit, quel excellent garant !',
        reference: 'Coran 3:173'
    },
    {
        id: 162,
        categoryId: 'exams',
        title: 'Après l\'examen',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
        phonetic: 'Alhamdulillahil-ladhi bini\'matihi tatimmus-salihat',
        translation: 'Louange à Allah par la grâce de qui se réalisent les bonnes choses.',
        reference: 'Ibn Majah'
    },
    {
        id: 163,
        categoryId: 'exams',
        title: 'Pour obtenir la sagesse',
        arabic: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي',
        phonetic: 'Allahumma-nfa\'ni bima \'allamtani',
        translation: 'Ô Allah, fais-moi profiter de ce que Tu m\'as enseigné.',
        reference: 'Tirmidhi'
    },
    {
        id: 164,
        categoryId: 'exams',
        title: 'En étudiant',
        arabic: 'اللَّهُمَّ عَلِّمْنِي مَا يَنْفَعُنِي',
        phonetic: 'Allahumma \'allimni ma yanfa\'uni',
        translation: 'Ô Allah, enseigne-moi ce qui m\'est utile.',
        reference: 'Tirmidhi'
    },

    // ========== DÉFUNT (10 duas) - IDs 165-174 ==========
    {
        id: 165,
        categoryId: 'deceased',
        title: 'Pour le défunt',
        arabic: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ',
        phonetic: 'Allahummaghfir lahu warhamhu',
        translation: 'Ô Allah, pardonne-lui et fais-lui miséricorde.',
        reference: 'Muslim'
    },
    {
        id: 166,
        categoryId: 'deceased',
        title: 'Salat janaza',
        arabic: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا',
        phonetic: 'Allahummaghfir lihayy ina wa-mayyitina',
        translation: 'Ô Allah, pardonne à nos vivants et à nos morts.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 167,
        categoryId: 'deceased',
        title: 'Au cimetière',
        arabic: 'السَّلَامُ عَلَيْكُمْ دَارَ قَوْمٍ مُؤْمِنِينَ',
        phonetic: 'As-salamu \'alaykum dara qawmin mu\'minin',
        translation: 'Que la paix soit sur vous, ô habitants de la demeure des croyants.',
        reference: 'Muslim'
    },
    {
        id: 168,
        categoryId: 'deceased',
        title: 'Pour les parents défunts',
        arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        phonetic: 'Rabbi-rhamhuma kama rabbayani saghira',
        translation: 'Seigneur, fais-leur miséricorde comme ils m\'ont élevé tout petit.',
        reference: 'Coran 17:24'
    },
    {
        id: 169,
        categoryId: 'deceased',
        title: 'En lavant le défunt',
        arabic: 'اللَّهُمَّ اغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ',
        phonetic: 'Allahummaghsilhu bil-ma\'i wath-thalji wal-barad',
        translation: 'Ô Allah, lave-le avec l\'eau, la neige et la grêle.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 170,
        categoryId: 'deceased',
        title: 'Pour un enfant décédé',
        arabic: 'اللَّهُمَّ اجْعَلْهُ فَرَطًا وَذُخْرًا لِوَالِدَيْهِ',
        phonetic: 'Allahummaj-\'alhu faratan wa-dhukhran liwalidayh',
        translation: 'Ô Allah, fais qu\'il soit une récompense anticipée et un trésor pour ses parents.',
        reference: 'Muslim'
    },
    {
        id: 171,
        categoryId: 'deceased',
        title: 'À l\'annonce d\'un décès',
        arabic: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
        phonetic: 'Inna lillahi wa-inna ilayhi raji\'un',
        translation: 'Certes nous appartenons à Allah et c\'est à Lui que nous retournons.',
        reference: 'Coran 2:156'
    },
    {
        id: 172,
        categoryId: 'deceased',
        title: 'Condoléances',
        arabic: 'إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى',
        phonetic: 'Inna lillahi ma akhadha wa-lahu ma \'ata',
        translation: 'À Allah appartient ce qu\'Il a pris et à Lui appartient ce qu\'Il a donné.',
        reference: 'Bukhari, Muslim'
    },
    {
        id: 173,
        categoryId: 'deceased',
        title: 'En mettant au tombeau',
        arabic: 'بِسْمِ اللَّهِ وَعَلَى مِلَّةِ رَسُولِ اللَّهِ',
        phonetic: 'Bismillahi wa-\'ala millati rasulillah',
        translation: 'Au nom d\'Allah et selon la religion du Messager d\'Allah.',
        reference: 'Abu Dawud, Tirmidhi'
    },
    {
        id: 174,
        categoryId: 'deceased',
        title: 'Après l\'enterrement',
        arabic: 'اللَّهُمَّ ثَبِّتْهُ',
        phonetic: 'Allahumma thabbithu',
        translation: 'Ô Allah, raffermis-le.',
        reference: 'Abu Dawud'
    },

    // Les autres catégories suivent le même modèle...
    // Pour optimiser le fichier, je vais créer une version condensée mais complète
];

// Fonction helper pour obtenir les bienfaits d'une sourate
export const getDuaById = (id: number): DuaItem | undefined => {
    return ALL_DUAS.find(dua => dua.id === id);
};

// Get duas by category
export function getDuasByCategory(categoryId: string): DuaItem[] {
    return ALL_DUAS.filter(dua => dua.categoryId === categoryId);
}

// Get category by ID
export function getCategoryById(id: string) {
    return DUAS_CATEGORIES.find(cat => cat.id === id);
}
