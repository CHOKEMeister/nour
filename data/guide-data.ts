
// data/guide-data.ts
import { AblutionStep, SalatStep, SalatPillar, FaqCategory } from '../types.ts';

export const WUDU_STEPS: AblutionStep[] = [
    {
        id: 1,
        title: "Intention (Niyyah)",
        repetition: "1×",
        description: "L'intention de se purifier pour la prière se fait dans le cœur.",
        icon: "fa-solid fa-brain",
        details: {
            text: "Formulez dans votre cœur l'intention d'accomplir les ablutions (Wudu) pour vous purifier en vue de la prière ou d'un autre acte d'adoration.",
            note: "L'intention ne se prononce pas à voix haute."
        },
        checklist: ["Avoir l'intention sincère de faire le Wudu pour Allah."]
    },
    {
        id: 2,
        title: "Dire 'Bismillah'",
        repetition: "1×",
        description: "Commencez en invoquant le nom d'Allah.",
        icon: "fa-solid fa-comment-dots",
        details: {
            text: "Avant de commencer, dites :",
            audio: {
                arabic: "بِسْمِ اللهِ",
                transliteration: "Bismillah",
                src: "https://islamicstudies.info/quran/sounds/bismillah.mp3"
            }
        },
        tip: "Prendre l'habitude de dire Bismillah avant toute action importante."
    },
    {
        id: 3,
        title: "Laver les mains",
        repetition: "3×",
        description: "Lavez-vous les mains jusqu'aux poignets, en commençant par la droite.",
        icon: "fa-solid fa-hands-bubbles",
        commonError: "N'oubliez pas de frotter entre les doigts et l'arrière des mains.",
        checklist: [
            "Laver la main droite jusqu'au poignet (3x)",
            "Laver la main gauche jusqu'au poignet (3x)",
            "Passer entre chaque doigt."
        ]
    },
    {
        id: 4,
        title: "Rincer la bouche",
        repetition: "3×",
        description: "Prenez de l'eau dans votre main droite et rincez-vous la bouche.",
        icon: "fa-solid fa-hand-holding-droplet",
        tip: "Gargarisez légèrement pour bien nettoyer toute la cavité buccale.",
        checklist: ["Rincer la bouche 3 fois."]
    },
    {
        id: 5,
        title: "Rincer le nez",
        repetition: "3×",
        description: "Inspirez de l'eau par le nez avec la main droite, puis expulsez-la avec la main gauche.",
        icon: "fa-solid fa-wind",
        commonError: "Ne pas aspirer l'eau trop fort pour éviter l'inconfort.",
        tip: "Utilisez la main gauche pour vous moucher afin de bien expulser l'eau.",
        checklist: [
            "Inspirer de l'eau dans le nez (3x)",
            "Expulser l'eau du nez (3x)"
        ]
    },
    {
        id: 6,
        title: "Laver le visage",
        repetition: "3×",
        description: "Lavez votre visage du front jusqu'au menton et d'une oreille à l'autre.",
        icon: "fa-solid fa-face-smile",
        commonError: "Assurez-vous que l'eau atteigne la naissance des cheveux et le dessous du menton.",
        checklist: [
            "Laver tout le visage, y compris les zones souvent oubliées.",
            "Passer les doigts dans la barbe si elle est épaisse."
        ]
    },
    {
        id: 7,
        title: "Laver les avant-bras",
        repetition: "3×",
        description: "Lavez votre bras droit, puis le gauche, du bout des doigts jusqu'au coude inclus.",
        icon: "fa-solid fa-hand-pointer",
        commonError: "Le coude doit être complètement lavé. Beaucoup s'arrêtent juste avant.",
        checklist: [
            "Laver l'avant-bras droit jusqu'au coude (3x)",
            "Laver l'avant-bras gauche jusqu'au coude (3x)"
        ]
    },
    {
        id: 8,
        title: "Essuyer la tête",
        repetition: "1×",
        description: "Avec les mains mouillées, essuyez votre tête de l'avant vers l'arrière, puis revenez.",
        icon: "fa-solid fa-head-side-virus",
        tip: "Un seul passage suffit. Il n'est pas nécessaire de laver les cheveux, juste de les essuyer.",
        checklist: ["Essuyer toute la tête une seule fois."]
    },
    {
        id: 9,
        title: "Essuyer les oreilles",
        repetition: "1×",
        description: "Nettoyez l'intérieur de vos oreilles avec vos index et l'extérieur avec vos pouces.",
        icon: "fa-solid fa-ear-listen",
        details: {
            text: "Utilisez l'eau restante de l'essuyage de la tête, sans en reprendre."
        },
        checklist: [
            "Nettoyer l'intérieur de l'oreille droite et gauche.",
            "Nettoyer l'extérieur de l'oreille droite et gauche."
        ]
    },
    {
        id: 10,
        title: "Laver les pieds",
        repetition: "3×",
        description: "Lavez votre pied droit, puis le gauche, jusqu'aux chevilles incluses.",
        icon: "fa-solid fa-shoe-prints",
        commonError: "N'oubliez pas de bien frotter entre les orteils et le talon.",
        tip: "Si vous portez des chaussettes en cuir (khuff) et avez fait les ablutions avant de les mettre, il est possible de simplement les essuyer (Masah).",
        checklist: [
            "Laver le pied droit jusqu'à la cheville (3x)",
            "Laver le pied gauche jusqu'à la cheville (3x)",
            "Passer entre chaque orteil."
        ]
    },
    {
        id: 11,
        title: "Dua de fin",
        repetition: "1×",
        description: "Terminez vos ablutions en récitant l'invocation finale.",
        icon: "fa-solid fa-hands-praying",
        details: {
            text: "Levez l'index vers le ciel et récitez :",
            audio: {
                arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
                transliteration: "Ash-hadu an lā ilāha illā Allāh, waḥdahu lā sharīka lah, wa ash-hadu anna Muḥammadan ‘abduhu wa rasūluh.",
                src: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fdua_wudu_end.mp3?alt=media"
            }
        },
        tip: "Ajoutez : 'Allahumma j'alni mina-t-tawwabina waj'alni mina-l-mutatahhirin' (Ô Allah, place-moi parmi ceux qui se repentent et ceux qui se purifient)."
    }
];

