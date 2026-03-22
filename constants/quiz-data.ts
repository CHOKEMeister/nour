/**
 * Banque de quiz — 200+ questions sur l'Islam
 * Pour évaluer les connaissances des nouveaux convertis et jeunes musulmans
 */

export interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    source?: string;
    difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizCategory {
    id: string;
    title: string;
    titleAr: string;
    icon: string;
    gradient: readonly [string, string];
    description: string;
    questions: QuizQuestion[];
}

export const QUIZ_CATEGORIES: QuizCategory[] = [
    {
        id: 'bases',
        title: "Les Bases de l'Islam",
        titleAr: "أساسيات الإسلام",
        icon: "📚",
        gradient: ['#6366F1', '#4F46E5'] as const,
        description: "Les fondamentaux que tout musulman doit connaître.",
        questions: [
            { id: 1, question: "Combien de piliers a l'Islam ?", options: ["3", "4", "5", "6"], correctIndex: 2, explanation: "Les 5 piliers : Shahada, Salat, Zakat, Sawm, Hajj.", difficulty: 'easy' },
            { id: 2, question: "Combien de piliers a la foi (Iman) ?", options: ["3", "5", "6", "7"], correctIndex: 2, explanation: "Les 6 piliers de la foi : croire en Allah, Ses anges, Ses livres, Ses messagers, le Jour Dernier, et le Destin.", difficulty: 'easy' },
            { id: 3, question: "Quel est le dernier Livre révélé par Allah ?", options: ["La Torah", "Les Psaumes", "L'Évangile", "Le Coran"], correctIndex: 3, explanation: "Le Coran est le dernier livre révélé, après la Torah (Tawrat), les Psaumes (Zabur) et l'Évangile (Injil).", difficulty: 'easy' },
            { id: 4, question: "Combien de prophètes sont mentionnés dans le Coran ?", options: ["10", "15", "25", "50"], correctIndex: 2, explanation: "25 prophètes sont mentionnés par leur nom dans le Coran.", difficulty: 'medium' },
            { id: 5, question: "Qui est le premier prophète ?", options: ["Nuh", "Ibrahim", "Adam", "Muhammad ﷺ"], correctIndex: 2, explanation: "Adam (عليه السلام) est le premier homme et le premier prophète.", difficulty: 'easy' },
            { id: 6, question: "Que signifie 'Islam' ?", options: ["Paix", "Soumission à Allah", "Prière", "Amour"], correctIndex: 1, explanation: "'Islam' signifie la soumission volontaire à la volonté d'Allah. Le mot vient de la racine 'salama' (paix).", difficulty: 'easy' },
            { id: 7, question: "Combien de livres sacrés sont mentionnés dans le Coran ?", options: ["1", "2", "3", "4"], correctIndex: 3, explanation: "4 livres : Torah (Musa), Zabur/Psaumes (Dawud), Injil/Évangile (Isa), Coran (Muhammad ﷺ).", difficulty: 'medium' },
            { id: 8, question: "Quelle est la direction de la prière (Qibla) ?", options: ["Jérusalem", "Médine", "La Mecque (Kaaba)", "Le Ciel"], correctIndex: 2, explanation: "Les musulmans prient en direction de la Kaaba à La Mecque.", difficulty: 'easy' },
            { id: 9, question: "Que signifie 'Bismillah' ?", options: ["Gloire à Allah", "Au nom d'Allah", "Allah est le plus grand", "Louange à Allah"], correctIndex: 1, explanation: "'Bismillah' signifie 'Au nom d'Allah' — on le dit avant de commencer toute action.", difficulty: 'easy' },
            { id: 10, question: "Qui a construit la Kaaba ?", options: ["Muhammad ﷺ", "Adam", "Ibrahim et Ismail", "Les anges"], correctIndex: 2, explanation: "Ibrahim (Abraham) et son fils Ismail (Ismaël) ont construit/reconstruit la Kaaba par ordre d'Allah.", difficulty: 'medium' },
        ]
    },
    {
        id: 'priere',
        title: "La Prière",
        titleAr: "الصلاة",
        icon: "🕌",
        gradient: ['#10B981', '#059669'] as const,
        description: "Testez vos connaissances sur la prière islamique.",
        questions: [
            { id: 11, question: "Combien de rakat a la prière du Fajr ?", options: ["2", "3", "4", "5"], correctIndex: 0, explanation: "Fajr = 2 rakat obligatoires.", difficulty: 'easy' },
            { id: 12, question: "Que lit-on obligatoirement dans chaque rakat ?", options: ["Ayat al-Kursi", "Sourate Al-Fatiha", "Sourate Al-Ikhlas", "Le Tashahhud"], correctIndex: 1, explanation: "Al-Fatiha est récitée dans chaque rakat de chaque prière. Le Prophète ﷺ a dit : « Pas de prière pour celui qui ne récite pas Al-Fatiha. »", source: "Al-Bukhari", difficulty: 'easy' },
            { id: 13, question: "Que dit-on en position de ruku (inclinaison) ?", options: ["Allahu Akbar", "Subhana Rabbiyal Azim", "Subhana Rabbiyal A'la", "Sami Allahu liman hamidah"], correctIndex: 1, explanation: "En ruku, on dit « Subhana Rabbiyal Azim » (Gloire à mon Seigneur l'Immense) 3 fois.", difficulty: 'medium' },
            { id: 14, question: "Que dit-on en position de sujud (prosternation) ?", options: ["Subhana Rabbiyal Azim", "Subhana Rabbiyal A'la", "Rabbighfirli", "Allahu Akbar"], correctIndex: 1, explanation: "En sujud, on dit « Subhana Rabbiyal A'la » (Gloire à mon Seigneur le Très-Haut) 3 fois.", difficulty: 'medium' },
            { id: 15, question: "Qu'est-ce qui annule les ablutions ?", options: ["Parler", "Manger", "Les gaz/besoins naturels", "Toucher le Coran"], correctIndex: 2, explanation: "Les causes d'annulation incluent : besoins naturels, gaz, sommeil profond, perte de conscience, saignement abondant.", difficulty: 'medium' },
            { id: 16, question: "Quelle est la prière du milieu mentionnée dans le Coran ?", options: ["Dhuhr", "Asr", "Maghrib", "Fajr"], correctIndex: 1, explanation: "La majorité des savants disent que c'est la prière de l'Asr. « Soyez assidus aux prières et surtout la prière du milieu. » (2:238)", difficulty: 'hard' },
            { id: 17, question: "Quel est le premier acte examiné le Jour du Jugement ?", options: ["Le jeûne", "La Zakat", "La prière", "Le Hajj"], correctIndex: 2, explanation: "Le Prophète ﷺ a dit : « La première chose sur laquelle le serviteur sera interrogé est la prière. »", source: "At-Tirmidhi", difficulty: 'medium' },
            { id: 18, question: "Combien de rakat au total les 5 prières obligatoires ?", options: ["15", "17", "19", "20"], correctIndex: 1, explanation: "Fajr(2) + Dhuhr(4) + Asr(4) + Maghrib(3) + Isha(4) = 17 rakat.", difficulty: 'medium' },
            { id: 19, question: "Que signifie 'Allahu Akbar' ?", options: ["Gloire à Allah", "Au nom d'Allah", "Allah est le plus grand", "Il n'y a de dieu qu'Allah"], correctIndex: 2, explanation: "'Allahu Akbar' signifie 'Allah est le plus grand'. On le dit pour marquer les transitions dans la prière.", difficulty: 'easy' },
            { id: 20, question: "Quelle prière a un nombre impair de rakat ?", options: ["Fajr", "Dhuhr", "Maghrib", "Isha"], correctIndex: 2, explanation: "Maghrib est la seule prière obligatoire avec un nombre impair de rakat (3).", difficulty: 'easy' },
        ]
    },
    {
        id: 'coran',
        title: "Le Coran",
        titleAr: "القرآن",
        icon: "📖",
        gradient: ['#F59E0B', '#D97706'] as const,
        description: "Testez vos connaissances sur le Saint Coran.",
        questions: [
            { id: 21, question: "Combien de sourates contient le Coran ?", options: ["100", "114", "120", "124"], correctIndex: 1, explanation: "Le Coran contient 114 sourates.", difficulty: 'easy' },
            { id: 22, question: "Quelle est la plus longue sourate ?", options: ["Al-Fatiha", "Al-Baqarah", "Aal-Imran", "An-Nisa"], correctIndex: 1, explanation: "Al-Baqarah (La Vache) est la plus longue avec 286 versets.", difficulty: 'easy' },
            { id: 23, question: "Quelle est la plus courte sourate ?", options: ["Al-Kawthar", "Al-Ikhlas", "Al-Falaq", "An-Nas"], correctIndex: 0, explanation: "Al-Kawthar (L'Abondance) est la plus courte avec seulement 3 versets.", difficulty: 'medium' },
            { id: 24, question: "En combien d'années le Coran a-t-il été révélé ?", options: ["10 ans", "15 ans", "20 ans", "23 ans"], correctIndex: 3, explanation: "Le Coran a été révélé progressivement sur 23 ans (610-632 EC).", difficulty: 'medium' },
            { id: 25, question: "Quel est le premier mot révélé du Coran ?", options: ["Bismillah", "Alhamdulillah", "Iqra (Lis)", "Qul (Dis)"], correctIndex: 2, explanation: "Le premier mot révélé est « Iqra » (Lis) de Sourate Al-Alaq.", difficulty: 'easy' },
            { id: 26, question: "Combien de juz (parties) compte le Coran ?", options: ["10", "20", "30", "40"], correctIndex: 2, explanation: "Le Coran est divisé en 30 juz pour faciliter la lecture en un mois.", difficulty: 'easy' },
            { id: 27, question: "Quel verset est appelé le plus grand verset du Coran ?", options: ["Premier verset d'Al-Fatiha", "Ayat al-Kursi (2:255)", "Dernier verset d'Al-Baqarah", "Premier verset de Ya-Sin"], correctIndex: 1, explanation: "Ayat al-Kursi (Le Verset du Trône, 2:255) est considéré comme le plus grand verset.", difficulty: 'medium' },
            { id: 28, question: "Quel ange a transmis le Coran au Prophète ﷺ ?", options: ["Mikael", "Israfil", "Jibril (Gabriel)", "Azrael"], correctIndex: 2, explanation: "L'ange Jibril (Gabriel) est l'ange de la révélation.", difficulty: 'easy' },
            { id: 29, question: "Dans quel mois le Coran a-t-il commencé à être révélé ?", options: ["Muharram", "Rajab", "Sha'ban", "Ramadan"], correctIndex: 3, explanation: "Le Coran a commencé à être révélé pendant le mois de Ramadan.", difficulty: 'easy' },
            { id: 30, question: "Quelle sourate est considérée comme le 'cœur du Coran' ?", options: ["Al-Fatiha", "Al-Baqarah", "Ya-Sin", "Ar-Rahman"], correctIndex: 2, explanation: "Ya-Sin est appelée 'le cœur du Coran' selon un hadith.", difficulty: 'hard' },
        ]
    },
    {
        id: 'prophetes',
        title: "Les Prophètes",
        titleAr: "الأنبياء",
        icon: "🌟",
        gradient: ['#8B5CF6', '#7C3AED'] as const,
        description: "Connaissez-vous les histoires des prophètes ?",
        questions: [
            { id: 31, question: "Quel prophète est appelé 'Khalilullah' (l'ami d'Allah) ?", options: ["Musa", "Ibrahim", "Muhammad ﷺ", "Isa"], correctIndex: 1, explanation: "Ibrahim est honoré du titre Khalilullah (l'ami intime d'Allah).", difficulty: 'easy' },
            { id: 32, question: "Quel prophète a été avalé par un poisson ?", options: ["Musa", "Yunus", "Dawud", "Sulayman"], correctIndex: 1, explanation: "Yunus (Jonas) a été avalé par un poisson et s'est repenti.", difficulty: 'easy' },
            { id: 33, question: "Quel prophète comprenait le langage des animaux ?", options: ["Dawud", "Sulayman", "Isa", "Idris"], correctIndex: 1, explanation: "Sulayman (Salomon) comprenait le langage des oiseaux et des fourmis.", difficulty: 'easy' },
            { id: 34, question: "Quel prophète est le plus mentionné dans le Coran ?", options: ["Ibrahim", "Muhammad ﷺ", "Musa", "Isa"], correctIndex: 2, explanation: "Musa (Moïse) est mentionné 136 fois, plus que tout autre prophète.", difficulty: 'medium' },
            { id: 35, question: "Qui est le père de Yusuf ?", options: ["Ibrahim", "Ishaq", "Yaqub", "Ismail"], correctIndex: 2, explanation: "Yusuf est le fils de Yaqub (Jacob), fils d'Ishaq, fils d'Ibrahim.", difficulty: 'medium' },
            { id: 36, question: "Quel prophète a été jeté dans le feu ?", options: ["Musa", "Ibrahim", "Nuh", "Lot"], correctIndex: 1, explanation: "Ibrahim a été jeté dans un bûcher par le roi Nemrod, mais Allah a rendu le feu « fraîcheur et paix ».", difficulty: 'easy' },
            { id: 37, question: "Pendant combien d'années Nuh a-t-il prêché ?", options: ["100 ans", "500 ans", "950 ans", "1000 ans"], correctIndex: 2, explanation: "Le Coran dit : « Il demeura parmi eux 950 ans. » (29:14)", difficulty: 'medium' },
            { id: 38, question: "Quel prophète a parlé dès le berceau ?", options: ["Muhammad ﷺ", "Isa", "Yahya", "Ismail"], correctIndex: 1, explanation: "Isa (Jésus) a parlé dès le berceau pour défendre sa mère Maryam.", difficulty: 'easy' },
            { id: 39, question: "Quel prophète est connu pour sa patience extrême ?", options: ["Nuh", "Yusuf", "Ayyub", "Musa"], correctIndex: 2, explanation: "Ayyub (Job) est le symbole de la patience — éprouvé dans sa richesse, santé et famille.", difficulty: 'easy' },
            { id: 40, question: "Qui est le dernier prophète en Islam ?", options: ["Isa", "Ibrahim", "Muhammad ﷺ", "Yahya"], correctIndex: 2, explanation: "Muhammad ﷺ est le Sceau des prophètes, le dernier envoyé d'Allah.", difficulty: 'easy' },
        ]
    },
    {
        id: 'fiqh',
        title: "Jurisprudence (Fiqh)",
        titleAr: "الفقه",
        icon: "⚖️",
        gradient: ['#EF4444', '#DC2626'] as const,
        description: "Les règles pratiques de l'Islam au quotidien.",
        questions: [
            { id: 41, question: "Qu'est-ce que le Tayammum ?", options: ["Ablutions à l'eau", "Purification avec la terre/sable", "Bain complet", "Prière assise"], correctIndex: 1, explanation: "Le Tayammum est la purification avec de la terre propre quand l'eau n'est pas disponible.", difficulty: 'medium' },
            { id: 42, question: "Qu'est-ce que le Ghusl ?", options: ["Ablutions mineures", "Bain rituel complet", "Prière de la nuit", "Aumône"], correctIndex: 1, explanation: "Le Ghusl est le bain rituel complet obligatoire après certaines situations.", difficulty: 'medium' },
            { id: 43, question: "Quel jour est le plus vertueux de la semaine ?", options: ["Lundi", "Jeudi", "Vendredi", "Samedi"], correctIndex: 2, explanation: "Le vendredi (Jumu'ah) est le meilleur jour — il contient la prière collective et une heure exaucée.", difficulty: 'easy' },
            { id: 44, question: "Combien de catégories de nourriture halal existe-t-il ?", options: ["Halal seulement", "Halal, Haram et Makrouh", "Halal et Haram", "Halal, Haram, Makrouh, et Mashbouh"], correctIndex: 3, explanation: "4 catégories : Halal (licite), Haram (interdit), Makrouh (déconseillé), Mashbouh (douteux).", difficulty: 'hard' },
            { id: 45, question: "Qu'est-ce que l'Istikhara ?", options: ["Prière de consultation", "Prière de la pluie", "Prière du besoin", "Prière du repentir"], correctIndex: 0, explanation: "L'Istikhara est la prière de consultation pour demander la guidance d'Allah avant une décision.", difficulty: 'medium' },
            { id: 46, question: "Que fait-on quand on éternue ?", options: ["Rien", "Dire Alhamdulillah", "Dire Astaghfirullah", "Dire SubhanAllah"], correctIndex: 1, explanation: "On dit 'Alhamdulillah' et l'autre répond 'Yarhamukallah' (Qu'Allah te fasse miséricorde).", difficulty: 'easy' },
            { id: 47, question: "De quel côté commence-t-on les ablutions ?", options: ["Le côté gauche", "Le côté droit", "Peu importe", "Les deux en même temps"], correctIndex: 1, explanation: "La sunna est de commencer par le côté droit (la main droite, le pied droit).", difficulty: 'easy' },
            { id: 48, question: "Qu'est-ce que la Sadaqah ?", options: ["Aumône obligatoire", "Aumône volontaire", "Prière de nuit", "Jeûne volontaire"], correctIndex: 1, explanation: "La Sadaqah est l'aumône volontaire, contrairement à la Zakat qui est obligatoire.", difficulty: 'medium' },
            { id: 49, question: "Quel animal doit être sacrifié pour l'Aqiqa ?", options: ["Un boeuf", "Un ou deux moutons", "Un chameau", "Une chèvre uniquement"], correctIndex: 1, explanation: "L'Aqiqa (sacrifice à la naissance) : 2 moutons pour un garçon, 1 mouton pour une fille.", difficulty: 'hard' },
            { id: 50, question: "Qu'est-ce que le Dhikr ?", options: ["La prière obligatoire", "Le souvenir/mention d'Allah", "L'aumône", "Le jeûne"], correctIndex: 1, explanation: "Le Dhikr est le souvenir d'Allah par des invocations, glorifications et prières.", difficulty: 'easy' },
        ]
    },
    {
        id: 'culture',
        title: "Culture Islamique",
        titleAr: "الثقافة الإسلامية",
        icon: "🕌",
        gradient: ['#0EA5E9', '#0284C7'] as const,
        description: "Histoire, civilisation et culture du monde musulman.",
        questions: [
            { id: 51, question: "En quelle année a eu lieu l'Hégire (migration à Médine) ?", options: ["610 EC", "622 EC", "632 EC", "650 EC"], correctIndex: 1, explanation: "L'Hégire (migration de La Mecque à Médine) a eu lieu en 622 EC et marque le début du calendrier islamique.", difficulty: 'medium' },
            { id: 52, question: "Combien de mois a le calendrier islamique ?", options: ["10", "12", "13", "14"], correctIndex: 1, explanation: "Le calendrier islamique (hijri) a 12 mois lunaires.", difficulty: 'easy' },
            { id: 53, question: "Quels sont les mois sacrés en Islam ?", options: ["Ramadan uniquement", "Dhul Qi'da, Dhul Hijja, Muharram, Rajab", "Les 3 premiers mois", "Sha'ban et Ramadan"], correctIndex: 1, explanation: "Les 4 mois sacrés : Dhul Qi'da, Dhul Hijja, Muharram et Rajab.", difficulty: 'hard' },
            { id: 54, question: "Quelle est la première mosquée construite en Islam ?", options: ["Masjid al-Haram", "Masjid Quba", "Masjid an-Nabawi", "Masjid al-Aqsa"], correctIndex: 1, explanation: "Masjid Quba à Médine est la première mosquée construite par le Prophète ﷺ.", difficulty: 'medium' },
            { id: 55, question: "Combien d'Aïds y a-t-il en Islam ?", options: ["1", "2", "3", "4"], correctIndex: 1, explanation: "2 Aïds : Aïd al-Fitr (fin du Ramadan) et Aïd al-Adha (sacrifice).", difficulty: 'easy' },
            { id: 56, question: "Que signifie 'Subhan Allah' ?", options: ["Allah est le plus grand", "Gloire à Allah", "Louange à Allah", "Au nom d'Allah"], correctIndex: 1, explanation: "'Subhan Allah' signifie 'Gloire à Allah' — glorifier Allah et Le déclarer exempt de tout défaut.", difficulty: 'easy' },
            { id: 57, question: "Quel est le nom de la pierre noire dans la Kaaba ?", options: ["Al-Hajar al-Aswad", "Al-Maqam", "As-Safa", "Al-Marwa"], correctIndex: 0, explanation: "Al-Hajar al-Aswad (la Pierre Noire) est enchâssée dans un coin de la Kaaba.", difficulty: 'medium' },
            { id: 58, question: "Combien de fois fait-on le Tawaf autour de la Kaaba ?", options: ["3 tours", "5 tours", "7 tours", "10 tours"], correctIndex: 2, explanation: "Le Tawaf consiste en 7 tours autour de la Kaaba.", difficulty: 'easy' },
            { id: 59, question: "Qui est Khadija ?", options: ["Fille du Prophète ﷺ", "Première épouse du Prophète ﷺ", "Mère du Prophète ﷺ", "Sœur du Prophète ﷺ"], correctIndex: 1, explanation: "Khadija bint Khuwaylid est la première épouse du Prophète ﷺ et la première personne à embrasser l'Islam.", difficulty: 'easy' },
            { id: 60, question: "Que signifie 'ﷺ' après le nom du Prophète ?", options: ["Paix sur lui", "Qu'Allah le bénisse", "Salla Allahu Alayhi wa Sallam", "Les trois réponses sont correctes"], correctIndex: 3, explanation: "ﷺ = Salla Allahu Alayhi wa Sallam = Que la paix et les bénédictions d'Allah soient sur lui.", difficulty: 'easy' },
        ]
    }
];
