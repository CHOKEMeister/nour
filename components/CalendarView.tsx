
import React, { useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import { PrayerLog, User, PRAYER_NAMES } from '../types.ts';
import { gregorianToHijri, hijriToGregorian, getDaysInHijriMonth, getHijriMonthName } from '../utils/date-converter.ts';
import { ISLAMIC_EVENTS } from '../data/islamic-events.ts';

const DayDetailModal: React.FC<{ date: Date, logs: { user: User, log: PrayerLog }[], onClose: () => void }> = ({ date, logs, onClose }) => {
    const { getTasbihCountForDate } = useData();
    const dateStr = date.toISOString().split('T')[0];
    const hijriDate = gregorianToHijri(date);
    const hijriDateString = `${hijriDate.day} ${hijriDate.monthName} ${hijriDate.year}`;
    const isWhiteDay = hijriDate.day >= 13 && hijriDate.day <= 15;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-[rgb(var(--color-bg-card))] rounded-xl shadow-lg p-6 w-full max-w-lg animate-slide-in-up" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">
                            {date.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
                        </h3>
                        <div className="flex items-center gap-2">
                            <p className="text-sm font-normal text-[rgb(var(--color-text-muted))]">{hijriDateString}</p>
                            {isWhiteDay && <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">Jour Blanc</span>}
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))]">
                        <i className="fa-solid fa-times"></i>
                    </button>
                </div>
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {logs.map(({ user, log }) => {
                        const tasbihCount = getTasbihCountForDate(user.id, dateStr);
                        return (
                            <div key={user.id} className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg">
                                <h4 className="font-semibold text-[rgb(var(--color-text-base))] mb-2">{user.displayName}</h4>
                                <ul className="text-sm space-y-1">
                                    {PRAYER_NAMES.map(pName => {
                                        const prayer = log.prayers.find(p => p.name === pName);
                                        return (
                                            <li key={pName} className="flex items-center justify-between">
                                                <span>{pName}</span>
                                                {prayer?.completed ? <i className="fa-solid fa-check text-teal-500"></i> : <i className="fa-solid fa-times text-red-500"></i>}
                                            </li>
                                        );
                                    })}
                                </ul>
                                {log.supererogatoryPrayers.length > 0 && (
                                    <div className="mt-2 pt-2 border-t border-[rgb(var(--color-border))]">
                                        <h5 className="text-xs font-bold text-[rgb(var(--color-text-muted))]">Surérogatoires :</h5>
                                        <ul className="text-sm space-y-1 mt-1">
                                            {log.supererogatoryPrayers.map(p => (
                                                <li key={p.name} className="flex items-center justify-between">
                                                    <span>{p.name}</span>
                                                    <i className="fa-solid fa-check text-sky-500"></i>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {tasbihCount > 0 && (
                                     <div className="mt-2 pt-2 border-t border-[rgb(var(--color-border))]">
                                         <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2">
                                                <i className="fa-solid fa-hand-dots text-sm text-[rgb(var(--color-primary))]"></i>
                                                <span className="font-semibold">Tasbih</span>
                                            </div>
                                            <span className="font-bold text-[rgb(var(--color-primary))]">{tasbihCount}</span>
                                         </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const GregorianCalendar: React.FC<{ onDayClick: (date: Date) => void }> = ({ onDayClick }) => {
    const { allGroupMembers, getPrayerLogForDate } = useData();
    const [currentDate, setCurrentDate] = useState(new Date());

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDayOfWeek = startOfMonth.getDay(); 
    const daysInMonth = endOfMonth.getDate();

    const calendarDays = [];
    for (let i = 0; i < startDayOfWeek; i++) {
        calendarDays.push(<div key={`pad-start-${i}`} className="p-2 border-t border-l border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-muted))] opacity-50 min-h-[100px]"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dateStr = date.toISOString().split('T')[0];
        const logs = allGroupMembers.map(user => ({ user, log: getPrayerLogForDate(user.id, dateStr) }));
        const isToday = new Date().toDateString() === date.toDateString();

        const hijriDate = gregorianToHijri(date);
        const event = ISLAMIC_EVENTS.find(e => e.month === hijriDate.month && e.day === hijriDate.day);
        const isRamadanDay = hijriDate.month === 9;
        const isDhulHijjahHighlight = hijriDate.month === 12 && hijriDate.day <= 10;
        const isWhiteDay = hijriDate.day >= 13 && hijriDate.day <= 15;

        let specialDayClass = '';
        if (isRamadanDay) specialDayClass = 'bg-violet-50 dark:bg-violet-900/30';
        if (isDhulHijjahHighlight) specialDayClass = 'bg-amber-50 dark:bg-amber-900/30';


        calendarDays.push(
            <div key={day} onClick={() => onDayClick(date)} className={`relative p-2 border-t border-l border-[rgb(var(--color-border))] cursor-pointer hover:bg-[rgb(var(--color-bg-muted))] transition min-h-[100px] ${isToday ? 'bg-teal-500/10' : ''} ${specialDayClass}`}>
                <div className="flex justify-between items-start">
                    <span className={`font-bold ${isToday ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-base))]'}`}>{day}</span>
                    <span className="text-xs font-semibold text-[rgb(var(--color-text-muted))]">{hijriDate.day}</span>
                </div>
                
                {isRamadanDay && !event && <i className="fa-solid fa-moon text-violet-200 dark:text-violet-800 absolute top-1.5 right-1.5 text-xs opacity-70"></i>}
                {isDhulHijjahHighlight && !event && <i className="fa-solid fa-kaaba text-amber-200 dark:text-amber-800 absolute top-1.5 right-1.5 text-xs opacity-70"></i>}
                {isWhiteDay && !event && !isRamadanDay && <i className="fa-regular fa-circle text-slate-400 absolute top-1.5 right-1.5 text-[10px] opacity-80" title="Jour Blanc"></i>}

                <div className="flex flex-wrap gap-1 mt-1">
                    {logs.map(({user, log}) => {
                        const completedCount = log.prayers.filter(p => p.completed).length;
                        const color = completedCount === 5 ? 'bg-teal-500' : completedCount > 0 ? 'bg-amber-500' : 'bg-slate-400';
                        return <div key={user.id} title={`${user.displayName}: ${completedCount}/5`} className={`w-2 h-2 rounded-full ${color}`}></div>;
                    })}
                </div>

                {event && (
                    <div className="absolute bottom-1 left-2 right-2 text-center">
                        <i className={`${event.icon} text-xs text-[rgb(var(--color-primary))]`}></i>
                        <p className="text-[10px] font-semibold text-[rgb(var(--color-text-muted))] leading-tight truncate">{event.name}</p>
                    </div>
                )}
            </div>
        );
    }

    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <button onClick={prevMonth} className="px-4 py-2 bg-[rgb(var(--color-bg-card))] rounded-lg hover:bg-[rgb(var(--color-bg-muted))] shadow"><i className="fa-solid fa-chevron-left"></i></button>
                <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{currentDate.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}</h2>
                <button onClick={nextMonth} className="px-4 py-2 bg-[rgb(var(--color-bg-card))] rounded-lg hover:bg-[rgb(var(--color-bg-muted))] shadow"><i className="fa-solid fa-chevron-right"></i></button>
            </div>
            <div className="grid grid-cols-7 bg-[rgb(var(--color-bg-card))] rounded-lg shadow-lg overflow-hidden border-b border-r border-[rgb(var(--color-border))]">
                {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => <div key={day} className="p-2 text-center font-bold border-t border-l border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] text-sm bg-[rgb(var(--color-bg-muted))]">{day}</div>)}
                {calendarDays}
            </div>
        </div>
    );
};

const HijriCalendar: React.FC<{ onDayClick: (date: Date) => void }> = ({ onDayClick }) => {
    const todayGregorian = new Date();
    const todayHijri = gregorianToHijri(todayGregorian);
    const [currentHijri, setCurrentHijri] = useState({ year: todayHijri.year, month: todayHijri.month });

    const nextMonth = () => setCurrentHijri(prev => prev.month === 12 ? { year: prev.year + 1, month: 1 } : { ...prev, month: prev.month + 1 });
    const prevMonth = () => setCurrentHijri(prev => prev.month === 1 ? { year: prev.year - 1, month: 12 } : { ...prev, month: prev.month - 1 });

    const daysInMonth = getDaysInHijriMonth(currentHijri.year, currentHijri.month);
    const firstDayGregorian = hijriToGregorian(currentHijri.year, currentHijri.month, 1);
    const startDay = firstDayGregorian.getUTCDay();

    const calendarDays = [];
    for (let i = 0; i < startDay; i++) {
        calendarDays.push(<div key={`pad-start-${i}`} className="p-2 border-t border-l border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-muted))] opacity-50 min-h-[100px]"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const gregorianDateForCell = hijriToGregorian(currentHijri.year, currentHijri.month, day);
        const event = ISLAMIC_EVENTS.find(e => e.month === currentHijri.month && e.day === day);
        const isToday = todayHijri.day === day && todayHijri.month === currentHijri.month && todayHijri.year === currentHijri.year;

        const isRamadanDay = currentHijri.month === 9;
        const isDhulHijjahHighlight = currentHijri.month === 12 && day <= 10;
        const isWhiteDay = day >= 13 && day <= 15;

        let specialDayClass = '';
        if (isRamadanDay) specialDayClass = 'bg-violet-50 dark:bg-violet-900/30';
        if (isDhulHijjahHighlight) specialDayClass = 'bg-amber-50 dark:bg-amber-900/30';

        calendarDays.push(
            <div key={day} onClick={() => onDayClick(gregorianDateForCell)} className={`relative p-2 border-t border-l border-[rgb(var(--color-border))] cursor-pointer hover:bg-[rgb(var(--color-bg-muted))] transition min-h-[100px] ${isToday ? 'bg-teal-500/10' : ''} ${specialDayClass}`}>
                <div className="flex justify-between items-start">
                    <span className={`font-bold text-lg ${isToday ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-base))]'}`}>{day}</span>
                    <span className="text-xs font-semibold text-[rgb(var(--color-text-muted))]">{gregorianDateForCell.getUTCDate()}</span>
                </div>
                
                {isRamadanDay && !event && <i className="fa-solid fa-moon text-violet-200 dark:text-violet-800 absolute top-1.5 right-1.5 text-xs opacity-70"></i>}
                {isDhulHijjahHighlight && !event && <i className="fa-solid fa-kaaba text-amber-200 dark:text-amber-800 absolute top-1.5 right-1.5 text-xs opacity-70"></i>}
                {isWhiteDay && !event && !isRamadanDay && <i className="fa-regular fa-circle text-slate-400 absolute top-1.5 right-1.5 text-[10px] opacity-80" title="Jour Blanc"></i>}

                {event && (
                    <div className="absolute bottom-2 left-2 right-2 text-center">
                        <i className={`${event.icon} text-[rgb(var(--color-primary))]`}></i>
                        <p className="text-xs font-semibold text-[rgb(var(--color-text-muted))] leading-tight mt-1">{event.name}</p>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <button onClick={prevMonth} className="px-4 py-2 bg-[rgb(var(--color-bg-card))] rounded-lg hover:bg-[rgb(var(--color-bg-muted))] shadow"><i className="fa-solid fa-chevron-left"></i></button>
                <h2 className="text-2xl font-bold text-[rgb(var(--color-text-base))]">{getHijriMonthName(currentHijri.month)} {currentHijri.year}</h2>
                <button onClick={nextMonth} className="px-4 py-2 bg-[rgb(var(--color-bg-card))] rounded-lg hover:bg-[rgb(var(--color-bg-muted))] shadow"><i className="fa-solid fa-chevron-right"></i></button>
            </div>
            <div className="grid grid-cols-7 bg-[rgb(var(--color-bg-card))] rounded-lg shadow-lg overflow-hidden border-b border-r border-[rgb(var(--color-border))]">
                {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => <div key={day} className="p-2 text-center font-bold border-t border-l border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] text-sm bg-[rgb(var(--color-bg-muted))]">{day}</div>)}
                {calendarDays}
            </div>
        </div>
    );
};


const CalendarView: React.FC = () => {
    const { allGroupMembers, getPrayerLogForDate } = useData();
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [activeTab, setActiveTab] = useState<'gregorian' | 'hijri'>('gregorian');
    
    const handleDayClick = (date: Date) => {
        setSelectedDate(date);
    };

    return (
        <div className="pb-20 md:pb-0 max-w-6xl mx-auto space-y-6">
             <div className="bg-[rgb(var(--color-bg-card))] rounded-xl shadow-lg p-2">
                <div className="grid grid-cols-2 gap-2">
                     <button
                        onClick={() => setActiveTab('gregorian')}
                        className={`flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                            activeTab === 'gregorian'
                                ? 'bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] shadow'
                                : 'hover:bg-[rgb(var(--color-bg-muted))]'
                        }`}
                    >
                        <i className="fa-solid fa-calendar-days"></i>
                        <span>Grégorien</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('hijri')}
                        className={`flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                            activeTab === 'hijri'
                                ? 'bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] shadow'
                                : 'hover:bg-[rgb(var(--color-bg-muted))]'
                        }`}
                    >
                        <i className="fa-solid fa-moon"></i>
                        <span>Hijri</span>
                    </button>
                </div>
            </div>

            {activeTab === 'gregorian' ? <GregorianCalendar onDayClick={handleDayClick} /> : <HijriCalendar onDayClick={handleDayClick} />}

            {selectedDate && (
                <DayDetailModal
                    date={selectedDate}
                    logs={allGroupMembers.map(user => ({
                        user,
                        log: getPrayerLogForDate(user.id, selectedDate.toISOString().split('T')[0])
                    }))}
                    onClose={() => setSelectedDate(null)}
                />
            )}
        </div>
    );
};

export default CalendarView;
