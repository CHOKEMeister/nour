/**
 * Les 5 Piliers de l'Islam — Contenu éducatif complet
 * Pour nouveaux convertis et jeunes musulmans
 */

export interface PillarTopic {
    title: string;
    content: string;
    hadith?: { text: string; source: string };
    verse?: { arabic: string; translation: string; reference: string };
}

export interface PillarQuiz {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
}

export interface Pillar {
    id: number;
    title: string;
    titleAr: string;
    icon: string;
    gradient: readonly [string, string];
    summary: string;
    importance: string;
    topics: PillarTopic[];
    quiz: PillarQuiz[];
}

export const PILLARS: Pillar[] = [
    {
        id: 1,
        title: "La Shahada (Attestation de foi)",
        titleAr: "الشهادة",
        icon: "🤲",
        gradient: ['#6366F1', '#4F46E5'] as const,
        summary: "L'attestation de foi est la porte d'entrée en Islam. C'est le premier et le plus important pilier.",
        importance: "C'est le fondement de toute la vie du musulman. Sans la shahada, aucun acte d'adoration n'est valide.",
        topics: [
            {
                title: "Qu'est-ce que la Shahada ?",
                content: "La Shahada est la déclaration de foi islamique : « Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasulullah » — « J'atteste qu'il n'y a de divinité qu'Allah, et j'atteste que Muhammad est le messager d'Allah. »\n\nCette phrase contient deux parties essentielles :\n\n1. **La ilaha illa Allah** — Il n'y a de dieu qu'Allah. Cela signifie rejeter toute forme d'adoration autre qu'Allah et reconnaître qu'Il est l'Unique digne d'être adoré.\n\n2. **Muhammadun rasulullah** — Muhammad est le messager d'Allah. Cela signifie croire en sa mission prophétique, suivre son enseignement (la Sunna) et l'accepter comme dernier prophète.",
                verse: {
                    arabic: "فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ",
                    translation: "Sache qu'il n'y a de divinité qu'Allah.",
                    reference: "Sourate Muhammad (47:19)"
                }
            },
            {
                title: "Les conditions de la Shahada",
                content: "Pour que la shahada soit valide, elle doit remplir 7 conditions :\n\n1. **Al-'Ilm (La connaissance)** — Connaître le sens de la shahada.\n2. **Al-Yaqin (La certitude)** — Être certain de sa véracité sans douter.\n3. **Al-Qabul (L'acceptation)** — Accepter ce qu'elle implique.\n4. **Al-Inqiyad (La soumission)** — S'y soumettre en actes.\n5. **As-Sidq (La sincérité)** — La prononcer avec honnêteté.\n6. **Al-Ikhlas (La pureté d'intention)** — Le faire uniquement pour Allah.\n7. **Al-Mahabbah (L'amour)** — Aimer ce qu'elle implique.",
                hadith: {
                    text: "Quiconque dit « La ilaha illa Allah » avec sincérité entrera au Paradis.",
                    source: "Rapporté par Al-Bukhari"
                }
            },
            {
                title: "Comment prononcer la Shahada",
                content: "Pour embrasser l'Islam, il suffit de prononcer la shahada avec sincérité et conviction :\n\n🗣️ **En arabe** : أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ\n\n📝 **Translittération** : Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasulullah.\n\n🇫🇷 **Traduction** : J'atteste qu'il n'y a de divinité qu'Allah, et j'atteste que Muhammad est le messager d'Allah.\n\n✅ Il est recommandé (mais pas obligatoire) de :\n- Se laver (prendre un bain/ghusl)\n- Avoir des témoins musulmans\n- Apprendre les bases de la prière ensuite"
            }
        ],
        quiz: [
            {
                question: "Combien de parties contient la Shahada ?",
                options: ["1", "2", "3", "5"],
                correctIndex: 1,
                explanation: "La Shahada contient 2 parties : l'attestation de l'unicité d'Allah et l'attestation que Muhammad ﷺ est Son messager."
            },
            {
                question: "Quelle condition signifie 'la pureté d'intention' ?",
                options: ["Al-'Ilm", "Al-Ikhlas", "Al-Qabul", "As-Sidq"],
                correctIndex: 1,
                explanation: "Al-Ikhlas (الإخلاص) signifie la pureté d'intention : prononcer la shahada uniquement pour Allah."
            },
            {
                question: "Que signifie « La ilaha illa Allah » ?",
                options: ["Allah est le plus grand", "Il n'y a de divinité qu'Allah", "Gloire à Allah", "Merci à Allah"],
                correctIndex: 1,
                explanation: "« La ilaha illa Allah » signifie « Il n'y a de divinité qu'Allah » — le fondement du monothéisme islamique (Tawhid)."
            }
        ]
    },
    {
        id: 2,
        title: "La Salat (La Prière)",
        titleAr: "الصلاة",
        icon: "🕌",
        gradient: ['#10B981', '#059669'] as const,
        summary: "La prière est le deuxième pilier de l'Islam. C'est le lien direct entre le serviteur et son Seigneur.",
        importance: "La prière est l'acte le plus important après la shahada. C'est le premier acte sur lequel le serviteur sera interrogé le Jour du Jugement.",
        topics: [
            {
                title: "Les 5 prières quotidiennes",
                content: "L'Islam prescrit 5 prières quotidiennes à des moments précis :\n\n🌅 **Fajr** (l'Aube) — 2 unités (rakat)\n☀️ **Dhuhr** (le Midi) — 4 unités\n🌤️ **Asr** (l'Après-midi) — 4 unités\n🌇 **Maghrib** (le Coucher du soleil) — 3 unités\n🌙 **Isha** (la Nuit) — 4 unités\n\n**Total : 17 unités par jour.**\n\nChaque prière a un temps déterminé qui commence et finit à un moment précis. L'app Nour calcule ces heures pour votre position.",
                hadith: {
                    text: "Le Prophète ﷺ a dit : « La première chose sur laquelle le serviteur sera interrogé le Jour du Jugement, c'est la prière. »",
                    source: "Rapporté par At-Tirmidhi"
                }
            },
            {
                title: "Les conditions de la prière",
                content: "Avant de prier, assurez-vous de remplir ces conditions :\n\n1. **L'intention (Niyyah)** — Dans le cœur, pas à voix haute\n2. **La pureté rituelle (Tahara)** — Avoir fait ses ablutions (wudu)\n3. **La pureté du lieu** — Prier dans un endroit propre\n4. **La pureté des vêtements** — Porter des vêtements propres\n5. **Couvrir la 'Awra** — Hommes : du nombril aux genoux; Femmes : tout le corps sauf le visage et les mains\n6. **Faire face à la Qibla** — Se tourner vers la Kaaba à La Mecque\n7. **Le temps de la prière** — Chaque prière a son heure spécifique",
                verse: {
                    arabic: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
                    translation: "La prière est pour les croyants une obligation à des temps déterminés.",
                    reference: "Sourate An-Nisa (4:103)"
                }
            },
            {
                title: "Les ablutions (Wudu)",
                content: "Les ablutions sont la purification rituelle avant la prière :\n\n1. **Intention** — Dans le cœur\n2. **Bismillah** — Dire « Au nom d'Allah »\n3. **Laver les mains** — 3 fois\n4. **Rincer la bouche** — 3 fois\n5. **Rincer le nez** — 3 fois (aspirer et rejeter)\n6. **Laver le visage** — 3 fois\n7. **Laver les bras** — Jusqu'aux coudes, 3 fois, en commençant par le droit\n8. **Essuyer la tête** — Une fois, d'avant en arrière\n9. **Essuyer les oreilles** — Une fois\n10. **Laver les pieds** — Jusqu'aux chevilles, 3 fois, en commençant par le droit\n\n💡 L'app Nour a un guide visuel étape par étape dans la section Tutorials !"
            }
        ],
        quiz: [
            {
                question: "Combien de prières obligatoires y a-t-il par jour ?",
                options: ["3", "4", "5", "7"],
                correctIndex: 2,
                explanation: "Il y a 5 prières obligatoires : Fajr, Dhuhr, Asr, Maghrib et Isha."
            },
            {
                question: "Combien de rakat a la prière de Maghrib ?",
                options: ["2", "3", "4", "5"],
                correctIndex: 1,
                explanation: "La prière de Maghrib comporte 3 rakat (unités de prière)."
            },
            {
                question: "Quelle est la première condition de la prière ?",
                options: ["Les ablutions", "L'intention", "La Qibla", "Les vêtements propres"],
                correctIndex: 1,
                explanation: "L'intention (Niyyah) est la première condition. Elle se fait dans le cœur, pas à voix haute."
            }
        ]
    },
    {
        id: 3,
        title: "La Zakat (L'Aumône obligatoire)",
        titleAr: "الزكاة",
        icon: "💰",
        gradient: ['#F59E0B', '#D97706'] as const,
        summary: "La Zakat purifie les biens du musulman et aide les plus démunis de la communauté.",
        importance: "La Zakat est mentionnée dans le Coran presque autant que la prière, soulignant son importance dans la vie du musulman.",
        topics: [
            {
                title: "Qu'est-ce que la Zakat ?",
                content: "La Zakat est un impôt religieux obligatoire sur la richesse. Le mot « Zakat » signifie « purification » et « croissance ».\n\n📊 **Taux** : 2,5% de l'épargne annuelle (après avoir atteint le Nisab)\n\n💰 **Nisab** : Le seuil minimum à partir duquel la Zakat est due (~85g d'or ou ~595g d'argent).\n\n📅 **Quand** : Une fois par an lunaire (hijri), sur la richesse épargnée pendant un an.\n\n**Qui doit payer ?** Tout musulman adulte, sain d'esprit, dont la richesse dépasse le Nisab pendant un an.",
                verse: {
                    arabic: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ",
                    translation: "Accomplissez la prière et acquittez-vous de la Zakat.",
                    reference: "Sourate Al-Baqarah (2:43)"
                }
            },
            {
                title: "Les 8 catégories de bénéficiaires",
                content: "Le Coran désigne 8 catégories de personnes éligibles à la Zakat :\n\n1. **Les pauvres (Al-Fuqara)** — Ceux qui n'ont pas le minimum vital\n2. **Les nécessiteux (Al-Masakin)** — Ceux dont les revenus ne couvrent pas les besoins\n3. **Les collecteurs de Zakat** — Ceux chargés de la collecter et distribuer\n4. **Les cœurs à gagner** — Nouveaux convertis ou personnes inclinées vers l'Islam\n5. **L'affranchissement des esclaves** — Libérer les captifs\n6. **Les endettés** — Ceux accablés par les dettes\n7. **Dans le sentier d'Allah** — Efforts pour la cause d'Allah\n8. **Le voyageur en détresse** — Le voyageur qui manque de moyens",
                verse: {
                    arabic: "إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ",
                    translation: "Les aumônes sont destinées aux pauvres et aux nécessiteux...",
                    reference: "Sourate At-Tawbah (9:60)"
                }
            },
            {
                title: "Zakat al-Fitr",
                content: "En plus de la Zakat annuelle, il existe la **Zakat al-Fitr** :\n\n🌙 **Quand** : À la fin du Ramadan, avant la prière de l'Aïd\n👨‍👩‍👧‍👦 **Qui** : Chaque membre de la famille\n📦 **Montant** : ~1 Sa' de nourriture de base (≈ 2,5-3 kg de céréales) ou son équivalent monétaire (~7-10€)\n🎯 **But** : Purifier le jeûne et nourrir les pauvres le jour de l'Aïd\n\n💡 C'est obligatoire même pour les enfants — les parents paient en leur nom."
            }
        ],
        quiz: [
            {
                question: "Quel est le taux de la Zakat sur l'épargne ?",
                options: ["1%", "2,5%", "5%", "10%"],
                correctIndex: 1,
                explanation: "Le taux de la Zakat est de 2,5% de l'épargne qui dépasse le Nisab pendant un an."
            },
            {
                question: "Combien de catégories de bénéficiaires désigne le Coran ?",
                options: ["4", "6", "8", "10"],
                correctIndex: 2,
                explanation: "Le Coran (9:60) mentionne 8 catégories : les pauvres, nécessiteux, collecteurs, cœurs à gagner, esclaves, endettés, sentier d'Allah, voyageurs."
            }
        ]
    },
    {
        id: 4,
        title: "Le Sawm (Le Jeûne du Ramadan)",
        titleAr: "الصوم",
        icon: "🌙",
        gradient: ['#8B5CF6', '#7C3AED'] as const,
        summary: "Le jeûne du mois de Ramadan est un pilier qui purifie l'âme et rapproche d'Allah.",
        importance: "Le Ramadan est le mois où le Coran a été révélé. Le jeûne développe la piété, la patience et la compassion.",
        topics: [
            {
                title: "Les règles du jeûne",
                content: "Le jeûne du Ramadan signifie s'abstenir du lever au coucher du soleil :\n\n🚫 **Ce qui est interdit pendant le jeûne** :\n- Manger et boire\n- Relations conjugales\n- Fumer\n\n✅ **Ce qui est autorisé** :\n- Se brosser les dents (sans avaler)\n- Prendre une douche\n- Recevoir des injections médicales (sans nutrition)\n\n⏰ **Horaires** :\n- **Suhur** : Repas avant le Fajr (fortement recommandé)\n- **Iftar** : Rupture du jeûne au Maghrib (recommandé avec des dattes et de l'eau)\n\n💡 L'intention doit être faite la veille ou avant le Fajr.",
                hadith: {
                    text: "Quiconque jeûne le Ramadan avec foi et espoir de récompense, ses péchés antérieurs seront pardonnés.",
                    source: "Rapporté par Al-Bukhari et Muslim"
                }
            },
            {
                title: "Qui est exempté ?",
                content: "Certaines personnes sont exemptées du jeûne :\n\n🤒 **Exemptions temporaires** (doivent rattraper les jours) :\n- Le voyageur\n- Le malade (maladie temporaire)\n- La femme enceinte ou allaitante (si risque)\n- La femme en période de menstruation\n\n👴 **Exemptions permanentes** (doivent nourrir un pauvre/jour) :\n- La personne âgée incapable de jeûner\n- Le malade chronique sans espoir de guérison\n\n👶 **Non-obligatoire** :\n- Les enfants (avant la puberté, mais encouragé)\n- Les personnes non-musulmanes",
                verse: {
                    arabic: "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ",
                    translation: "Le mois de Ramadan au cours duquel le Coran a été révélé.",
                    reference: "Sourate Al-Baqarah (2:185)"
                }
            },
            {
                title: "Les bienfaits spirituels",
                content: "Le Ramadan offre des bienfaits immenses :\n\n🤲 **Spirituels** :\n- Développe la Taqwa (conscience d'Allah)\n- Pardonne les péchés passés\n- Les portes du Paradis sont ouvertes\n- Les portes de l'Enfer sont fermées\n- Les démons sont enchaînés\n\n🧠 **Personnels** :\n- Renforce la volonté et la discipline\n- Développe l'empathie pour les pauvres\n- Améliore la santé (détox naturelle)\n\n✨ **La Nuit du Destin (Laylat al-Qadr)** :\nDurante les 10 dernières nuits, une nuit vaut mieux que 1000 mois !\nLe Prophète ﷺ la cherchait les nuits impaires (21, 23, 25, 27, 29)."
            }
        ],
        quiz: [
            {
                question: "Pendant combien de temps dure le jeûne quotidien ?",
                options: ["Du Fajr au Dhuhr", "Du Fajr au Maghrib", "Du lever au coucher du soleil", "24 heures"],
                correctIndex: 1,
                explanation: "Le jeûne dure du Fajr (aube) au Maghrib (coucher du soleil), soit de l'appel à la prière du Fajr à celui du Maghrib."
            },
            {
                question: "Que vaut la Nuit du Destin (Laylat al-Qadr) ?",
                options: ["100 jours", "1 an", "Mieux que 1000 mois", "10 Ramadans"],
                correctIndex: 2,
                explanation: "Le Coran dit : « La Nuit du Destin est meilleure que mille mois. » (Sourate Al-Qadr, 97:3)"
            }
        ]
    },
    {
        id: 5,
        title: "Le Hajj (Le Pèlerinage)",
        titleAr: "الحج",
        icon: "🕋",
        gradient: ['#EF4444', '#DC2626'] as const,
        summary: "Le pèlerinage à La Mecque est obligatoire une fois dans la vie pour ceux qui en ont les moyens.",
        importance: "Le Hajj réunit tous les musulmans du monde entier devant Allah, sans distinction de race, richesse ou statut social.",
        topics: [
            {
                title: "Qu'est-ce que le Hajj ?",
                content: "Le Hajj est le pèlerinage annuel à La Mecque (Arabie Saoudite). Il se déroule du 8 au 13 Dhul Hijjah, le dernier mois du calendrier islamique.\n\n📋 **Conditions d'obligation** :\n1. Être musulman\n2. Être adulte (pubère)\n3. Être sain d'esprit\n4. Avoir les moyens financiers et physiques\n5. Le chemin doit être sûr\n\n🔁 **Fréquence** : Obligatoire **une seule fois** dans la vie.\n\n💡 La 'Umra (petit pèlerinage) peut être faite à tout moment de l'année.",
                verse: {
                    arabic: "وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا",
                    translation: "C'est un devoir envers Allah pour les gens qui en ont les moyens, d'aller faire le pèlerinage de la Maison.",
                    reference: "Sourate Aal-Imran (3:97)"
                }
            },
            {
                title: "Les étapes du Hajj",
                content: "Le Hajj se déroule en plusieurs étapes :\n\n**Jour 1 — 8 Dhul Hijjah** :\n1. Entrer en état d'Ihram (vêtements blancs, intention)\n2. Se rendre à Mina et y passer la nuit\n\n**Jour 2 — 9 Dhul Hijjah (Jour d'Arafat)** :\n3. Station à Arafat — le pilier essentiel 🤲\n4. Passer la nuit à Muzdalifa\n\n**Jour 3 — 10 Dhul Hijjah (Aïd al-Adha)** :\n5. Lapidation de Jamrat al-Aqaba\n6. Sacrifice d'un animal\n7. Se raser/couper les cheveux\n8. Tawaf al-Ifada (circumambulation de la Kaaba)\n9. Sa'i (entre Safa et Marwa)\n\n**Jours 4-6** :\n10. Lapidation des 3 Jamarat\n11. Tawaf al-Wada (circumambulation d'adieu)",
                hadith: {
                    text: "Le Hajj accepté n'a d'autre récompense que le Paradis.",
                    source: "Rapporté par Al-Bukhari et Muslim"
                }
            },
            {
                title: "L'Ihram et ses interdits",
                content: "L'Ihram est l'état sacré dans lequel le pèlerin entre avant le Hajj :\n\n👔 **Vêtements d'Ihram** :\n- Hommes : Deux draps blancs non cousus (Izar + Rida)\n- Femmes : Vêtements habituels modestes (visage découvert)\n\n🚫 **Interdits en état d'Ihram** :\n- Se couper les cheveux ou les ongles\n- Se parfumer\n- Relations conjugales\n- Chasser des animaux\n- Se couvrir la tête (hommes)\n- Porter des gants (femmes)\n\n🗣️ **La Talbiyah** (à répéter constamment) :\n« Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Inna al-hamda wan-ni'mata laka wal-mulk, la sharika lak. »\n\n🇫🇷 « Me voici, ô Allah, me voici. Me voici, Tu n'as pas d'associé. À Toi la louange, la grâce et la royauté. Tu n'as pas d'associé. »"
            }
        ],
        quiz: [
            {
                question: "Combien de fois le Hajj est-il obligatoire ?",
                options: ["Chaque année", "Tous les 5 ans", "Une seule fois dans la vie", "Deux fois"],
                correctIndex: 2,
                explanation: "Le Hajj est obligatoire une seule fois dans la vie, pour ceux qui en ont les moyens physiques et financiers."
            },
            {
                question: "Quel jour est le pilier essentiel du Hajj ?",
                options: ["8 Dhul Hijjah (Mina)", "9 Dhul Hijjah (Arafat)", "10 Dhul Hijjah (Aïd)", "13 Dhul Hijjah"],
                correctIndex: 1,
                explanation: "Le jour d'Arafat (9 Dhul Hijjah) est le pilier essentiel du Hajj. Le Prophète ﷺ a dit : « Le Hajj, c'est Arafat. »"
            },
            {
                question: "Que signifie « Labbayk Allahumma labbayk » ?",
                options: ["Allah est le plus grand", "Au nom d'Allah", "Me voici, ô Allah, me voici", "La paix soit sur vous"],
                correctIndex: 2,
                explanation: "La Talbiyah « Labbayk Allahumma labbayk » signifie « Me voici, ô Allah, me voici » — l'expression de réponse à l'appel d'Allah."
            }
        ]
    }
];
