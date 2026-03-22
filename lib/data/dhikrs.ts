export interface Dhikr {
    id: string;
    arabic: string;
    phonetic: string;
    translation: string;
    target: number;
    benefit?: string;
}

export const DHIKRS: Dhikr[] = [
    {
        id: 'subhanallah',
        arabic: 'سُبْحَانَ الله',
        phonetic: 'Subhānallāh',
        translation: 'Gloire à Allah',
        target: 33,
        benefit: "Efface les péchés même s'ils sont comme l'écume de la mer"
    },
    {
        id: 'alhamdulillah',
        arabic: 'الْحَمْدُ لِلَّه',
        phonetic: 'Alhamdu lillāh',
        translation: 'Louange à Allah',
        target: 33,
        benefit: "Remplit la balance des bonnes actions"
    },
    {
        id: 'allahuakbar',
        arabic: 'اللهُ أَكْبَر',
        phonetic: 'Allāhu Akbar',
        translation: 'Allah est le Plus Grand',
        target: 33,
        benefit: "Proclame la grandeur d'Allah"
    },
    {
        id: 'lailahaillallah',
        arabic: 'لَا إِلَهَ إِلَّا الله',
        phonetic: 'Lā ilāha illallāh',
        translation: "Il n'y a de dieu qu'Allah",
        target: 100,
        benefit: "La meilleure des invocations"
    },
    {
        id: 'astaghfirullah',
        arabic: 'أَسْتَغْفِرُ الله',
        phonetic: 'Astaghfirullāh',
        translation: "Je demande pardon à Allah",
        target: 100,
        benefit: "Ouvre les portes de la subsistance et efface les soucis"
    },
    {
        id: 'salawat',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّد',
        phonetic: 'Allāhumma salli \'alā Muhammad',
        translation: 'Ô Allah, prie sur Muhammad',
        target: 10,
        benefit: "Allah prie 10 fois sur celui qui prie une fois sur le Prophète"
    }
];