export const SALAT_STEPS: SalatStep[] = [
    {
        id: 1,
        title: "Takbir d'Ouverture",
        position: "Debout (Qiyam)",
        icon: "fa-solid fa-hands",
        illustrationUrl: "https://i.imgur.com/5b3Gq1L.png",
        gesture: "Levez les mains au niveau des épaules ou des oreilles, paumes vers l'avant, en disant 'Allahu Akbar'.",
        postureNotes: ["Tenez-vous droit, face à la Qibla.", "Vos pieds doivent être écartés de la largeur des épaules.", "Le regard est dirigé vers le lieu de prosternation."],
        commonError: "Ne pas lever les mains assez haut ou les lever après avoir prononcé le Takbir.",
        recitations: [
            { title: "Takbirat Al-Ihram", isObligatory: true, arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allahu Akbar", translation: "Allah est le Plus Grand.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fallahu_akbar.mp3?alt=media" }
        ]
    },
    {
        id: 2,
        title: "Récitation Debout",
        position: "Debout (Qiyam)",
        icon: "fa-solid fa-book-open",
        illustrationUrl: "https://i.imgur.com/Z4G1g6Y.png",
        postureNotes: ["Placez votre main droite sur votre main gauche, sur la poitrine.", "Gardez le regard baissé vers le lieu de prosternation.", "Restez concentré et humble."],
        recitations: [
            { title: "Dua d'ouverture (Optionnel)", arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ", transliteration: "Subḥānaka Allāhumma wa biḥamdika, wa tabāraka ismuka, wa ta'ālā jadduka, wa lā ilāha ghayruk.", translation: "Gloire et louange à Toi, Ô Allah. Que Ton nom soit béni et Ta majesté exaltée. Il n'y a de divinité digne d'adoration que Toi.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fdua_opening.mp3?alt=media" },
            { title: "Al-Fatiha", isObligatory: true, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ...", transliteration: "Bismi Allahi...", translation: "Au nom d'Allah... (Sourate complète)", source: "Coran 1:1-7", audioSrc: "https://everyayah.com/data/Alafasy_128kbps/001_Fatiha.mp3" },
            { title: "Sourate Additionnelle (Recommandé)", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ...", transliteration: "Qul huwa Allahu ahad...", translation: "Dis: 'Il est Allah, l'Unique'... (Ex: Al-Ikhlas)", source: "Coran 112:1-4", audioSrc: "https://everyayah.com/data/Alafasy_128kbps/112_Ikhlas.mp3" }
        ]
    },
    {
        id: 3,
        title: "Inclinaison (Ruku)",
        position: "Incliné",
        icon: "fa-solid fa-person-praying",
        illustrationUrl: "https://i.imgur.com/1fI1sS3.png",
        gesture: "Dites 'Allahu Akbar' en vous inclinant.",
        postureNotes: ["Le dos doit être droit, parallèle au sol.", "Les mains doivent agripper les genoux.", "Le regard est fixé sur le lieu de prosternation."],
        commonError: "Courber le dos ou ne pas s'incliner suffisamment.",
        recitations: [
            { title: "Pendant l'inclinaison", isObligatory: true, repetition: "3× ou plus", arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", transliteration: "Subḥāna Rabbī-al 'Aẓīm", translation: "Gloire à mon Seigneur, le Très Grand.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fsubhana_rabbiyal_adhim.mp3?alt=media" }
        ]
    },
    {
        id: 4,
        title: "Redressement",
        position: "Debout",
        icon: "fa-solid fa-arrow-up-from-bracket",
        illustrationUrl: "https://i.imgur.com/Z4G1g6Y.png",
        gesture: "Relevez-vous du Ruku en revenant à la position debout.",
        recitations: [
            { title: "En se relevant", isObligatory: true, arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ", transliteration: "Sami'Allāhu liman ḥamidah", translation: "Allah entend celui qui Le loue.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fsamiallah.mp3?alt=media" },
            { title: "Une fois debout", isObligatory: true, arabic: "رَبَّنَا وَلَكَ الْحَمْدُ", transliteration: "Rabbanā wa laka-l ḥamd", translation: "Ô notre Seigneur, à Toi la louange.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Frabbana_lakal_hamd.mp3?alt=media" }
        ]
    },
    {
        id: 5,
        title: "Prosternation (Sujud)",
        position: "Prosterné",
        icon: "fa-solid fa-person-falling-burst",
        illustrationUrl: "https://i.imgur.com/pYVjI0X.png",
        gesture: "Dites 'Allahu Akbar' en descendant en prosternation.",
        postureNotes: ["7 points de contact avec le sol : le front et le nez, les deux paumes, les deux genoux, et les orteils des deux pieds.", "Les bras ne doivent pas toucher le sol.", "Les pieds doivent être joints et les orteils pointés vers la Qibla."],
        commonError: "Lever les pieds du sol ou ne pas poser le nez.",
        recitations: [
            { title: "Pendant la prosternation", isObligatory: true, repetition: "3× ou plus", arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى", transliteration: "Subḥāna Rabbī-al 'A'lā", translation: "Gloire à mon Seigneur, le Très-Haut.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fsubhana_rabbiyal_ala.mp3?alt=media" }
        ]
    },
    {
        id: 6,
        title: "Position Assise (Jalsa)",
        position: "Assis",
        icon: "fa-solid fa-chair",
        illustrationUrl: "https://i.imgur.com/5DwrL7K.png",
        gesture: "Dites 'Allahu Akbar' en vous relevant de la prosternation pour vous asseoir.",
        postureNotes: ["Asseyez-vous sur votre pied gauche, le pied droit étant redressé avec les orteils pointant vers la Qibla.", "Posez les mains sur vos genoux."],
        recitations: [
            { title: "Entre les deux prosternations", repetition: "1× ou plus", arabic: "رَبِّ اغْفِرْ لِي", transliteration: "Rabbighfir lī", translation: "Ô Seigneur, pardonne-moi.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Frabbighfir_li.mp3?alt=media" }
        ]
    },
    {
        id: 7,
        title: "Deuxième Prosternation",
        position: "Prosterné",
        icon: "fa-solid fa-person-falling-burst",
        illustrationUrl: "https://i.imgur.com/pYVjI0X.png",
        tip: "Ceci conclut la première Rak'ah. Pour la deuxième Rak'ah, relevez-vous en disant 'Allahu Akbar' et recommencez à partir de l'étape 2 (Récitation Debout).",
        gesture: "Dites 'Allahu Akbar' et effectuez une deuxième prosternation identique à la première.",
        recitations: [
            { title: "Pendant la prosternation", isObligatory: true, repetition: "3× ou plus", arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى", transliteration: "Subḥāna Rabbī-al 'A'lā", translation: "Gloire à mon Seigneur, le Très-Haut.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Fsubhana_rabbiyal_ala.mp3?alt=media" }
        ]
    },
    {
        id: 8,
        title: "Tashahhud",
        position: "Assis",
        icon: "fa-solid fa-fingerprint",
        illustrationUrl: "https://i.imgur.com/vGk4SjE.png",
        postureNotes: ["Après la deuxième Rak'ah (et la dernière), asseyez-vous dans la même position que la Jalsa.", "Levez l'index de la main droite en récitant."],
        commonError: "Bouger l'index de manière excessive. Un léger mouvement ou le maintenir fixe sont deux opinions valides.",
        recitations: [
            { title: "At-Tahiyyat", isObligatory: true, arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", transliteration: "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt, as-salāmu 'alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh, as-salāmu 'alaynā wa 'alā 'ibādillāhiṣ-ṣāliḥīn, ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan 'abduhu wa rasūluh.", translation: "Les salutations, les prières et les bonnes œuvres sont pour Allah. Que la paix soit sur toi, ô Prophète, ainsi que la miséricorde d'Allah et Ses bénédictions. Que la paix soit sur nous et sur les serviteurs vertueux d'Allah. J'atteste qu'il n'y a de divinité digne d'adoration qu'Allah, et j'atteste que Muhammad est Son serviteur et Son messager.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Ftashahhud.mp3?alt=media" }
        ]
    },
    {
        id: 9,
        title: "Salutations Finales (Taslim)",
        position: "Assis",
        icon: "fa-solid fa-hands-praying",
        illustrationUrl: "https://i.imgur.com/nJWHbYm.png",
        gesture: "Tournez la tête vers la droite puis vers la gauche pour conclure la prière.",
        tip: "En saluant, vous adressez la paix aux anges et aux musulmans à vos côtés.",
        recitations: [
            { title: "Salutation à droite", isObligatory: true, arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", transliteration: "As-salāmu 'alaykum wa raḥmatullāh", translation: "Que la paix et la miséricorde d'Allah soient sur vous.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Ftaslim.mp3?alt=media" },
            { title: "Salutation à gauche", isObligatory: true, arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", transliteration: "As-salāmu 'alaykum wa raḥmatullāh", translation: "Que la paix et la miséricorde d'Allah soient sur vous.", audioSrc: "https://firebasestorage.googleapis.com/v0/b/salahsync.appspot.com/o/audio%2Ftaslim.mp3?alt=media" }
        ]
    }
];

export const SALAT_PILLARS: SalatPillar[] = [
    { id: 1, title: "Qiyam (La position debout)", description: "Se tenir debout pendant les prières obligatoires, si l'on en est physiquement capable.", importance: 'Obligatoire', whatIfForgotten: "Si la capacité physique est présente mais que le pilier est omis, la Rak'ah est invalide et doit être refaite." },
    { id: 2, title: "Takbirat Al-Ihram (Le Takbir d'ouverture)", description: "Prononcer 'Allahu Akbar' pour commencer la prière. La prière n'est pas valide sans cela.", importance: 'Obligatoire', whatIfForgotten: "Si omis, la prière n'a pas commencé. Il faut le prononcer pour entrer en prière." },
    { id: 3, title: "Lecture de la sourate Al-Fatiha", description: "Réciter la sourate Al-Fatiha dans chaque Rak'ah.", importance: 'Obligatoire', whatIfForgotten: "Si on s'en souvient avant le Ruku, on la récite. Si on s'en souvient après, la Rak'ah est invalide et doit être remplacée par une autre Rak'ah." },
    { id: 4, title: "Ruku (L'inclinaison)", description: "S'incliner jusqu'à ce que le dos soit à l'horizontale et que les mains touchent les genoux.", importance: 'Obligatoire', whatIfForgotten: "Si omis, il faut revenir à la position debout puis effectuer le Ruku. Si on s'en souvient dans la Rak'ah suivante, la Rak'ah précédente est annulée." },
    { id: 5, title: "Se redresser du Ruku", description: "Revenir à la position debout complète après l'inclinaison.", importance: 'Obligatoire', whatIfForgotten: "Si omis volontairement, la prière est invalide. Si par oubli, il faut y revenir dès qu'on s'en souvient et continuer à partir de là." },
    { id: 6, title: "Sujud (La prosternation)", description: "Effectuer deux prosternations dans chaque Rak'ah, en posant 7 parties du corps au sol.", importance: 'Obligatoire', whatIfForgotten: "Si une prosternation est manquée, on doit la compléter dès qu'on s'en souvient, sauf si on a atteint la même position dans la Rak'ah suivante." },
    { id: 7, title: "Jalsa (S'asseoir entre les deux prosternations)", description: "Marquer une pause assise entre les deux prosternations.", importance: 'Obligatoire', whatIfForgotten: "Si omis, il faut y revenir, s'asseoir calmement, puis effectuer la deuxième prosternation." },
    { id: 8, title: "La dernière position assise", description: "S'asseoir pour la récitation du Tashahhud final.", importance: 'Obligatoire', whatIfForgotten: "Si on se lève par erreur, il faut se rasseoir dès qu'on s'en souvient, tant qu'on n'a pas commencé la Rak'ah suivante." },
    { id: 9, title: "Tashahhud final", description: "Réciter le témoignage de foi (At-Tahiyyat) dans la dernière position assise.", importance: 'Obligatoire', whatIfForgotten: "Si omis, on doit effectuer les prosternations de la distraction (Sujud As-Sahw) avant le Taslim." },
    { id: 10, title: "Salat 'ala An-Nabi dans le Tashahhud final", description: "Envoyer les prières sur le Prophète ﷺ après le Tashahhud.", importance: 'Obligatoire', whatIfForgotten: "Si omis, on doit effectuer les prosternations de la distraction (Sujud As-Sahw) avant le Taslim." },
    { id: 11, title: "Taslim (Les salutations finales)", description: "Terminer la prière en disant 'Assalamu alaikum wa rahmatullah' à droite, et selon la plupart des écoles, à gauche aussi.", importance: 'Obligatoire', whatIfForgotten: "Si omis, la prière n'est pas terminée. Il faut revenir à la position assise et les prononcer." },
    { id: 12, title: "Respecter l'ordre des piliers", description: "Effectuer tous les piliers dans l'ordre prescrit.", importance: 'Obligatoire', whatIfForgotten: "Inverser volontairement l'ordre invalide la prière. Si par oubli, on doit revenir à l'étape manquée et refaire tout ce qui suit." },
    { id: 13, title: "Tuma'nina (La quiétude)", description: "Observer un moment de calme dans chaque position (inclinaison, prosternation, etc.).", importance: 'Obligatoire', whatIfForgotten: "Accomplir la prière trop rapidement sans marquer de pause dans chaque position invalide la prière." },
];

export const FAQ_DATA: FaqCategory[] = [
    {
        title: "Ablutions (Wudu)",
        icon: "fa-solid fa-hands-bubbles",
        questions: [
            { question: "J'ai oublié une étape, dois-je recommencer ?", answer: "Si vous avez oublié de laver un membre obligatoire et que vous vous en souvenez peu de temps après, lavez simplement le membre oublié et répétez ce qui suit. Si beaucoup de temps a passé ou que les membres précédents ont séché, il est obligatoire de refaire les ablutions entièrement." },
            { question: "Puis-je faire wudu avec du vernis à ongles ?", answer: "Le vernis à ongles classique crée une barrière imperméable qui empêche l'eau d'atteindre l'ongle, rendant le Wudu invalide. Il doit être retiré. Le vernis dit 'halal' ou perméable est un sujet de divergence ; la prudence recommande de l'éviter pour garantir la validité." },
            { question: "Le saignement annule-t-il les ablutions ?", answer: "Selon la majorité des savants (Malikites, Shafi'ites), le saignement d'une blessure, même abondant, n'annule pas les ablutions (sauf s'il sort des deux voies naturelles). Pour les Hanafites, si le sang coule de la blessure, le wudu est annulé." },
            { question: "Le doute annule-t-il le wudu ?", answer: "Non. La règle est : 'La certitude ne s'efface pas par le doute'. Si vous êtes sûr d'avoir fait vos ablutions mais doutez de les avoir perdues, vous êtes considéré comme purifié. Si vous êtes sûr de les avoir perdues mais doutez de les avoir refaites, vous devez les refaire." },
            { question: "Que faire si je n'ai pas d'eau ?", answer: "En l'absence d'eau ou si son utilisation est nocive (maladie, grand froid), faites le Tayammum (ablutions sèches) en frappant vos mains sur de la terre propre, une pierre ou du sable, puis essuyez-vous le visage et les mains." }
        ]
    },
    {
        title: "Prière (Salat)",
        icon: "fa-solid fa-person-praying",
        questions: [
            { question: "J'ai raté une prière, comment la rattraper ?", answer: "La prière manquée doit être rattrapée dès que possible (« Qada »). Il n'y a pas de prière spécifique de rattrapage, vous priez simplement la prière manquée (ex: Dhuhr) avec la même intention. L'ordre doit être respecté si vous avez moins de 5 prières à rattraper." },
            { question: "Puis-je prier assis ?", answer: "Pour les prières obligatoires (Fard), la position debout est un pilier. Vous ne pouvez prier assis que si vous en êtes physiquement incapable (maladie, vertiges, douleur intense). Pour les prières surérogatoires (Sunnah/Nafl), il est permis de prier assis même sans excuse, mais la récompense est divisée par deux." },
            { question: "Quels sont les temps interdits pour prier ?", answer: "Il est détestable (Makruh) ou interdit de prier (sauf prières avec cause immédiate comme Tahiyatul Masjid) à trois moments : au lever du soleil jusqu'à ce qu'il s'élève, au moment où il est au zénith (juste avant Dhuhr), et au coucher du soleil." },
            { question: "Est-il permis de fermer les yeux ?", answer: "C'est généralement déconseillé (Makruh) car contraire à la Sunna qui veut que le regard soit fixé sur le lieu de prosternation. Cependant, si cela est nécessaire pour la concentration (Khushu) à cause de distractions visuelles, cela devient permis." },
            { question: "J'ai bougé pendant la prière, est-elle valide ?", answer: "Les petits mouvements involontaires ou nécessaires (se gratter brièvement, ajuster un vêtement gênant) sont tolérés. Cependant, les mouvements excessifs, répétés et sans nécessité qui feraient croire à un observateur que vous ne priez pas, invalident la prière." }
        ]
    },
    {
        title: "Femmes & Prière",
        icon: "fa-solid fa-venus",
        questions: [
            { question: "Puis-je prier avec du maquillage ?", answer: "Oui, tant que le maquillage a été appliqué APRES les ablutions (ou qu'il n'est pas imperméable s'il est mis avant). Assurez-vous simplement que les produits sont purs." },
            { question: "Quelles sont les règles pendant les menstrues ?", answer: "Pendant les menstrues (Hayd) et les lochies (Nifas), la femme est dispensée de la prière. Elle ne doit pas prier et n'a pas à rattraper les prières manquées durant cette période. C'est une facilité et une miséricorde d'Allah." },
            { question: "Dois-je couvrir mes pieds ?", answer: "Selon la majorité des savants (Jumhur), les pieds font partie de la 'Awrah de la femme dans la prière et doivent être couverts (par une robe longue ou des chaussettes). L'école Hanafite est plus souple sur ce point." },
            { question: "Puis-je réciter à voix haute ?", answer: "Si une femme prie seule ou en présence d'autres femmes/mahram, elle peut réciter à voix haute pour les prières concernées (Fajr, Maghrib, Isha), mais moins fort qu'un homme. En présence d'hommes étrangers, elle doit réciter à voix basse." }
        ]
    },
    {
        title: "Erreurs & Oublis (Sahw)",
        icon: "fa-solid fa-shuffle",
        questions: [
            { question: "J'ai oublié le premier Tashahhud (assis)", answer: "Si vous vous êtes déjà relevé complètement pour la 3ème Rak'ah, ne redescendez pas. Continuez votre prière et effectuez deux prosternations de la distraction (Sujud as-Sahw) avant le salut final." },
            { question: "Je ne sais plus si j'ai fait 3 ou 4 Rak'ah", answer: "Bâtissez sur la certitude, c'est-à-dire le nombre le plus petit (ici 3). Ajoutez une 4ème Rak'ah pour compléter, puis faites le Sujud as-Sahw avant ou après le salut final." },
            { question: "Quand faire le Sujud as-Sahw ?", answer: "En général : Avant le salut final (Salam) si vous avez oublié quelque chose (manque). Après le salut final si vous avez ajouté quelque chose par erreur (ex: une 5ème Rak'ah). Si vous ne savez pas, le faire avant le Salam est valide dans tous les cas." }
        ]
    },
    {
        title: "Prière en Groupe",
        icon: "fa-solid fa-users",
        questions: [
            { question: "Je suis arrivé en retard (Masbuq), que faire ?", answer: "Entrez en prière avec l'Imam immédiatement. Si vous attrapez l'Imam en position de Ruku (inclinaison), la Rak'ah est validée. Sinon, elle ne compte pas. Après le Salam de l'Imam, ne saluez pas, levez-vous pour compléter les Rak'ahs manquées." },
            { question: "Quelle est la récompense de la Jama'ah ?", answer: "La prière en groupe à la mosquée dépasse la prière individuelle de 27 degrés. C'est une obligation pour les hommes selon certains savants, et une Sunna très appuyée selon d'autres." },
            { question: "L'alignement des rangs est-il important ?", answer: "Oui, c'est une partie de la perfection de la prière. Les épaules et les talons doivent être alignés, sans laisser de trous majeurs, pour symboliser l'unité des cœurs." }
        ]
    },
    {
        title: "Situations Spécifiques",
        icon: "fa-solid fa-briefcase",
        questions: [
            { question: "Puis-je prier au travail/école assis ?", answer: "Non, la timidité ou le manque de confort n'autorisent pas à délaisser un pilier (la position debout). Essayez de trouver un endroit discret (salle vide, coin calme, extérieur) pour prier correctement." },
            { question: "Regrouper les prières à cause du travail ?", answer: "Le regroupement (Jam') n'est permis qu'en cas de difficulté réelle (voyage, maladie, pluie intense). Le travail ou les cours ne sont pas des excuses systématiques pour sortir la prière de son heure, sauf cas de force majeure exceptionnelle." },
            { question: "Prière dans un véhicule (train, avion)", answer: "Si vous ne pouvez pas prier debout ou vous orienter vers la Qibla et que l'heure de la prière risque de passer avant l'arrivée, priez assis à votre place en mimant les mouvements. Si vous pouvez prier debout (ex: fond du train), faites-le." }
        ]
    }
];
