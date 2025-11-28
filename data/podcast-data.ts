
// data/podcast-data.ts
import { PodcastSeries } from '../types.ts';

export const PODCAST_DATA: PodcastSeries[] = [
    {
        id: 'yasir-qadhi-seerah',
        title: "La Vie du Prophète ﷺ",
        author: "Sheikh Yasir Qadhi",
        coverArt: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Mosquée du Prophète (Médine)
        description: "Une série complète et détaillée sur la vie du Prophète Muhammad ﷺ, de sa naissance à son décès.",
        episodes: [
            {
                id: 'yqs-ep1',
                title: "Introduction et Arabie Pré-Islamique",
                duration: 3595, // 59:55
                audioSrc: 'https://d3ctxlq1ktw2nl.cloudfront.net/production/exports/60025373/62276532/5a7d3a2db7c09.m4a',
                transcript: [
                    { timestamp: 0, text: "Bismillah hir rahman nir raheem. Al hamdu lillahi rabbil 'alameen..." },
                    { timestamp: 15, text: "Welcome to the new series on the life of the Prophet Muhammad, sallallahu alayhi wa sallam." },
                    { timestamp: 25, text: "Before we can understand the life of the Prophet, we must understand the world he was sent to." },
                    { timestamp: 40, text: "Let's talk about the geography and the people of Pre-Islamic Arabia, the Jahiliyyah." },
                    { timestamp: 65, text: "Arabia is a vast peninsula, largely desert, which shaped the character of its inhabitants." },
                    { timestamp: 120, text: "There were two main groups of Arabs: the extinct Arabs (Arab al-Ba'ida) and the remaining Arabs (Arab al-Baqiyah)." },
                ]
            },
            {
                id: 'yqs-ep2',
                title: "De Ibrahim (AS) à Qusayy",
                duration: 3605, // 1:00:05
                audioSrc: 'https://d3ctxlq1ktw2nl.cloudfront.net/production/exports/60025373/62276527/d38096f3ac7c9.m4a',
                transcript: [
                    { timestamp: 0, text: "We continue our journey into the history that precedes our Prophet ﷺ." },
                    { timestamp: 12, text: "The story of Makkah begins with Ibrahim 'alayhis salaam." },
                    { timestamp: 28, text: "He was commanded by Allah to leave his wife Hajar and his infant son Isma'il in this barren valley." },
                    { timestamp: 50, text: "It is from this noble lineage that the Quraysh, and eventually our Prophet ﷺ, would come." },
                    { timestamp: 150, text: "Generations later, a man named Qusayy ibn Kilab would unite the tribes of Quraysh and establish their authority in Makkah." },
                ]
            }
        ]
    },
    {
        id: 'omar-suleiman-firsts',
        title: "The Firsts: Les Pionniers de l'Islam",
        author: "Dr. Omar Suleiman",
        coverArt: 'https://images.unsplash.com/photo-1565552052455-2347d59bf4f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // La Kaaba (Mecque)
        description: "Plongez dans la vie des premières et plus grandes personnalités de l'histoire islamique, de Adam (AS) aux Compagnons.",
        episodes: [
            {
                id: 'osf-ep1',
                title: "Adam (AS): Le Premier Homme",
                duration: 2100, // 35:00
                audioSrc: 'https://islamicaudio.stream/TheFirstsYAQI/01-Adam-AS-The-First-Man.mp3',
                transcript: [
                    { timestamp: 0, text: "In the name of Allah, Most Gracious, Most Merciful." },
                    { timestamp: 10, text: "We start this series 'The Firsts' with the first of humanity, our father Adam (alayhis salam)." },
                    { timestamp: 30, text: "Allah tells the angels 'I will place a vicegerent on earth'." },
                    { timestamp: 60, text: "The creation of Adam was a unique and honored creation." },
                ]
            },
            {
                id: 'osf-ep2',
                title: "Habil & Qabil: Le Premier Sang",
                duration: 2280, // 38:00
                audioSrc: 'https://islamicaudio.stream/TheFirstsYAQI/02-Habil-Qabil-The-First-Blood.mp3',
                transcript: [
                    { timestamp: 0, text: "The story of the two sons of Adam, Habil and Qabil (Abel and Cain)." },
                    { timestamp: 15, text: "It is the first story of envy, murder, and repentance in human history." },
                    { timestamp: 45, text: "Both of them offered a sacrifice to Allah. One was accepted, and the other was not." },
                ]
            }
        ]
    },
    {
        id: 'farid-mounir-prophetes',
        title: "Histoires des Prophètes",
        author: "Farid Mounir",
        coverArt: 'https://images.unsplash.com/photo-1580816552394-c228622cb589?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Dôme du Rocher
        description: "Découvrez les récits captivants des prophètes de l'Islam, de Adam à Muhammad ﷺ, racontés de manière accessible en français.",
        episodes: [
            {
                id: 'fmh-ep1',
                title: "Histoire de Adam (AS)",
                duration: 2940, // 49:00
                audioSrc: 'https://islamicaudio.stream/FaridMounirHistoiresDesProphetes/01Adam.mp3',
                transcript: [
                    { timestamp: 0, text: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
                    { timestamp: 12, text: "Aujourd'hui, nous allons commencer par la première des histoires, l'histoire de notre père à tous, Adam (alayhis salam)." },
                    { timestamp: 35, text: "Allah a annoncé aux anges qu'il allait établir un lieutenant, un khalifa, sur terre." },
                ]
            },
            {
                id: 'fmh-ep2',
                title: "Histoire d'Idriss et Nouh (AS)",
                duration: 3120, // 52:00
                audioSrc: 'https://islamicaudio.stream/FaridMounirHistoiresDesProphetes/02Idrissnouh.mp3',
                transcript: [
                    { timestamp: 0, text: "Après la mort d'Adam (alayhis salam), l'humanité a continué à adorer Allah seul pendant plusieurs générations." },
                    { timestamp: 25, text: "Puis le Chaytan est venu et a introduit l'idolâtrie." },
                    { timestamp: 50, text: "C'est alors qu'Allah a envoyé le prophète Nouh (Noé) pour appeler son peuple à revenir au monothéisme." },
                ]
            }
        ]
    },
    {
        id: 'nouman-ali-khan-quran',
        title: "Réflexions Coraniques",
        author: "Nouman Ali Khan",
        coverArt: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Coran
        description: "Des analyses profondes et accessibles sur des versets et sourates clés du Coran.",
        episodes: [
            {
                id: 'nak-ep1',
                title: "Sourate Al-Fatiha - Une Introduction",
                duration: 1812, // 30:12
                audioSrc: 'https://islamicaudio.stream/nouman-ali-khan-bayyinah-podcast/Nouman%20Ali%20Khan%20-%20Bayyinah%20Podcast%20-%20Quran%20-%20001%20Fatihah.mp3',
                transcript: [
                    { timestamp: 0, text: "So, let's begin with the greatest surah of the Quran, Al-Fatihah." },
                    { timestamp: 10, text: "It is called 'The Opening' but it is also Umm al-Kitab, the mother of the book." },
                    { timestamp: 22, text: "Every single prayer, we recite this surah. But how often do we reflect on its meanings?" },
                    { timestamp: 45, text: "Al-ḥamdu lillāhi rabbi l-ʿālamīn. All praise is for Allah, the Master of all worlds." },
                    { timestamp: 70, text: "The word 'Rabb' is not just Lord or Master, it implies someone who nurtures, who sustains, who allows things to grow to their perfection." },
                    { timestamp: 110, text: "This is a comprehensive statement of our relationship with Allah." },
                ]
            }
        ]
    }
];
