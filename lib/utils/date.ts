import { format, isToday, isYesterday, formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (date: Date | string | number, formatStr: string = 'PP') => {
    return format(new Date(date), formatStr, { locale: fr });
};

export const formatRelativeTime = (date: Date | string | number) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr });
};

export const isSameDay = (date1: Date, date2: Date) => {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
};

export const getGreetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 5) return 'Bonne nuit';
    if (hour < 12) return 'Sabah el Kheir';
    if (hour < 18) return 'Bonjour';
    return 'Masa el Kheir';
};
