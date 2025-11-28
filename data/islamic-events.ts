import { IslamicEvent } from '../types.ts';

export const ISLAMIC_EVENTS: IslamicEvent[] = [
    { month: 1, day: 1, name: "Nouvel An Islamique", icon: "fa-solid fa-moon" },
    { month: 1, day: 10, name: "Achoura", icon: "fa-solid fa-water" },
    { month: 3, day: 12, name: "Mawlid (Naissance du Prophète ﷺ)", icon: "fa-solid fa-mosque" },
    { month: 7, day: 27, name: "Al-Isra wal Mi'raj", icon: "fa-solid fa-rocket" },
    { month: 9, day: 1, name: "1er jour de Ramadan", icon: "fa-solid fa-moon" },
    { month: 9, day: 27, name: "Laylat al-Qadr (probable)", icon: "fa-solid fa-star" },
    { month: 10, day: 1, name: "Aïd el-Fitr", icon: "fa-solid fa-star-and-crescent" },
    { month: 12, day: 9, name: "Jour d'Arafat", icon: "fa-solid fa-mountain-sun" },
    { month: 12, day: 10, name: "Aïd el-Adha", icon: "fa-solid fa-kaaba" },
];
