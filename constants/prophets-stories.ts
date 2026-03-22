/**
 * Histoires des 25 Prophètes mentionnés dans le Coran
 * Contenu narratif pour jeunes musulmans et nouveaux convertis
 */

export interface ProphetChapter {
    title: string;
    content: string;
    verse?: { arabic: string; translation: string; reference: string };
    lesson: string;
}

export interface Prophet {
    id: number;
    name: string;
    nameAr: string;
    title: string;
    icon: string;
    era: string;
    summary: string;
    surahs: string[];
    chapters: ProphetChapter[];
}

export const PROPHETS: Prophet[] = [
    {
        id: 1, name: "Adam", nameAr: "آدم", title: "Le premier homme", icon: "🌿",
        era: "Le commencement",
        summary: "Premier homme créé par Allah, premier prophète, père de l'humanité.",
        surahs: ["Al-Baqarah", "Al-A'raf", "Al-Hijr", "Sad"],
        chapters: [
            {
                title: "La création d'Adam",
                content: "Allah a créé Adam à partir d'argile. Il lui a donné forme, puis lui a insufflé de Son esprit. Les anges ont reçu l'ordre de se prosterner devant Adam, et tous l'ont fait, sauf Iblis (Satan) qui a refusé par orgueil.\n\nAllah a enseigné à Adam tous les noms des choses, un savoir que même les anges ne possédaient pas. Cela montre la place d'honneur que l'être humain occupe dans la création.",
                verse: { arabic: "وَإِذْ قَالَ رَبُّكَ لِلْمَلَائِكَةِ إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً", translation: "Quand ton Seigneur dit aux anges : « Je vais établir un vicaire sur terre. »", reference: "Al-Baqarah (2:30)" },
                lesson: "L'être humain a une dignité et un honneur unique dans la création d'Allah."
            },
            {
                title: "L'épreuve du Paradis",
                content: "Adam et son épouse Hawwa (Ève) vivaient au Paradis. Allah leur avait permis de jouir de tout, sauf d'un arbre. Satan les a tentés en leur promettant l'éternité. Ils ont mangé du fruit interdit et ont réalisé leur faute.\n\nMais contrairement aux récits d'autres traditions, Adam et Hawwa ont immédiatement demandé pardon à Allah, et Il les a pardonnés. Allah les a ensuite envoyés sur Terre comme vicaires.",
                verse: { arabic: "قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", translation: "Ils dirent : « Seigneur, nous nous sommes fait du tort. Si Tu ne nous pardonnes pas, nous serons parmi les perdants. »", reference: "Al-A'raf (7:23)" },
                lesson: "Tout le monde fait des erreurs. Ce qui compte, c'est de se repentir sincèrement. Allah est le Pardonneur."
            }
        ]
    },
    {
        id: 2, name: "Nuh (Noé)", nameAr: "نوح", title: "Le sauveur du déluge", icon: "🚢",
        era: "L'ère antédiluvienne",
        summary: "Prophète de patience, il a prêché pendant 950 ans. Son peuple l'a rejeté, et Allah a envoyé le déluge.",
        surahs: ["Nuh", "Hud", "Al-Mu'minun"],
        chapters: [
            {
                title: "950 ans de prédication",
                content: "Nuh (Noé) a été envoyé à son peuple qui adorait des idoles. Pendant 950 ans, il les a appelés à adorer Allah seul. Très peu ont répondu à son appel — la plupart l'ont moqué, rejeté et menacé.\n\nMalgré toutes ces épreuves, Nuh n'a jamais abandonné sa mission. Il priait jour et nuit, en public et en privé, mais son peuple restait obstiné.",
                verse: { arabic: "وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا", translation: "Nous avons envoyé Noé vers son peuple. Il demeura parmi eux 950 ans.", reference: "Al-Ankabut (29:14)" },
                lesson: "La patience dans la da'wah (l'appel à Allah) est essentielle. Le résultat appartient à Allah."
            },
            {
                title: "L'Arche et le Déluge",
                content: "Allah a ordonné à Nuh de construire une arche. Les moqueurs riaient de lui : « Un bateau en plein désert ? » Mais quand l'eau a jailli de la terre et que la pluie est tombée du ciel, seuls les croyants et un couple de chaque espèce ont été sauvés.\n\nMême le fils de Nuh a refusé de monter à bord, croyant qu'il serait sauvé en grimpant sur une montagne. Il a péri dans les flots.",
                lesson: "La foi, pas les liens familiaux, est ce qui sauve. Chacun est responsable de ses choix."
            }
        ]
    },
    {
        id: 3, name: "Ibrahim (Abraham)", nameAr: "إبراهيم", title: "L'ami d'Allah", icon: "🔥",
        era: "L'ère patriarcale",
        summary: "Ami intime d'Allah (Khalilullah), il a brisé les idoles, été jeté au feu, et construit la Kaaba.",
        surahs: ["Ibrahim", "Al-Baqarah", "Al-Anbiya", "As-Saffat"],
        chapters: [
            {
                title: "Le briseur d'idoles",
                content: "Ibrahim a grandi dans un peuple qui adorait des statues. Même son père Azar fabriquait des idoles. Un jour, pendant l'absence de son peuple, Ibrahim a brisé toutes les idoles sauf la plus grande, et a mis la hache sur son épaule.\n\nQuand ils sont revenus furieux, Ibrahim a dit : « Demandez à la grande idole, c'est elle qui a fait ça ! » Ils ont répondu : « Tu sais bien qu'elles ne parlent pas ! » Ibrahim a dit : « Alors pourquoi les adorez-vous ? »",
                verse: { arabic: "فَجَعَلَهُمْ جُذَاذًا إِلَّا كَبِيرًا لَّهُمْ لَعَلَّهُمْ إِلَيْهِ يَرْجِعُونَ", translation: "Il les mit en pièces, sauf la plus grande, pour qu'ils reviennent vers elle.", reference: "Al-Anbiya (21:58)" },
                lesson: "Le courage de la vérité face à la société, même quand on est seul."
            },
            {
                title: "L'épreuve du feu",
                content: "Furieux, le roi Nemrod a ordonné de jeter Ibrahim dans un immense bûcher. Le feu était si grand qu'ils devaient utiliser une catapulte pour le lancer.\n\nMais Allah a commandé : « Ô feu, sois fraîcheur et paix pour Ibrahim ! » Le feu ne lui a fait aucun mal. Ibrahim est sorti indemne, prouvant la puissance d'Allah.",
                verse: { arabic: "قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ", translation: "Nous dîmes : « Ô feu, sois fraîcheur et paix pour Ibrahim. »", reference: "Al-Anbiya (21:69)" },
                lesson: "Celui qui place sa confiance en Allah n'a rien à craindre, même face à l'impossible."
            }
        ]
    },
    {
        id: 4, name: "Musa (Moïse)", nameAr: "موسى", title: "L'interlocuteur d'Allah", icon: "🌊",
        era: "L'Égypte antique",
        summary: "Prophète le plus mentionné dans le Coran. Il a affronté Pharaon et libéré les Bani Israïl.",
        surahs: ["Al-Qasas", "Ta-Ha", "Al-A'raf", "Al-Baqarah"],
        chapters: [
            {
                title: "L'enfant du Nil",
                content: "Pharaon tuait les garçons nouveau-nés des Bani Israïl. La mère de Musa, inspirée par Allah, a mis son bébé dans un coffre et l'a déposé dans le Nil. Le coffre est arrivé au palais de Pharaon.\n\nLa femme de Pharaon, Asiya, l'a recueilli et aimé. Allah a fait en sorte que Musa refuse toutes les nourrices sauf sa propre mère. Ainsi, il a grandi au palais même de celui qui le cherchait.",
                verse: { arabic: "وَأَوْحَيْنَا إِلَىٰ أُمِّ مُوسَىٰ أَنْ أَرْضِعِيهِ", translation: "Nous inspirâmes à la mère de Moïse : « Allaite-le. »", reference: "Al-Qasas (28:7)" },
                lesson: "Allah est le meilleur des planificateurs. Ses plans dépassent toujours notre compréhension."
            },
            {
                title: "L'ouverture de la mer",
                content: "Après les 10 plaies envoyées par Allah sur l'Égypte, Musa a conduit les Bani Israïl hors d'Égypte. Pharaon les a poursuivis avec son armée. Les croyants étaient piégés entre la mer et l'armée.\n\nAllah a ordonné à Musa de frapper la mer avec son bâton. La mer s'est fendue en deux, créant un passage sec. Les croyants sont passés, et quand Pharaon a suivi, les eaux se sont refermées sur lui.",
                lesson: "Dans les moments les plus désespérés, le secours d'Allah arrive pour ceux qui croient."
            }
        ]
    },
    {
        id: 5, name: "Isa (Jésus)", nameAr: "عيسى", title: "L'esprit d'Allah", icon: "✨",
        era: "La Palestine antique",
        summary: "Né miraculeusement de Maryam (Marie), il parlait au berceau et accomplissait des miracles par la permission d'Allah.",
        surahs: ["Maryam", "Aal-Imran", "Al-Ma'idah", "An-Nisa"],
        chapters: [
            {
                title: "La naissance miraculeuse",
                content: "Maryam (Marie), femme pieuse et chaste, a reçu la visite de l'ange Jibril (Gabriel) qui lui annonça qu'elle aurait un fils sans père. En Islam, Isa n'est PAS le fils de Dieu — il est un prophète et serviteur d'Allah, né par un miracle, comme Adam a été créé sans parents.\n\nQuand Maryam est revenue avec l'enfant, son peuple l'a accusée. Mais le bébé Isa a parlé du berceau pour la défendre.",
                verse: { arabic: "قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا", translation: "Il dit : « Je suis le serviteur d'Allah. Il m'a donné le Livre et m'a fait prophète. »", reference: "Maryam (19:30)" },
                lesson: "Isa est un prophète honoré en Islam. Sa naissance miraculeuse démontre la puissance d'Allah."
            },
            {
                title: "Les miracles d'Isa",
                content: "Par la permission d'Allah, Isa a accompli de nombreux miracles :\n\n• Il a guéri les aveugles et les lépreux\n• Il a ressuscité les morts\n• Il a façonné un oiseau d'argile et lui a donné vie\n• Il informait les gens de ce qu'ils mangeaient et stockaient\n\n⚠️ **Point important** : En Islam, Isa n'a PAS été crucifié. Allah l'a élevé au ciel vivant, et un sosie a été mis à sa place. Isa reviendra avant la fin des temps.",
                verse: { arabic: "وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ", translation: "Ils ne l'ont ni tué ni crucifié, mais ce n'était qu'un faux-semblant.", reference: "An-Nisa (4:157)" },
                lesson: "Tous les miracles viennent d'Allah. Aucun prophète ne mérite d'être adoré."
            }
        ]
    },
    {
        id: 6, name: "Muhammad ﷺ", nameAr: "محمد", title: "Le sceau des prophètes", icon: "🌟",
        era: "Arabie, 570-632 EC",
        summary: "Le dernier messager d'Allah, envoyé comme miséricorde pour l'humanité entière.",
        surahs: ["Muhammad", "Al-Fath", "Al-Ahzab"],
        chapters: [
            {
                title: "L'orphelin de La Mecque",
                content: "Muhammad ﷺ est né en 570 à La Mecque. Son père Abdullah est mort avant sa naissance, et sa mère Amina est décédée quand il avait 6 ans. Il a été élevé par son grand-père Abd al-Muttalib, puis son oncle Abu Talib.\n\nMalgré son orphelinat, il était connu pour sa noblesse de caractère. Les Mecquois l'appelaient « Al-Amin » (le digne de confiance) et « As-Sadiq » (le véridique) avant même sa mission prophétique.",
                verse: { arabic: "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ", translation: "Ne t'a-t-Il pas trouvé orphelin ? Alors Il t'a accueilli.", reference: "Ad-Duha (93:6)" },
                lesson: "Les conditions difficiles ne définissent pas notre destin. Allah prépare Ses serviteurs à travers les épreuves."
            },
            {
                title: "La première révélation",
                content: "À 40 ans, pendant le mois de Ramadan, Muhammad ﷺ méditait dans la grotte de Hira. L'ange Jibril est apparu et lui a dit : « Lis ! (Iqra!) ». Muhammad ﷺ a répondu : « Je ne sais pas lire. » Jibril l'a serré et a répété trois fois, puis a révélé les premiers versets du Coran.\n\nCe fut le début de la révélation qui allait durer 23 ans et constituer le Coran tel que nous le connaissons.",
                verse: { arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", translation: "Lis, au nom de ton Seigneur qui a créé.", reference: "Al-Alaq (96:1)" },
                lesson: "Le savoir et la connaissance sont au cœur de l'Islam. Le premier mot révélé est « Lis ! »"
            }
        ]
    },
    {
        id: 7, name: "Yusuf (Joseph)", nameAr: "يوسف", title: "Le plus beau récit", icon: "🌙",
        era: "Égypte antique",
        summary: "Son histoire est appelée 'le plus beau récit' dans le Coran. Trahi par ses frères, il est devenu ministre d'Égypte.",
        surahs: ["Yusuf"],
        chapters: [
            {
                title: "Le rêve et la trahison",
                content: "Yusuf, fils de Yaqub (Jacob), a rêvé que 11 étoiles, le soleil et la lune se prosternaient devant lui. Jaloux, ses frères l'ont jeté dans un puits et ont dit à leur père qu'un loup l'avait dévoré.\n\nYusuf a été récupéré par une caravane et vendu en Égypte comme esclave. Malgré chaque épreuve, il a gardé sa foi en Allah.",
                lesson: "La jalousie détruit les relations. La patience dans l'épreuve mène à l'élévation."
            }
        ]
    },
    {
        id: 8, name: "Dawud (David)", nameAr: "داود", title: "Le roi prophète", icon: "⚔️",
        era: "Terre Sainte",
        summary: "Roi prophète, il a vaincu Jalut (Goliath) et reçu les Psaumes (Zabur).",
        surahs: ["Al-Baqarah", "Sad", "Saba"],
        chapters: [
            { title: "Dawud et Jalut", content: "Le jeune berger Dawud a affronté le géant Jalut (Goliath) avec une fronde et sa foi en Allah. Il l'a vaincu et est devenu roi d'Israël. Allah lui a accordé la sagesse, la force et les Psaumes (Zabur).", lesson: "La foi peut vaincre la force brute. La taille ne détermine pas la valeur." }
        ]
    },
    {
        id: 9, name: "Sulayman (Salomon)", nameAr: "سليمان", title: "Le roi sage", icon: "👑",
        era: "Terre Sainte",
        summary: "Fils de Dawud, il avait le pouvoir sur les djinns, le vent et comprenait le langage des animaux.",
        surahs: ["An-Naml", "Saba", "Al-Anbiya"],
        chapters: [
            { title: "Le royaume de Sulayman", content: "Sulayman a hérité du royaume de son père Dawud avec des pouvoirs extraordinaires : il comprenait le langage des oiseaux et des fourmis, commandait les djinns et contrôlait le vent. Malgré tout ce pouvoir, il restait humble devant Allah.", lesson: "Le pouvoir est un test. L'humilité devant Allah est la vraie sagesse." }
        ]
    },
    {
        id: 10, name: "Ayyub (Job)", nameAr: "أيوب", title: "Le patient", icon: "🙏",
        era: "Antiquité",
        summary: "Éprouvé dans sa santé, sa richesse et sa famille, il est resté patient et reconnaissant envers Allah.",
        surahs: ["Al-Anbiya", "Sad"],
        chapters: [
            { title: "L'épreuve d'Ayyub", content: "Ayyub était riche et en bonne santé. Allah l'a éprouvé en lui retirant sa richesse, ses enfants, puis sa santé. Pendant des années, il a souffert d'une maladie grave. Pourtant, jamais il ne s'est plaint d'Allah. Il a dit : « Le mal m'a touché, et Tu es le plus Miséricordieux. » Allah l'a guéri et lui a rendu le double de ce qu'il avait perdu.", verse: { arabic: "إِنَّا وَجَدْنَاهُ صَابِرًا ۚ نِّعْمَ الْعَبْدُ ۖ إِنَّهُ أَوَّابٌ", translation: "Nous l'avons trouvé patient. Quel bon serviteur ! Il était plein de repentir.", reference: "Sad (38:44)" }, lesson: "La patience n'est pas passive — c'est une force active de confiance en Allah." }
        ]
    },
    {
        id: 11, name: "Yunus (Jonas)", nameAr: "يونس", title: "L'homme du poisson", icon: "🐋",
        era: "Ninive",
        summary: "Avalé par un poisson après avoir quitté son peuple, il s'est repenti dans les ténèbres.",
        surahs: ["Yunus", "As-Saffat", "Al-Anbiya"],
        chapters: [
            { title: "Dans le ventre du poisson", content: "Yunus a quitté son peuple avant la permission d'Allah, frustré par leur rejet. Il a pris un bateau qui a été pris dans une tempête. Jeté à la mer, il a été avalé par un énorme poisson.\n\nDans les ténèbres, Yunus a invoqué : « La ilaha illa anta, subhanaka, inni kuntu mina az-zalimin » — « Il n'y a de divinité que Toi, gloire à Toi, j'ai été parmi les injustes. » Allah l'a sauvé.", verse: { arabic: "فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", translation: "Il cria dans les ténèbres : « Pas de divinité à part Toi ! Gloire à Toi ! J'ai été parmi les injustes. »", reference: "Al-Anbiya (21:87)" }, lesson: "Le repentir sincère sauve dans les situations les plus désespérées. L'invocation de Yunus est une dua puissante." }
        ]
    },
    {
        id: 12, name: "Ismail (Ismaël)", nameAr: "إسماعيل", title: "Le sacrifice", icon: "🐑",
        era: "La Mecque antique",
        summary: "Fils d'Ibrahim, il a accepté d'être sacrifié par obéissance à Allah. Il a aidé à construire la Kaaba.",
        surahs: ["As-Saffat", "Al-Baqarah"],
        chapters: [
            { title: "L'épreuve du sacrifice", content: "Ibrahim a vu en rêve qu'il sacrifiait son fils Ismail. Il l'a dit à son fils, et Ismail a répondu : « Fais ce qui t'est ordonné, tu me trouveras parmi les patients. » Au moment du sacrifice, Allah a envoyé un bélier pour remplacer Ismail. C'est l'origine de l'Aïd al-Adha.", lesson: "La soumission totale à Allah, même quand on ne comprend pas, est la plus haute forme de foi." }
        ]
    }
];

// Prophètes additionnels avec résumés courts (à enrichir)
export const ADDITIONAL_PROPHETS: Omit<Prophet, 'chapters'>[] = [
    { id: 13, name: "Ishaq (Isaac)", nameAr: "إسحاق", title: "Le fils promis", icon: "🌾", era: "Canaan", summary: "Fils d'Ibrahim et Sara, ancêtre des Bani Israïl.", surahs: ["Hud", "As-Saffat"] },
    { id: 14, name: "Yaqub (Jacob)", nameAr: "يعقوب", title: "Le père des tribus", icon: "🏕️", era: "Canaan", summary: "Père des 12 tribus d'Israël, pleurait son fils Yusuf jusqu'à en perdre la vue.", surahs: ["Yusuf"] },
    { id: 15, name: "Lut (Lot)", nameAr: "لوط", title: "Le prédicateur", icon: "🏔️", era: "Sodome", summary: "Neveu d'Ibrahim, envoyé au peuple de Sodome qui fut détruit pour ses péchés.", surahs: ["Hud", "Al-Hijr"] },
    { id: 16, name: "Shu'ayb", nameAr: "شعيب", title: "L'orateur éloquent", icon: "⚖️", era: "Madyan", summary: "Prophète de Madyan, il prêchait l'honnêteté dans le commerce.", surahs: ["Hud", "Al-A'raf"] },
    { id: 17, name: "Harun (Aaron)", nameAr: "هارون", title: "Le frère de Musa", icon: "🗣️", era: "Égypte", summary: "Frère et assistant de Musa dans sa mission auprès de Pharaon.", surahs: ["Ta-Ha", "Al-A'raf"] },
    { id: 18, name: "Idris (Hénoch)", nameAr: "إدريس", title: "L'élevé", icon: "📜", era: "Antiquité", summary: "Premier à écrire avec une plume. Allah l'a élevé à une haute place.", surahs: ["Maryam", "Al-Anbiya"] },
    { id: 19, name: "Hud", nameAr: "هود", title: "L'averti", icon: "💨", era: "Ad (Arabie)", summary: "Envoyé au peuple de 'Ad, détruit par un vent violent.", surahs: ["Hud", "Ash-Shu'ara"] },
    { id: 20, name: "Salih", nameAr: "صالح", title: "L'envoyé de Thamud", icon: "🐫", era: "Thamud (Arabie)", summary: "Envoyé au peuple de Thamud avec le miracle de la chamelle.", surahs: ["Hud", "Ash-Shu'ara"] },
    { id: 21, name: "Dhul-Kifl", nameAr: "ذو الكفل", title: "L'homme de la garantie", icon: "🤝", era: "Inconnu", summary: "Mentionné pour sa patience et sa droiture.", surahs: ["Al-Anbiya", "Sad"] },
    { id: 22, name: "Ilyas (Élie)", nameAr: "إلياس", title: "Le pieux", icon: "🌿", era: "Terre Sainte", summary: "Prophète envoyé aux adorateurs de Baal.", surahs: ["As-Saffat"] },
    { id: 23, name: "Al-Yasa' (Élisée)", nameAr: "اليسع", title: "Le vertueux", icon: "🌟", era: "Terre Sainte", summary: "Successeur d'Ilyas, mentionné parmi les élus.", surahs: ["Al-An'am", "Sad"] },
    { id: 24, name: "Zakariya (Zacharie)", nameAr: "زكريا", title: "Le gardien de Maryam", icon: "🙏", era: "Palestine", summary: "Père de Yahya, il a prié pour un enfant à un âge avancé.", surahs: ["Maryam", "Aal-Imran"] },
    { id: 25, name: "Yahya (Jean-Baptiste)", nameAr: "يحيى", title: "Le pieux dès l'enfance", icon: "💧", era: "Palestine", summary: "Fils de Zakariya, premier bienfait à porter ce nom, pieux dès l'enfance.", surahs: ["Maryam", "Aal-Imran"] },
];
