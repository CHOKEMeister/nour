// ─── MINI TAFSIR DES SOURATES COURTES ─────────────────────────
export interface TafsirVerse {
    number: number;
    arabic: string;
    translation: string;
    tafsir: string;
}

export interface SurahTafsir {
    id: number;
    name: string;
    nameAr: string;
    revelation: 'Mecquoise' | 'Médinoise';
    versesCount: number;
    theme: string;
    context: string;
    verses: TafsirVerse[];
    mainLessons: string[];
}

export const SURAHS_TAFSIR: SurahTafsir[] = [
    {
        id: 114,
        name: 'An-Nas',
        nameAr: 'النَّاس',
        revelation: 'Mecquoise',
        versesCount: 6,
        theme: 'Protection contre le mal',
        context: 'Sourate de protection avec Al-Falaq. Elles sont appelées les "Mu\'awwidhatayn" (les 2 protectrices).',
        verses: [
            { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', translation: 'Dis : Je cherche refuge auprès du Seigneur des hommes', tafsir: 'Allah est décrit comme Rabb (Seigneur), Malik (Roi), et Ilah (Dieu) des hommes — trois attributs de protection totale.' },
            { number: 2, arabic: 'مَلِكِ النَّاسِ', translation: 'Le Roi des hommes', tafsir: 'Il est le Souverain absolu qui a autorité sur toute la création.' },
            { number: 3, arabic: 'إِلَـٰهِ النَّاسِ', translation: 'Le Dieu des hommes', tafsir: 'Il est le seul digne d\'adoration, Celui vers qui tout retourne.' },
            { number: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', translation: 'Contre le mal du tentateur qui se dérobe', tafsir: 'Al-Waswas : le Shaytan qui murmure puis se retire quand on mentionne Allah. Le dhikr est l\'arme.' },
            { number: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', translation: 'Qui murmure dans les poitrines des gens', tafsir: 'Les murmures touchent le cœur. La poitrine (sadr) est le siège des intentions.' },
            { number: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', translation: 'Qu\'il soit djinn ou humain', tafsir: 'Le mal peut venir des djinns (tentations invisibles) et des humains (mauvaises influences visibles).' },
        ],
        mainLessons: ['Le dhikr est la meilleure protection', 'Le mal peut venir de sources visibles et invisibles', 'Se réfugier auprès d\'Allah dans les 3 dimensions : Rabb, Malik, Ilah'],
    },
    {
        id: 113,
        name: 'Al-Falaq',
        nameAr: 'الفَلَق',
        revelation: 'Mecquoise',
        versesCount: 5,
        theme: 'Protection contre les maux extérieurs',
        context: 'Avec An-Nas, elles forment les Mu\'awwidhatayn que le Prophète ﷺ récitait chaque nuit avant de dormir.',
        verses: [
            { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', translation: 'Dis : Je cherche refuge auprès du Seigneur de l\'aube', tafsir: 'Al-Falaq : l\'aube, symbole de la lumière qui dissipe les ténèbres. Allah fait jaillir la lumière des ténèbres.' },
            { number: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', translation: 'Contre le mal de ce qu\'Il a créé', tafsir: 'Protection générale contre tout mal dans la création : animaux, êtres humains, djinns, maladies, catastrophes.' },
            { number: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', translation: 'Contre le mal de l\'obscurité quand elle s\'intensifie', tafsir: 'La nuit est un moment où les dangers se multiplient. Protection contre les méfaits nocturnes.' },
            { number: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', translation: 'Contre le mal de celles qui soufflent sur les nœuds', tafsir: 'Référence à la sorcellerie. Le Coran est la meilleure protection contre la magie.' },
            { number: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', translation: 'Contre le mal de l\'envieux quand il envie', tafsir: 'La jalousie est destructrice. Le croyant se protège en se réfugiant auprès d\'Allah.' },
        ],
        mainLessons: ['La lumière (Falaq) dissipe les ténèbres du mal', 'Protection contre 4 types de mal : création, obscurité, sorcellerie, jalousie', 'Réciter matin et soir pour une protection constante'],
    },
    {
        id: 112,
        name: 'Al-Ikhlas',
        nameAr: 'الإخلاص',
        revelation: 'Mecquoise',
        versesCount: 4,
        theme: 'Unicité absolue d\'Allah (Tawhid)',
        context: 'Équivalente à un tiers du Coran. Le Prophète ﷺ a dit : "Par Celui qui détient mon âme, elle équivaut au tiers du Coran."',
        verses: [
            { number: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', translation: 'Dis : Il est Allah, Unique', tafsir: 'Ahad : pas juste "un" mais absolument Unique dans Son essence, Ses attributs et Ses actes. Rien ne Lui ressemble.' },
            { number: 2, arabic: 'اللَّهُ الصَّمَدُ', translation: 'Allah, le Seul Recours', tafsir: 'As-Samad : Celui vers qui tout se tourne. Il n\'a besoin de personne, mais toute la création a besoin de Lui.' },
            { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', translation: 'Il n\'a pas engendré et n\'a pas été engendré', tafsir: 'Réfutation de toute idée d\'enfant ou de parent divin. Allah est au-delà de toute reproduction.' },
            { number: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', translation: 'Et nul n\'est égal à Lui', tafsir: 'Kufuwan : pas d\'équivalent, de pareil ou de rival. C\'est la conclusion parfaite du Tawhid.' },
        ],
        mainLessons: ['Cette sourate résume tout le Tawhid en 4 versets', 'La réciter 3 fois = récompense de la lecture du Coran entier', 'C\'est la réponse aux chrétiens, polythéistes et tous ceux qui questionnent la nature d\'Allah'],
    },
    {
        id: 111,
        name: 'Al-Masad',
        nameAr: 'المَسَد',
        revelation: 'Mecquoise',
        versesCount: 5,
        theme: 'La fin des ennemis de l\'Islam',
        context: 'Révélée quand Abu Lahab dit au Prophète ﷺ : "Que tu périsses !" Allah répondit par cette sourate.',
        verses: [
            { number: 1, arabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', translation: 'Que périssent les mains d\'Abu Lahab et qu\'il périsse', tafsir: 'Ses mains (efforts) et lui-même sont voués à la perdition. Ses richesses ne le sauveront pas.' },
            { number: 2, arabic: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ', translation: 'Ni ses biens ni ses gains ne lui serviront', tafsir: 'L\'argent et le pouvoir mondain sont inutiles face au décret d\'Allah.' },
            { number: 3, arabic: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ', translation: 'Il sera brûlé dans un feu ardent', tafsir: 'Ironie : Abu Lahab ("père de la flamme") finira dans les flammes de l\'Enfer.' },
            { number: 4, arabic: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ', translation: 'Et sa femme, porteuse de bois', tafsir: 'Umm Jamil jetait des épines sur le chemin du Prophète ﷺ. Son châtiment reflète ses actes.' },
            { number: 5, arabic: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ', translation: 'À son cou une corde de fibres', tafsir: 'Le collier de luxe qu\'elle portait sera remplacé par une corde. Les apparences mondaines ne valent rien.' },
        ],
        mainLessons: ['La richesse et le pouvoir ne protègent pas de la punition divine', 'Quiconque combat la vérité sera vaincu', 'La justice divine est parfaite et proportionnelle'],
    },
    {
        id: 110,
        name: 'An-Nasr',
        nameAr: 'النَّصر',
        revelation: 'Médinoise',
        versesCount: 3,
        theme: 'La victoire et le départ du Prophète ﷺ',
        context: 'Dernière sourate complète révélée. Considérée comme l\'annonce du départ proche du Prophète ﷺ. Après la conquête de La Mecque.',
        verses: [
            { number: 1, arabic: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ', translation: 'Lorsque vient le secours d\'Allah et la victoire', tafsir: 'An-Nasr (secours) et Al-Fath (victoire) — la conquête de La Mecque en l\'an 8 de l\'Hégire.' },
            { number: 2, arabic: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا', translation: 'Et que tu vois les gens entrer en foule dans la religion d\'Allah', tafsir: 'Des tribus entières embrassèrent l\'Islam après la conquête de La Mecque. La da\'wah porte ses fruits.' },
            { number: 3, arabic: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا', translation: 'Alors glorifie ton Seigneur, loue-Le et implore Son pardon. Il est le Grand Accueillant au repentir', tafsir: 'Même après la victoire, l\'humilité et l\'istighfar. La réussite vient d\'Allah, pas de nous.' },
        ],
        mainLessons: ['La victoire appartient à Allah, pas aux hommes', 'Après le succès, redoubler d\'humilité et d\'istighfar', 'Cette sourate annonce que la mission approche de sa fin'],
    },
];
