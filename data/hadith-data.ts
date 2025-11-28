
import { Hadith } from '../types.ts';

export const HADITHS: Hadith[] = [
    { 
        id: 1, 
        text: "Les actions ne valent que par leurs intentions, et chacun n'aura pour lui que ce qu'il a eu l'intention de faire.", 
        arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى", 
        source: "Al-Bukhārī, 1", 
        grade: "Sahih",
        category: 'faith',
        tags: ['intention', 'niyya', 'fondement']
    },
    { 
        id: 2, 
        text: "Aucun de vous ne sera véritablement croyant tant qu'il n'aimera pas pour son frère ce qu'il aime pour lui-même.", 
        arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", 
        source: "Al-Bukhārī, 13", 
        grade: "Sahih",
        category: 'manners',
        tags: ['fraternité', 'amour', 'communauté']
    },
    { 
        id: 3, 
        text: "Celui qui ne remercie pas les gens ne remercie pas Allah.", 
        arabic: "مَنْ لَمْ يَشْكُرِ النَّاسَ لَمْ يَشْكُرِ اللَّهَ", 
        source: "At-Tirmidhī, 1954", 
        grade: "Sahih",
        category: 'manners',
        tags: ['gratitude', 'remerciement', 'social']
    },
    { 
        id: 4, 
        text: "La propreté est la moitié de la foi.", 
        arabic: "الطُّهُورُ شَطْرُ الْإِيمَانِ", 
        source: "Muslim, 223", 
        grade: "Sahih",
        category: 'worship',
        tags: ['pureté', 'hygiène', 'foi']
    },
    { 
        id: 5, 
        text: "Le meilleur d'entre vous est celui qui est le meilleur avec sa famille.", 
        arabic: "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي", 
        source: "At-Tirmidhī, 3895", 
        grade: "Sahih",
        category: 'family',
        tags: ['famille', 'épouse', 'comportement']
    },
    { 
        id: 6, 
        text: "Un mot aimable est une charité.", 
        arabic: "وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", 
        source: "Al-Bukhārī, 2989", 
        grade: "Sahih",
        category: 'manners',
        tags: ['sadaqa', 'parole', 'gentillesse']
    },
    { 
        id: 7, 
        text: "Ceux qui sont miséricordieux, le Tout-Miséricordieux leur fera miséricorde. Soyez miséricordieux envers ceux qui sont sur la terre, Celui qui est au ciel vous fera miséricorde.", 
        arabic: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ", 
        source: "At-Tirmidhī, 1924", 
        grade: "Sahih",
        category: 'heart',
        tags: ['miséricorde', 'pitié', 'douceur']
    },
    { 
        id: 8, 
        text: "Facilitez les choses et ne les rendez pas difficiles. Annoncez la bonne nouvelle et ne faites pas fuir les gens.", 
        arabic: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا", 
        source: "Al-Bukhārī, 69", 
        grade: "Sahih",
        category: 'manners',
        tags: ['facilité', 'dawa', 'sagesse']
    },
    { 
        id: 9, 
        text: "L'acte le plus aimé d'Allah est le plus constant, même s'il est minime.", 
        arabic: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ", 
        source: "Al-Bukhārī, 6464", 
        grade: "Sahih",
        category: 'worship',
        tags: ['constance', 'habitude', 'prière']
    },
    { 
        id: 10, 
        text: "Le fort n'est pas celui qui terrasse les gens. Le fort est celui qui se maîtrise quand il est en colère.", 
        arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", 
        source: "Al-Bukhārī, 6114", 
        grade: "Sahih",
        category: 'heart',
        tags: ['colère', 'maîtrise de soi', 'force']
    },
    { 
        id: 11, 
        text: "Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis.", 
        arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ", 
        source: "Muslim, 2699", 
        grade: "Sahih",
        category: 'knowledge',
        tags: ['science', 'savoir', 'paradis']
    },
    { 
        id: 12, 
        text: "Crains Allah où que tu sois, fais suivre la mauvaise action par une bonne action qui l'effacera, et comporte-toi avec les gens avec un bon caractère.", 
        arabic: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ", 
        source: "At-Tirmidhī, 1987", 
        grade: "Hasan",
        category: 'manners',
        tags: ['piété', 'taqwa', 'caractère']
    },
    { 
        id: 13, 
        text: "L'œil est une vérité (le mauvais œil existe).", 
        arabic: "الْعَيْنُ حَقٌّ", 
        source: "Al-Bukhārī, 5740", 
        grade: "Sahih",
        category: 'faith',
        tags: ['protection', 'mauvais œil']
    },
    { 
        id: 14, 
        text: "Le croyant est pour le croyant comme un édifice dont les briques se soutiennent les unes les autres.", 
        arabic: "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا", 
        source: "Al-Bukhārī, 481", 
        grade: "Sahih",
        category: 'manners',
        tags: ['unité', 'solidarité', 'ummah']
    },
    { 
        id: 15, 
        text: "Par Celui qui tient mon âme dans Sa main, vous n'entrerez pas au Paradis tant que vous ne croirez pas, et vous ne croirez pas tant que vous ne vous aimerez pas.", 
        arabic: "وَالَّذِي نَفْسِي بِيَدِهِ لَا تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا، وَلَا تُؤْمِنُوا حَتَّى تَحَابُّوا", 
        source: "Muslim, 54", 
        grade: "Sahih",
        category: 'heart',
        tags: ['amour', 'foi', 'paradis']
    }
];
