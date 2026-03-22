// Bienfaits spirituels et moments recommandés pour les 114 sourates du Coran
// Basé sur les enseignements authentiques et traditions islamiques

export interface SurahBenefit {
    surahId: number;
    surahName: string;
    benefits: string[];
    recommendedTimes: string[];
    virtues: string;
    specialOccasions?: string[];
}

export const SURAH_BENEFITS: SurahBenefit[] = [
    {
        surahId: 1,
        surahName: "Al-Fatiha",
        benefits: ["Guérison du corps et de l'âme", "Protection contre le mal", "Réponse aux invocations", "Lumière dans le cœur"],
        recommendedTimes: ["Avant chaque prière (obligatoire)", "En cas de maladie", "Pour toute demande à Allah", "Après Fajr et Maghrib"],
        virtues: "C'est la 'Mère du Livre', une sourate sans laquelle la prière n'est pas valide. Le Prophète ﷺ l'a appelée 'Ash-Shifa' (la guérison).",
        specialOccasions: ["Roqya (guérison spirituelle)", "Avant un voyage", "En cas de difficultés"]
    },
    {
        surahId: 2,
        surahName: "Al-Baqarah",
        benefits: ["Protection du foyer contre Satan", "Baraka (bénédiction) dans la maison", "Éloigne les démons", "Augmente la provision"],
        recommendedTimes: ["Le soir avant de dormir", "Le vendredi", "Régulièrement dans la maison"],
        virtues: "Le Prophète ﷺ a dit : 'Ne transformez pas vos maisons en tombeaux. Satan fuit la maison où Sourate Al-Baqara est récitée.'",
        specialOccasions: ["Emménagement dans une nouvelle maison", "Protection de la famille"]
    },
    {
        surahId: 3,
        surahName: "Ali 'Imran",
        benefits: ["Force dans la foi", "Protection le Jour du Jugement", "Intercession", "Guidance"],
        recommendedTimes: ["Après Fajr", "Le vendredi", "En période de doute"],
        virtues: "Al-Baqarah et Ali 'Imran viendront le Jour de la Résurrection comme deux nuages pour protéger celui qui les récitait.",
        specialOccasions: ["Renforcement de la foi", "Temps d'épreuve"]
    },
    {
        surahId: 4,
        surahName: "An-Nisa",
        benefits: ["Justice et équité", "Protection des droits", "Harmonie familiale", "Sagesse dans les relations"],
        recommendedTimes: ["Lors de décisions importantes", "En cas de conflits familiaux"],
        virtues: "Sourate qui établit les droits et devoirs dans la société islamique, particulièrement envers les femmes et les orphelins.",
        specialOccasions: ["Médiation familiale", "Recherche de justice"]
    },
    {
        surahId: 5,
        surahName: "Al-Ma'idah",
        benefits: ["Respect des engagements", "Purification spirituelle", "Renforcement de la foi"],
        recommendedTimes: ["Avant de prendre un engagement", "Lors de repas communautaires"],
        virtues: "Dernière sourate révélée contenant des règles importantes pour la communauté musulmane.",
        specialOccasions: ["Pactes et contrats", "Réconciliation"]
    },
    {
        surahId: 6,
        surahName: "Al-An'am",
        benefits: ["Renforcement du Tawhid", "Clarté dans la foi", "Protection contre le shirk"],
        recommendedTimes: ["Étude du Tawhid", "Réflexion sur la création"],
        virtues: "Révélée en une seule fois, accompagnée de 70 000 anges. Établit les fondements du monothéisme.",
        specialOccasions: ["Enseignement de la foi", "Réfutation du polythéisme"]
    },
    {
        surahId: 7,
        surahName: "Al-A'raf",
        benefits: ["Leçons des nations passées", "Patience dans l'épreuve", "Espoir en la miséricorde d'Allah"],
        recommendedTimes: ["Moments de réflexion", "Étude de l'histoire islamique"],
        virtues: "Raconte les histoires des prophètes comme leçons pour l'humanité.",
        specialOccasions: ["Recherche de leçons historiques", "Renforcement de la patience"]
    },
    {
        surahId: 8,
        surahName: "Al-Anfal",
        benefits: ["Courage dans la foi", "Confiance en Allah", "Unité de la communauté"],
        recommendedTimes: ["Face aux défis", "En période de difficulté collective"],
        virtues: "Révélée après la bataille de Badr, enseigne la confiance totale en Allah.",
        specialOccasions: ["Épreuves collectives", "Renforcement de l'unité"]
    },
    {
        surahId: 9,
        surahName: "At-Tawbah",
        benefits: ["Repentir sincère", "Fermeté dans la foi", "Clarté sur l'hypocrisie"],
        recommendedTimes: ["Lors du repentir", "Recherche de sincérité"],
        virtues: "Seule sourate sans Bismillah, commence par un avertissement solennel.",
        specialOccasions: ["Tawbah (repentir)", "Purification du cœur"]
    },
    {
        surahId: 10,
        surahName: "Yunus",
        benefits: ["Espoir en la miséricorde divine", "Patience", "Confiance en Allah"],
        recommendedTimes: ["En cas de désespoir", "Recherche de guidance"],
        virtues: "Contient l'invocation du Prophète Yunus (as) qui est exaucée.",
        specialOccasions: ["Moments de détresse", "Recherche de sauvetage"]
    },
    {
        surahId: 11,
        surahName: "Hud",
        benefits: ["Patience dans la da'wah", "Fermeté sur le Haqq", "Endurance"],
        recommendedTimes: ["Face à l'opposition", "Lors de la prédication"],
        virtues: "Le Prophète ﷺ a dit que cette sourate l'a fait vieillir tant les récits sont émouvants.",
        specialOccasions: ["Appel à l'Islam", "Épreuves de la foi"]
    },
    {
        surahId: 12,
        surahName: "Yusuf",
        benefits: ["Patience dans l'épreuve", "Beauté du caractère", "Pardon", "Confiance en Allah"],
        recommendedTimes: ["En cas d'injustice", "Épreuves familiales", "Recherche de patience"],
        virtues: "Appelée 'la meilleure des histoires', enseignement complet sur la patience et la providence divine.",
        specialOccasions: ["Injustice", "Trahison", "Séparation familiale"]
    },
    {
        surahId: 13,
        surahName: "Ar-Ra'd",
        benefits: ["Méditation sur la création", "Apaisement du cœur", "Renforcement de la foi"],
        recommendedTimes: ["Contemplation de la nature", "Recherche de sérénité"],
        virtues: "Décrit les signes d'Allah dans la création et apporte paix au cœur.",
        specialOccasions: ["Anxiété", "Recherche de tranquillité"]
    },
    {
        surahId: 14,
        surahName: "Ibrahim",
        benefits: ["Gratitude envers Allah", "Fermeté dans le Tawhid", "Confiance totale"],
        recommendedTimes: ["Moments de reconnaissance", "Renforcement de la foi"],
        virtues: "L'invocation d'Ibrahim (as) pour sa descendance est un modèle pour tous les parents.",
        specialOccasions: ["Demandes pour la famille", "Gratitude"]
    },
    {
        surahId: 15,
        surahName: "Al-Hijr",
        benefits: ["Protection divine", "Confiance en la promesse d'Allah", "Sérénité"],
        recommendedTimes: ["Face aux menaces", "Recherche de protection"],
        virtues: "Allah promet de préserver le Coran, réconfort pour les croyants.",
        specialOccasions: ["Menaces extérieures", "Défense de la foi"]
    },
    {
        surahId: 16,
        surahName: "An-Nahl",
        benefits: ["Reconnaissance des bienfaits", "Gratitude", "Patience", "Sagesse"],
        recommendedTimes: ["Moments de gratitude", "Réflexion sur les bienfaits"],
        virtues: "Énumère les innombrables bienfaits d'Allah, développe la Shukr (gratitude).",
        specialOccasions: ["Développer la gratitude", "Patience dans l'épreuve"]
    },
    {
        surahId: 17,
        surahName: "Al-Isra",
        benefits: ["Élévation spirituelle", "Excellence du caractère", "Droits des parents"],
        recommendedTimes: ["Nuit", "Réflexion sur le voyage nocturne", "Amélioration du caractère"],
        virtues: "Raconte le Miraj et établit les fondements de la moralité islamique.",
        specialOccasions: ["Nuit du Miraj", "Amélioration des relations familiales"]
    },
    {
        surahId: 18,
        surahName: "Al-Kahf",
        benefits: ["Protection contre le Dajjal", "Lumière entre deux vendredis", "Pardon des péchés", "Guidance"],
        recommendedTimes: ["Le vendredi (jour ou nuit)", "Entre Fajr et Dhuhr le vendredi"],
        virtues: "Le Prophète ﷺ a dit : 'Celui qui récite Sourate Al-Kahf le vendredi, une lumière brillera pour lui entre les deux vendredis.'",
        specialOccasions: ["Chaque vendredi (sunnah fortement recommandée)", "Protection contre la fitna"]
    },
    {
        surahId: 19,
        surahName: "Maryam",
        benefits: ["Facilitation de l'enfantement", "Protection de la famille", "Piété"],
        recommendedTimes: ["Grossesse", "Recherche de descendance pieuse"],
        virtues: "Histoire de Maryam (as), modèle de piété et pureté.",
        specialOccasions: ["Grossesse", "Invocation pour les enfants"]
    },
    {
        surahId: 20,
        surahName: "Ta-Ha",
        benefits: ["Apaisement du cœur", "Force face à l'autorité", "Eloquence"],
        recommendedTimes: ["Anxiété", "Rencontres importantes"],
        virtues: "Commence par des lettres mystiques qui apaisent. Histoire de Musa (as).",
        specialOccasions: ["Stress", "Prise de parole"]
    },
    {
        surahId: 21,
        surahName: "Al-Anbiya",
        benefits: ["Espoir en la miséricorde", "Patience des prophètes", "Confiance"],
        recommendedTimes: ["Épreuves", "Recherche d'exemples"],
        virtues: "Récits de plusieurs prophètes comme modèles de patience.",
        specialOccasions: ["Difficultés", "Besoin d'inspiration"]
    },
    {
        surahId: 22,
        surahName: "Al-Hajj",
        benefits: ["Préparation au Hajj", "Purification", "Unité de la Oummah"],
        recommendedTimes: ["Saison du Hajj", "Préparation spirituelle"],
        virtues: "Décrit les rites du Hajj et leur signification spirituelle.",
        specialOccasions: ["Hajj", "Umrah", "Dhul Hijjah"]
    },
    {
        surahId: 23,
        surahName: "Al-Mu'minun",
        benefits: ["Caractéristiques des croyants", "Succès spirituel", "Élévation"],
        recommendedTimes: ["Auto-évaluation", "Amélioration personnelle"],
        virtues: "Commence par décrire les qualités des vrais croyants qui réussiront.",
        specialOccasions: ["Examen de conscience", "Développement personnel"]
    },
    {
        surahId: 24,
        surahName: "An-Nur",
        benefits: ["Pureté", "Chasteté", "Protection de l'honneur", "Lumière spirituelle"],
        recommendedTimes: ["Protection de la famille", "Purification morale"],
        virtues: "Sourate de la lumière, établit les règles de pudeur et de moralité.",
        specialOccasions: ["Protection de l'honneur", "Environnement familial sain"]
    },
    {
        surahId: 25,
        surahName: "Al-Furqan",
        benefits: ["Discernement entre vrai et faux", "Sagesse", "Humilité"],
        recommendedTimes: ["Recherche de guidance", "Décisions importantes"],
        virtues: "Le Coran comme critère entre le bien et le mal.",
        specialOccasions: ["Confusion", "Besoin de clarté"]
    },
    {
        surahId: 26,
        surahName: "Ash-Shu'ara",
        benefits: ["Courage dans la da'wah", "Confiance en Allah", "Eloquence"],
        recommendedTimes: ["Appel à l'Islam", "Face à l'opposition"],
        virtues: "Histoires de prophètes face à leur peuple, leçons de courage.",
        specialOccasions: ["Prédication", "Défense de la vérité"]
    },
    {
        surahId: 27,
        surahName: "An-Naml",
        benefits: ["Reconnaissance des signes d'Allah", "Sagesse de Sulayman", "Gratitude"],
        recommendedTimes: ["Étude de la nature", "Recherche de sagesse"],
        virtues: "Histoire de Sulayman (as) et de Bilqis, sagesse et pouvoir.",
        specialOccasions: ["Leadership", "Gestion sage"]
    },
    {
        surahId: 28,
        surahName: "Al-Qasas",
        benefits: ["Confiance en la providence divine", "Patience", "Espoir"],
        recommendedTimes: ["Moments difficiles", "Recherche de guidance"],
        virtues: "Histoire complète de Musa (as), de sa naissance à sa mission.",
        specialOccasions: ["Persécution", "Recherche de refuge"]
    },
    {
        surahId: 29,
        surahName: "Al-Ankabut",
        benefits: ["Patience dans l'épreuve", "Force de la foi", "Persévérance"],
        recommendedTimes: ["Épreuves", "Tests de foi"],
        virtues: "Les épreuves comme test de la foi, à l'image de l'araignée et sa toile.",
        specialOccasions: ["Difficultés", "Tests"]
    },
    {
        surahId: 30,
        surahName: "Ar-Rum",
        benefits: ["Réflexion sur la création", "Espoir", "Signes d'Allah"],
        recommendedTimes: ["Contemplation", "Recherche de signes"],
        virtues: "Prédiction miraculeuse de la victoire des Romains.",
        specialOccasions: ["Moments de doute", "Recherche de preuves"]
    },
    {
        surahId: 31,
        surahName: "Luqman",
        benefits: ["Sagesse parentale", "Éducation des enfants", "Gratitude", "Humilité"],
        recommendedTimes: ["Éducation des enfants", "Conseils aux jeunes"],
        virtues: "Conseils de Luqman le Sage à son fils, modèle d'éducation islamique.",
        specialOccasions: ["Éducation", "Transmission de valeurs"]
    },
    {
        surahId: 32,
        surahName: "As-Sajdah",
        benefits: ["Protection nocturne", "Récompenses multipliées", "Force spirituelle"],
        recommendedTimes: ["Avant de dormir", "Nuit du vendredi au samedi"],
        virtues: "Le Prophète ﷺ ne dormait pas avant d'avoir récité As-Sajdah et Al-Mulk.",
        specialOccasions: ["Protection pendant le sommeil"]
    },
    {
        surahId: 33,
        surahName: "Al-Ahzab",
        benefits: ["Modèle du Prophète ﷺ", "Purification", "Excellence du caractère"],
        recommendedTimes: ["Étude de la Sunnah", "Amélioration du comportement"],
        virtues: "Établit le statut élevé du Prophète ﷺ et des règles importantes.",
        specialOccasions: ["Étude de la Sirah", "Respect du Prophète ﷺ"]
    },
    {
        surahId: 34,
        surahName: "Saba",
        benefits: ["Gratitude pour les bienfaits", "Leçons de l'histoire", "Patience"],
        recommendedTimes: ["Moments de reconnaissance", "Étude historique"],
        virtues: "Histoire du royaume de Saba et leçons de gratitude.",
        specialOccasions: ["Développer la gratitude", "Conscience des bienfaits"]
    },
    {
        surahId: 35,
        surahName: "Fatir",
        benefits: ["Reconnaissance d'Allah comme Créateur", "Méditation", "Foi"],
        recommendedTimes: ["Contemplation de la création", "Renforcement du Tawhid"],
        virtues: "Décrit Allah comme Fatir (Créateur originel) de toute chose.",
        specialOccasions: ["Étude de la création", "Renforcement de la croyance"]
    },
    {
        surahId: 36,
        surahName: "Ya-Sin",
        benefits: ["Cœur du Coran", "Facilite l'agonie de la mort", "Pardon des péchés", "Élévation spirituelle"],
        recommendedTimes: ["Le matin", "Auprès d'un mourant", "Pour un besoin particulier"],
        virtues: "Le Prophète ﷺ a dit : 'Récitez Ya-Sin auprès de vos morts.' C'est le cœur du Coran.",
        specialOccasions: ["Visite aux malades", "Recherche d'une réponse à une invocation"]
    },
    {
        surahId: 37,
        surahName: "As-Saffat",
        benefits: ["Renforcement de la foi en l'au-delà", "Patience", "Soumission à Allah"],
        recommendedTimes: ["Réflexion sur le Jour du Jugement", "Renforcement de la foi"],
        virtues: "Décrit les rangs des anges et le sacrifice d'Ibrahim (as).",
        specialOccasions: ["Préparation à l'au-delà", "Tests de soumission"]
    },
    {
        surahId: 38,
        surahName: "Sad",
        benefits: ["Patience de Dawud et Sulayman", "Repentir", "Justice"],
        recommendedTimes: ["Recherche de repentir", "Moments de justice"],
        virtues: "Histoires de Dawud et Sulayman (as), leçons de prophétie.",
        specialOccasions: ["Repentir", "Médiation"]
    },
    {
        surahId: 39,
        surahName: "Az-Zumar",
        benefits: ["Sincérité dans l'adoration", "Espoir en la miséricorde", "Repentir"],
        recommendedTimes: ["Purification de l'intention", "Recherche du pardon"],
        virtues: "Insiste sur l'adoration sincère dédiée uniquement à Allah.",
        specialOccasions: ["Purification du cœur", "Tawbah"]
    },
    {
        surahId: 40,
        surahName: "Ghafir",
        benefits: ["Espoir en le pardon d'Allah", "Patience", "Da'wah"],
        recommendedTimes: ["Recherche du pardon", "Appel à l'Islam"],
        virtues: "Commence par les attributs d'Allah : Celui qui pardonne et accepte le repentir.",
        specialOccasions: ["Repentir sincère", "Prédication"]
    },
    {
        surahId: 41,
        surahName: "Fussilat",
        benefits: ["Clarté du message", "Réflexion sur les signes", "Patience"],
        recommendedTimes: ["Étude du Coran", "Méditation"],
        virtues: "Détaille les signes d'Allah dans la création et dans le Coran.",
        specialOccasions: ["Recherche de clarté", "Étude approfondie"]
    },
    {
        surahId: 42,
        surahName: "Ash-Shura",
        benefits: ["Consultation", "Unité", "Patience", "Pardon"],
        recommendedTimes: ["Décisions collectives", "Résolution de conflits"],
        virtues: "Établit le principe de la Shura (consultation) en Islam.",
        specialOccasions: ["Décisions importantes", "Gestion communautaire"]
    },
    {
        surahId: 43,
        surahName: "Az-Zukhruf",
        benefits: ["Détachement du monde", "Focus sur l'au-delà", "Sagesse"],
        recommendedTimes: ["Moments de tentation matérielle", "Réflexion sur les priorités"],
        virtues: "Met en garde contre l'attachement aux ornements de ce monde.",
        specialOccasions: ["Lutte contre le matérialisme", "Rappel de l'au-delà"]
    },
    {
        surahId: 44,
        surahName: "Ad-Dukhan",
        benefits: ["70000 anges implorent le pardon", "Protection", "Bénédictions"],
        recommendedTimes: ["Nuit du vendredi", "Veillées spirituelles"],
        virtues: "Le Prophète ﷺ a dit : 'Celui qui récite Ad-Dukhan la nuit du vendredi, 70000 anges implorent le pardon pour lui.'",
        specialOccasions: ["Nuits de vendredi", "Recherche du pardon"]
    },
    {
        surahId: 45,
        surahName: "Al-Jathiyah",
        benefits: ["Méditation sur la création", "Reconnaissance des signes", "Humilité"],
        recommendedTimes: ["Contemplation", "Étude scientifique"],
        virtues: "Décrit comment toute créature s'agenouillera le Jour du Jugement.",
        specialOccasions: ["Recherche de signes", "Humilité"]
    },
    {
        surahId: 46,
        surahName: "Al-Ahqaf",
        benefits: ["Bonté envers les parents", "Patience", "Reconnaissance"],
        recommendedTimes: ["Relations parentales", "Gratitude envers les parents"],
        virtues: "Insiste sur les droits des parents et la reconnaissance envers eux.",
        specialOccasions: ["Fête des parents", "Réconciliation familiale"]
    },
    {
        surahId: 47,
        surahName: "Muhammad",
        benefits: ["Force dans la foi", "Clarté sur le jihad", "Persévérance"],
        recommendedTimes: ["Face aux épreuves", "Renforcement de la détermination"],
        virtues: "Nommée d'après le Prophète ﷺ, guide pour les croyants.",
        specialOccasions: ["Défense de la foi", "Difficultés"]
    },
    {
        surahId: 48,
        surahName: "Al-Fath",
        benefits: ["Victoire et succès", "Ouverture des portes fermées", "Facilitation"],
        recommendedTimes: ["Face à des obstacles", "Avant une entreprise", "Le vendredi"],
        virtues: "Cette sourate illuminait le visage du Prophète ﷺ lors de sa révélation.",
        specialOccasions: ["Recherche de succès", "Difficultés professionnelles"]
    },
    {
        surahId: 49,
        surahName: "Al-Hujurat",
        benefits: ["Excellence du comportement", "Respect", "Unité", "Fraternité"],
        recommendedTimes: ["Conflits communautaires", "Amélioration des relations"],
        virtues: "Établit l'éthique des relations entre musulmans.",
        specialOccasions: ["Résolution de conflits", "Renforcement de la fraternité"]
    },
    {
        surahId: 50,
        surahName: "Qaf",
        benefits: ["Rappel de la mort", "Préparation à l'au-delà", "Conscience"],
        recommendedTimes: ["Visite aux cimetières", "Réflexion sur la mort"],
        virtues: "Le Prophète ﷺ récitait souvent cette sourate le vendredi.",
        specialOccasions: ["Funérailles", "Rappel de la mort"]
    },
    {
        surahId: 51,
        surahName: "Ad-Dhariyat",
        benefits: ["Confiance en la provision d'Allah", "Patience", "Certitude"],
        recommendedTimes: ["Inquiétudes matérielles", "Recherche de confiance"],
        virtues: "Rappelle qu'Allah est Ar-Razzaq, le Pourvoyeur.",
        specialOccasions: ["Anxiété financière", "Recherche de provision"]
    },
    {
        surahId: 52,
        surahName: "At-Tur",
        benefits: ["Crainte révérencielle d'Allah", "Préparation au Jugement", "Patience"],
        recommendedTimes: ["Rappel du Jour Dernier", "Renforcement de la Taqwa"],
        virtues: "Décrit le Mont Tur et jure par lui, scène du Jour du Jugement.",
        specialOccasions: ["Augmenter la Taqwa", "Rappel eschatologique"]
    },
    {
        surahId: 53,
        surahName: "An-Najm",
        benefits: ["Sincérité dans l'adoration", "Distanciation du shirk", "Soumission"],
        recommendedTimes: ["Purification de l'intention", "Lutte contre l'ostentation"],
        virtues: "Décrit le Miraj et condamne l'adoration des idoles.",
        specialOccasions: ["Purification du Tawhid", "Nuit du Miraj"]
    },
    {
        surahId: 54,
        surahName: "Al-Qamar",
        benefits: ["Leçons des nations passées", "Avertissement", "Facilité du Coran"],
        recommendedTimes: ["Méditation sur l'histoire", "Étude du Coran"],
        virtues: "Répète 4 fois : 'Nous avons rendu le Coran facile pour la méditation.'",
        specialOccasions: ["Encouragement à mémoriser", "Réflexion historique"]
    },
    {
        surahId: 55,
        surahName: "Ar-Rahman",
        benefits: ["Embellissement du visage", "Beauté intérieure", "Gratitude", "Conscience des bienfaits"],
        recommendedTimes: ["Après Fajr", "Pour développer la gratitude"],
        virtues: "Appelée 'la Parure du Coran', énumère les bienfaits d'Allah.",
        specialOccasions: ["Moments de reconnaissance", "Embellir le caractère"]
    },
    {
        surahId: 56,
        surahName: "Al-Waqi'ah",
        benefits: ["Protection contre la pauvreté", "Augmentation de la provision", "Baraka"],
        recommendedTimes: ["Chaque nuit avant de dormir", "Difficultés financières"],
        virtues: "Le Prophète ﷺ a dit : 'Celui qui récite Al-Waqi'ah chaque nuit ne sera jamais touché par la pauvreté.'",
        specialOccasions: ["Recherche de provision", "Protection financière"]
    },
    {
        surahId: 57,
        surahName: "Al-Hadid",
        benefits: ["Détachement du monde", "Générosité", "Patience", "Lumière spirituelle"],
        recommendedTimes: ["Aumône", "Recherche de sincérité"],
        virtues: "Encourage la dépense dans le chemin d'Allah et le détachement matériel.",
        specialOccasions: ["Sadaqah", "Lutte contre l'avarice"]
    },
    {
        surahId: 58,
        surahName: "Al-Mujadilah",
        benefits: ["Justice", "Droits des femmes", "Réconciliation", "Pardon"],
        recommendedTimes: ["Conflits familiaux", "Médiation"],
        virtues: "Histoire de la femme qui plaidait, Allah entend toutes les plaintes.",
        specialOccasions: ["Injustice", "Recherche de justice"]
    },
    {
        surahId: 59,
        surahName: "Al-Hashr",
        benefits: ["Méditation sur les Noms d'Allah", "Unité", "Leçons historiques"],
        recommendedTimes: ["Étude des Noms d'Allah", "Fin de journée"],
        virtues: "Se termine par une énumération magnifique des Noms d'Allah.",
        specialOccasions: ["Étude des Attributs divins", "Augmentation de la foi"]
    },
    {
        surahId: 60,
        surahName: "Al-Mumtahanah",
        benefits: ["Loyauté à Allah", "Équilibre dans les relations", "Fermeté"],
        recommendedTimes: ["Décisions difficiles", "Conflits de loyauté"],
        virtues: "Établit les règles de relations avec les non-musulmans.",
        specialOccasions: ["Épreuves de loyauté", "Relations intercommunautaires"]
    },
    {
        surahId: 61,
        surahName: "As-Saff",
        benefits: ["Unité dans l'action", "Sincérité", "Cohésion"],
        recommendedTimes: ["Travail collectif", "Projets communautaires"],
        virtues: "Encourage l'unité des croyants comme un édifice solide.",
        specialOccasions: ["Projets collectifs", "Renforcement de l'unité"]
    },
    {
        surahId: 62,
        surahName: "Al-Jumu'ah",
        benefits: ["Bénédictions du vendredi", "Importance de la prière", "Rappel"],
        recommendedTimes: ["Le vendredi", "Avant Salat al-Jumu'ah"],
        virtues: "Établit l'obligation de la prière du vendredi.",
        specialOccasions: ["Chaque vendredi", "Préparation au Jumu'ah"]
    },
    {
        surahId: 63,
        surahName: "Al-Munafiqun",
        benefits: ["Protection contre l'hypocrisie", "Sincérité", "Vigilance"],
        recommendedTimes: ["Examen de conscience", "Purification de l'intention"],
        virtues: "Met en garde contre l'hypocrisie et ses dangers.",
        specialOccasions: ["Auto-évaluation", "Recherche de sincérité"]
    },
    {
        surahId: 64,
        surahName: "At-Taghabun",
        benefits: ["Conscience du Jour du Jugement", "Pardon", "Patience avec la famille"],
        recommendedTimes: ["Relations familiales", "Rappel de l'au-delà"],
        virtues: "Traite du Jour du gain et de la perte (Taghabun).",
        specialOccasions: ["Conflits familiaux", "Rappel eschatologique"]
    },
    {
        surahId: 65,
        surahName: "At-Talaq",
        benefits: ["Règles du divorce", "Justice", "Taqwa", "Issue favorable"],
        recommendedTimes: ["Difficultés matrimoniales", "Recherche de solutions"],
        virtues: "Établit les règles justes du divorce et la confiance en Allah.",
        specialOccasions: ["Problèmes conjugaux", "Recherche de guidance"]
    },
    {
        surahId: 66,
        surahName: "At-Tahrim",
        benefits: ["Excellence du caractère", "Repentir", "Piété des femmes"],
        recommendedTimes: ["Amélioration personnelle", "Repentir sincère"],
        virtues: "Exemples de femmes pieuses et impies, leçons pour tous.",
        specialOccasions: ["Tawbah", "Modèles féminins"]
    },
    {
        surahId: 67,
        surahName: "Al-Mulk",
        benefits: ["Protection dans la tombe", "Sauvegarde du châtiment", "Intercession"],
        recommendedTimes: ["Chaque nuit avant de dormir", "Après Isha"],
        virtues: "Le Prophète ﷺ récitait cette sourate chaque nuit. Protection proven dans la tombe.",
        specialOccasions: ["Protection nocturne quotidienne"]
    },
    {
        surahId: 68,
        surahName: "Al-Qalam",
        benefits: ["Excellence du caractère", "Patience", "Confiance en Allah"],
        recommendedTimes: ["Face à l'opposition", "Amélioration du comportement"],
        virtues: "Défend le Prophète ﷺ et son caractère sublime.",
        specialOccasions: ["Calomnie", "Défense de l'honneur"]
    },
    {
        surahId: 69,
        surahName: "Al-Haqqah",
        benefits: ["Conscience de la Vérité inévitable", "Préparation", "Crainte révérencielle"],
        recommendedTimes: ["Rappel du Jugement", "Renforcement de la Taqwa"],
        virtues: "Décrit la Réalité inévitable du Jour du Jugement.",
        specialOccasions: ["Rappel eschatologique", "Augmentation de la Taqwa"]
    },
    {
        surahId: 70,
        surahName: "Al-Ma'arij",
        benefits: ["Patience", "Persévérance dans la prière", "Générosité"],
        recommendedTimes: ["Développement spirituel", "Amélioration de la prière"],
        virtues: "Décrit les qualités des croyants réussis.",
        specialOccasions: ["Amélioration de la Salah", "Développement du caractère"]
    },
    {
        surahId: 71,
        surahName: "Nuh",
        benefits: ["Patience dans la da'wah", "Persévérance", "Espoir en Allah"],
        recommendedTimes: ["Face au rejet", "Appel à l'Islam"],
        virtues: "Histoire de la patience exceptionnelle de Nuh (as) pendant 950 ans.",
        specialOccasions: ["Longue épreuve", "Prédication"]
    },
    {
        surahId: 72,
        surahName: "Al-Jinn",
        benefits: ["Protection contre les djinns", "Conscience du monde invisible", "Recherche de guidance"],
        recommendedTimes: ["Protection spirituelle", "Nuit"],
        virtues: "Révèle que même les djinns reconnaissent la beauté du Coran.",
        specialOccasions: ["Protection contre le monde invisible", "Roqya"]
    },
    {
        surahId: 73,
        surahName: "Al-Muzzammil",
        benefits: ["Force pour Qiyam al-Layl", "Patience dans l'adoration", "Proximité avec Allah"],
        recommendedTimes: ["Avant Qiyam al-Layl", "Derniers tiers de la nuit"],
        virtues: "Encourage les prières nocturnes, source de grande spiritualité.",
        specialOccasions: ["Ramadan", "Tahajjud", "Recherche de proximité"]
    },
    {
        surahId: 74,
        surahName: "Al-Muddaththir",
        benefits: ["Courage dans la da'wah", "Purification", "Avertissement"],
        recommendedTimes: ["Appel à l'Islam", "Purification spirituelle"],
        virtues: "Commande au Prophète ﷺ de se lever et d'avertir.",
        specialOccasions: ["Début de mission", "Prédication"]
    },
    {
        surahId: 75,
        surahName: "Al-Qiyamah",
        benefits: ["Conscience de la Résurrection", "Repentir", "Préparation"],
        recommendedTimes: ["Rappel du Jugement", "Moments de négligence"],
        virtues: "Jure par le Jour de la Résurrection, rappel puissant.",
        specialOccasions: ["Funérailles", "Rappel du Jour Dernier"]
    },
    {
        surahId: 76,
        surahName: "Al-Insan",
        benefits: ["Gratitude", "Générosité", "Espoir au Paradis"],
        recommendedTimes: ["Aumône", "Service aux autres"],
        virtues: "Décrit les récompenses des justes au Paradis.",
        specialOccasions: ["Nourriture des pauvres", "Générosité"]
    },
    {
        surahId: 77,
        surahName: "Al-Mursalat",
        benefits: ["Crainte révérencielle", "Conscience du Jugement", "Vigilance"],
        recommendedTimes: ["Rappel du Jour Dernier", "Renforcement de la Taqwa"],
        virtues: "Répète l'avertissement : 'Malheur ce jour-là aux négateurs !'",
        specialOccasions: ["Rappel eschatologique", "Avertissement"]
    },
    {
        surahId: 78,
        surahName: "An-Naba",
        benefits: ["Réflexion sur la Grande Nouvelle", "Préparation", "Crainte"],
        recommendedTimes: ["Méditation sur l'au-delà", "Rappel"],
        virtues: "Annonce la Grande Nouvelle (Résurrection) avec force.",
        specialOccasions: ["Rappel du Jour Dernier", "Préparation"]
    },
    {
        surahId: 79,
        surahName: "An-Nazi'at",
        benefits: ["Conscience de la mort", "Préparation au Jugement", "Purification"],
        recommendedTimes: ["Visite aux cimetières", "Rappel de la mort"],
        virtues: "Décrit les événements du Jour de la Résurrection.",
        specialOccasions: ["Funérailles", "Rappel eschatologique"]
    },
    {
        surahId: 80,
        surahName: "Abasa",
        benefits: ["Humilité", "Égalité", "Respect de tous"],
        recommendedTimes: ["Lutte contre l'orgueil", "Développement de l'humilité"],
        virtues: "Rappel que tous sont égaux devant Allah, riches ou pauvres.",
        specialOccasions: ["Éliminer l'arrogance", "Service aux démunis"]
    },
    {
        surahId: 81,
        surahName: "At-Takwir",
        benefits: ["Conscience du Jour du Jugement", "Crainte révérencielle", "Responsabilité"],
        recommendedTimes: ["Rappel des signes de l'Heure", "Renforcement de la Taqwa"],
        virtues: "Décrit les signes cosmiques du Jour Dernier.",
        specialOccasions: ["Rappel eschatologique", "Augmentation de la Taqwa"]
    },
    {
        surahId: 82,
        surahName: "Al-Infitar",
        benefits: ["Conscience des anges gardiens", "Préparation au compte", "Vigilance"],
        recommendedTimes: ["Auto-surveillance", "Rappel du Jugement"],
        virtues: "Rappelle que des anges notent tous nos actes.",
        specialOccasions: ["Examen de conscience", "Vigilance"]
    },
    {
        surahId: 83,
        surahName: "Al-Mutaffifin",
        benefits: ["Justice dans les transactions", "Honnêteté", "Équité"],
        recommendedTimes: ["Commerce", "Transactions"],
        virtues: "Avertit sévèrement contre la fraude et l'injustice.",
        specialOccasions: ["Business", "Justice commerciale"]
    },
    {
        surahId: 84,
        surahName: "Al-Inshiqaq",
        benefits: ["Préparation au Jour du Compte", "Conscience", "Effort"],
        recommendedTimes: ["Rappel du Jugement", "Évaluation personnelle"],
        virtues: "Décrit comment chacun recevra son livre (droite ou gauche).",
        specialOccasions: ["Bilan personnel", "Rappel du compte"]
    },
    {
        surahId: 85,
        surahName: "Al-Buruj",
        benefits: ["Patience dans la persécution", "Force de la foi", "Victoire finale"],
        recommendedTimes: ["Persécution", "Oppression"],
        virtues: "Histoire des croyants brûlés dans les fossés, récompense de la patience.",
        specialOccasions: ["Persécution religieuse", "Épreuves sévères"]
    },
    {
        surahId: 86,
        surahName: "At-Tariq",
        benefits: ["Protection divine", "Espoir", "Vigilance"],
        recommendedTimes: ["Nuit", "Recherche de protection"],
        virtues: "Jure par l'étoile brillante, symbole de guidance.",
        specialOccasions: ["Protection nocturne", "Guidance"]
    },
    {
        surahId: 87,
        surahName: "Al-A'la",
        benefits: ["Glorification d'Allah", "Purification", "Facilité"],
        recommendedTimes: ["Witr", "Prières surérogatoires"],
        virtues: "Le Prophète ﷺ aimait réciter cette sourate au Witr.",
        specialOccasions: ["Prière du Witr", "Glorification"]
    },
    {
        surahId: 88,
        surahName: "Al-Ghashiyah",
        benefits: ["Rappel du Jour enveloppant", "Méditation", "Crainte révérencielle"],
        recommendedTimes: ["Prière du vendredi", "Rappel du Jugement"],
        virtues: "Le Prophète ﷺ récitait souvent cette sourate le vendredi.",
        specialOccasions: ["Jumu'ah", "Rappel eschatologique"]
    },
    {
        surahId: 89,
        surahName: "Al-Fajr",
        benefits: ["Patience", "Leçons de l'histoire", "Sagesse", "Sérénité de l'âme"],
        recommendedTimes: ["À l'aube", "Méditation sur l'histoire"],
        virtues: "Jure par l'aube, décrit l'âme apaisée.",
        specialOccasions: ["Prière de Fajr", "Recherche de paix intérieure"]
    },
    {
        surahId: 90,
        surahName: "Al-Balad",
        benefits: ["Compassion", "Générosité", "Libération", "Service aux autres"],
        recommendedTimes: ["Aumône", "Aide aux nécessiteux"],
        virtues: "Encourage la libération des esclaves et l'aide aux pauvres.",
        specialOccasions: ["Sadaqah", "Service social"]
    },
    {
        surahId: 91,
        surahName: "Ash-Shams",
        benefits: ["Purification de l'âme", "Auto-amélioration", "Succès spirituel"],
        recommendedTimes: ["Développement personnel", "Purification"],
        virtues: "Celui qui purifie son âme réussit, celui qui la corrompt échoue.",
        specialOccasions: ["Tazkiyah (purification)", "Développement spirituel"]
    },
    {
        surahId: 92,
        surahName: "Al-Layl",
        benefits: ["Générosité", "Détachement", "Aisance dans la vie"],
        recommendedTimes: ["Avant l'aumône", "Nuit"],
        virtues: "Promet qu'Allah facilitera le chemin de celui qui donne.",
        specialOccasions: ["Sadaqah", "Générosité"]
    },
    {
        surahId: 93,
        surahName: "Ad-Duha",
        benefits: ["Réconfort", "Espoir", "Patience", "Gratitude"],
        recommendedTimes: ["Moments de tristesse", "Sentiment d'abandon"],
        virtues: "Réconforte le Prophète ﷺ, promet que la fin sera meilleure que le début.",
        specialOccasions: ["Dépression", "Difficultés", "Recherche de réconfort"]
    },
    {
        surahId: 94,
        surahName: "Ash-Sharh",
        benefits: ["Expansion de la poitrine", "Soulagement", "Facilité après difficulté"],
        recommendedTimes: ["Moments d'angoisse", "Difficultés"],
        virtues: "Promet : 'Avec la difficulté vient certainement la facilité' (répété 2 fois).",
        specialOccasions: ["Anxiété", "Épreuves", "Recherche de soulagement"]
    },
    {
        surahId: 95,
        surahName: "At-Tin",
        benefits: ["Dignité humaine", "Excellence", "Foi et œuvres"],
        recommendedTimes: ["Réflexion sur la création", "Développement personnel"],
        virtues: "Jure par le figuier et l'olivier, affirme la dignité de l'être humain.",
        specialOccasions: ["Affirmation de soi", "Conscience de sa valeur"]
    },
    {
        surahId: 96,
        surahName: "Al-Alaq",
        benefits: ["Importance de la lecture", "Science", "Humilité devant Allah"],
        recommendedTimes: ["Étude", "Recherche de savoir"],
        virtues: "Premières révélations du Coran, commence par 'Lis !'.",
        specialOccasions: ["Début d'études", "Recherche de connaissance"]
    },
    {
        surahId: 97,
        surahName: "Al-Qadr",
        benefits: ["Recherche de Laylat al-Qadr", "Valeur immense", "Paix"],
        recommendedTimes: ["Ramadan", "Derniers 10 jours", "Nuits impaires"],
        virtues: "Décrit la Nuit du Destin qui vaut mieux que 1000 mois.",
        specialOccasions: ["Ramadan", "Recherche de Laylat al-Qadr"]
    },
    {
        surahId: 98,
        surahName: "Al-Bayyinah",
        benefits: ["Clarté de la foi", "Sincérité dans l'adoration", "Purification"],
        recommendedTimes: ["Purification de l'intention", "Étude de la foi"],
        virtues: "Décrit la preuve évidente (le Prophète ﷺ et le Coran).",
        specialOccasions: ["Recherche de clarté", "Purification de l'intention"]
    },
    {
        surahId: 99,
        surahName: "Az-Zalzalah",
        benefits: ["Conscience de la Résurrection", "Importance des petites actions", "Justice"],
        recommendedTimes: ["Rappel du Jugement", "Motivation pour les bonnes actions"],
        virtues: "Équivaut à un quart du Coran selon un hadith. Chaque atome de bien/mal sera vu.",
        specialOccasions: ["Motivation", "Rappel du compte précis"]
    },
    {
        surahId: 100,
        surahName: "Al-Adiyat",
        benefits: ["Gratitude", "Conscience de l'ingratitude", "Préparation au Jugement"],
        recommendedTimes: ["Développer la gratitude", "Auto-évaluation"],
        virtues: "Décrit comment l'homme est ingrat envers son Seigneur.",
        specialOccasions: ["Lutte contre l'ingratitude", "Développement de la Shukr"]
    },
    {
        surahId: 101,
        surahName: "Al-Qari'ah",
        benefits: ["Conscience du Jour du Fracas", "Détachement du monde", "Préparation"],
        recommendedTimes: ["Rappel du Jugement", "Moments de matérialisme"],
        virtues: "Décrit le Jour du Jugement avec une intensité particulière.",
        specialOccasions: ["Rappel eschatologique", "Détachement"]
    },
    {
        surahId: 102,
        surahName: "At-Takathur",
        benefits: ["Détachement de la compétition matérielle", "Conscience de la mort", "Priorités"],
        recommendedTimes: ["Lutte contre le matérialisme", "Visite aux cimetières"],
        virtues: "Met en garde contre la compétition dans l'accumulation des biens.",
        specialOccasions: ["Matérialisme excessif", "Rappel de la mort"]
    },
    {
        surahId: 103,
        surahName: "Al-Asr",
        benefits: ["Gestion du temps", "Foi et œuvres", "Patience", "Conseil mutuel"],
        recommendedTimes: ["Quotidiennement", "Planification", "Fin de journée"],
        virtues: "L'Imam Shafi'i disait que si les gens méditaient cette sourate, elle leur suffirait.",
        specialOccasions: ["Gestion du temps", "Développement holistique"]
    },
    {
        surahId: 104,
        surahName: "Al-Humazah",
        benefits: ["Protection contre la médisance", "Garde de la langue", "Humilité"],
        recommendedTimes: ["Lutte contre la médisance", "Purification du caractère"],
        virtues: "Avertit sévèrement contre la calomnie et la médisance.",
        specialOccasions: ["Protection de l'honneur", "Amélioration du comportement"]
    },
    {
        surahId: 105,
        surahName: "Al-Fil",
        benefits: ["Confiance en la protection d'Allah", "Leçon historique", "Puissance divine"],
        recommendedTimes: ["Face à l'oppression", "Recherche de protection"],
        virtues: "Histoire de l'éléphant et la protection de la Kaaba.",
        specialOccasions: ["Oppression", "Menaces contre les lieux sacrés"]
    },
    {
        surahId: 106,
        surahName: "Quraysh",
        benefits: ["Gratitude pour la sécurité", "Reconnaissance des bienfaits", "Adoration par gratitude"],
        recommendedTimes: ["Moments de sécurité", "Développer la gratitude"],
        virtues: "Rappelle la gratitude due pour la sécurité et la provision.",
        specialOccasions: ["Paix retrouvée", "Reconnaissance"]
    },
    {
        surahId: 107,
        surahName: "Al-Ma'un",
        benefits: ["Compassion", "Aide aux nécessiteux", "Sincérité dans la prière"],
        recommendedTimes: ["Service social", "Examen de la sincérité"],
        virtues: "Relie la foi véritable au service des orphelins et pauvres.",
        specialOccasions: ["Aumône", "Service social"]
    },
    {
        surahId: 108,
        surahName: "Al-Kawthar",
        benefits: ["Gratitude", "Prière", "Sacrifice", "Abondance"],
        recommendedTimes: ["Après la prière", "Moments de gratitude"],
        virtues: "Promesse d'Al-Kawthar (abondance) au Paradis pour le Prophète ﷺ.",
        specialOccasions: ["Gratitude", "Sacrifice (Aïd al-Adha)"]
    },
    {
        surahId: 109,
        surahName: "Al-Kafirun",
        benefits: ["Clarté de la foi", "Fermeté", "Respect des différences"],
        recommendedTimes: ["Avant de dormir", "Moments de confusion"],
        virtues: "Établit la liberté de religion et la clarté de la foi.",
        specialOccasions: ["Protection nocturne", "Affirmation de la foi"]
    },
    {
        surahId: 110,
        surahName: "An-Nasr",
        benefits: ["Glorification d'Allah", "Repentir", "Humilité dans la victoire"],
        recommendedTimes: ["Après un succès", "Moments de victoire"],
        virtues: "Dernière sourate complète révélée, annonce la victoire et ordonne le Tasbih.",
        specialOccasions: ["Victoires", "Succès", "Tasbih"]
    },
    {
        surahId: 111,
        surahName: "Al-Masad",
        benefits: ["Protection contre les ennemis", "Confiance en la justice divine", "Patience"],
        recommendedTimes: ["Face à l'inimitié", "Oppression"],
        virtues: "Prophétie accomplie contre Abu Lahab et sa femme.",
        specialOccasions: ["Inimitié", "Confiance en la justice d'Allah"]
    },
    {
        surahId: 112,
        surahName: "Al-Ikhlas",
        benefits: ["Équivaut à 1/3 du Coran", "Amour d'Allah", "Entrée au Paradis", "Purification du Tawhid"],
        recommendedTimes: ["Après chaque prière (3 fois)", "Matin et soir (3 fois)", "Avant de dormir"],
        virtues: "Le Prophète ﷺ a dit : 'Par Celui qui détient mon âme, elle équivaut à un tiers du Coran.'",
        specialOccasions: ["Protection matinale et vespérale", "Avec Al-Falaq et An-Nas"]
    },
    {
        surahId: 113,
        surahName: "Al-Falaq",
        benefits: ["Protection contre le mauvais œil", "Protection contre la sorcellerie", "Protection contre l'envie", "Refuge en Allah"],
        recommendedTimes: ["Matin et soir (3 fois)", "Avant de dormir (3 fois)", "Après chaque prière"],
        virtues: "Avec An-Nas, ce sont les 'Mu'awwidhatayn' (les deux protectrices). Le Prophète ﷺ cherchait refuge avec elles.",
        specialOccasions: ["Protection contre envie et jalousie", "Avant événements importants", "Roqya"]
    },
    {
        surahId: 114,
        surahName: "An-Nas",
        benefits: ["Protection contre les waswas (murmures) de Satan", "Protection contre les djinns", "Pureté du cœur", "Force contre les tentations"],
        recommendedTimes: ["Matin et soir (3 fois)", "Avant de dormir (3 fois)", "En cas de waswas"],
        virtues: "Complète Al-Falaq dans la protection. Le Prophète ﷺ les récitait ensemble pour une protection totale.",
        specialOccasions: ["Lutte contre les doutes", "Protection spirituelle complète", "Roqya"]
    }
];

// Fonction helper pour obtenir les bienfaits d'une sourate
export const getSurahBenefits = (surahId: number): SurahBenefit | undefined => {
    return SURAH_BENEFITS.find(benefit => benefit.surahId === surahId);
};

// Fonction pour obtenir toutes les sourates avec occasions spéciales
export const getSurahsForOccasion = (occasion: string): SurahBenefit[] => {
    return SURAH_BENEFITS.filter(benefit =>
        benefit.specialOccasions?.some(occ =>
            occ.toLowerCase().includes(occasion.toLowerCase())
        )
    );
};

// Fonction pour obtenir toutes les sourates recommandées pour un moment
export const getSurahsForTime = (time: string): SurahBenefit[] => {
    return SURAH_BENEFITS.filter(benefit =>
        benefit.recommendedTimes.some(t =>
            t.toLowerCase().includes(time.toLowerCase())
        )
    );
};
