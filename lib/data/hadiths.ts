export interface Hadith {
    id: number;
    text: string;
    source: string;
    book: string;
    number: number;
    category: string;
    tags: string[];
}

export const HADITH_CATEGORIES = ['Tous', 'Foi', 'Comportement', 'Prière', 'Famille', 'Savoir', 'Pardon', 'Invocation'];

export const HADITHS: Hadith[] = [
    {
        id: 1,
        text: "La pureté est la moitié de la foi.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 223,
        category: "Foi",
        tags: ["Pureté", "Foi"]
    },
    {
        id: 2,
        text: "Le meilleur d'entre vous est celui qui a le meilleur comportement.",
        source: "Rapporté par Bukhari",
        book: "Sahih Bukhari",
        number: 6035,
        category: "Comportement",
        tags: ["Caractère", "Bonté"]
    },
    {
        id: 3,
        text: "Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 2699,
        category: "Savoir",
        tags: ["Science", "Paradis"]
    },
    {
        id: 4,
        text: "Nulle prière n'est plus lourde pour les hypocrites que la prière de l'aube (Fajr) et celle du soir (Isha).",
        source: "Rapporté par Bukhari",
        book: "Sahih Bukhari",
        number: 657,
        category: "Prière",
        tags: ["Fajr", "Isha", "Hypocrisie"]
    },
    {
        id: 5,
        text: "Le croyant fort est meilleur et plus aimé d'Allah que le croyant faible, et en tous deux il y a du bien.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 2664,
        category: "Foi",
        tags: ["Force", "Amour d'Allah"]
    },
    {
        id: 6,
        text: "Craignez Allah où que vous soyez, faites suivre la mauvaise action par une bonne qui l'effacera, et comportez-vous avec les gens de belle manière.",
        source: "Rapporté par Tirmidhi",
        book: "Jami At-Tirmidhi",
        number: 1987,
        category: "Comportement",
        tags: ["Taqwa", "Repentir", "Social"]
    },
    {
        id: 7,
        text: "Le meilleur d'entre vous est le meilleur avec sa famille, et je suis le meilleur d'entre vous avec ma famille.",
        source: "Rapporté par Tirmidhi",
        book: "Jami At-Tirmidhi",
        number: 3895,
        category: "Famille",
        tags: ["Épouse", "Foyer"]
    },
    {
        id: 8,
        text: "Celui qui ne remercie pas les gens ne remercie pas Allah.",
        source: "Rapporté par Abu Dawud",
        book: "Sunan Abu Dawud",
        number: 4811,
        category: "Comportement",
        tags: ["Gratitude", "Remerciement"]
    },
    {
        id: 9,
        text: "L'invocation est l'adoration même.",
        source: "Rapporté par Tirmidhi",
        book: "Jami At-Tirmidhi",
        number: 3372,
        category: "Invocation",
        tags: ["Dua", "Adoration"]
    },
    {
        id: 10,
        text: "Celui qui croit en Allah et au Jour Dernier, qu'il dise du bien ou qu'il se taise.",
        source: "Rapporté par Bukhari et Muslim",
        book: "Sahih Bukhari",
        number: 6018,
        category: "Comportement",
        tags: ["Parole", "Silence"]
    },
    {
        id: 11,
        text: "Allah ne regarde ni vos corps ni vos images, mais Il regarde vos cœurs et vos actes.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 2564,
        category: "Foi",
        tags: ["Cœur", "Intention", "Sincérité"]
    },
    {
        id: 12,
        text: "Le paradis est sous les pieds des mères.",
        source: "Rapporté par An-Nasa'i",
        book: "Sunan An-Nasa'i",
        number: 3104,
        category: "Famille",
        tags: ["Mère", "Paradis", "Respect"]
    },
    {
        id: 13,
        text: "La prière en groupe dépasse en mérite la prière individuelle de vingt-sept degrés.",
        source: "Rapporté par Bukhari et Muslim",
        book: "Sahih Bukhari",
        number: 645,
        category: "Prière",
        tags: ["Jama'a", "Mérite"]
    },
    {
        id: 14,
        text: "Celui qui soulage un croyant d'une peine d'ici-bas, Allah le soulagera d'une peine du Jour de la Résurrection.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 2699,
        category: "Comportement",
        tags: ["Entraide", "Solidarité"]
    },
    {
        id: 15,
        text: "Méfiez-vous de l'injustice, car l'injustice sera des ténèbres le Jour de la Résurrection.",
        source: "Rapporté par Muslim",
        book: "Sahih Muslim",
        number: 2578,
        category: "Comportement",
        tags: ["Justice", "Oppression"]
    }
];
