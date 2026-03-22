import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, Clock, Star, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react-native';
import {
    gregorianToHijri,
    formatHijriDate,
    getEventsForDate,
    getUpcomingEvents,
    isWhiteDay,
    isRecommendedFastingDay,
    isRamadan,
    daysUntilRamadan,
    HIJRI_MONTHS,
    IslamicEvent,
} from '../../lib/utils/hijri-calendar';

const { width } = Dimensions.get('window');
const DAY_SIZE = (width - 80) / 7;

export default function HijriCalendarScreen() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const todayHijri = useMemo(() => gregorianToHijri(new Date()), []);
    const selectedHijri = useMemo(() => gregorianToHijri(selectedDate), [selectedDate]);
    const isInRamadan = useMemo(() => isRamadan(), []);
    const daysToRamadan = useMemo(() => daysUntilRamadan(), []);
    const upcomingEvents = useMemo(() => getUpcomingEvents(60), []);
    const selectedEvents = useMemo(() => getEventsForDate(selectedHijri), [selectedHijri]);

    // Générer les jours du mois actuel
    const calendarDays = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();

        const days: { date: Date; hijri: ReturnType<typeof gregorianToHijri>; isCurrentMonth: boolean }[] = [];

        // Jours du mois précédent
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = startingDay - 1; i >= 0; i--) {
            const date = new Date(year, month - 1, prevMonthLastDay - i);
            days.push({ date, hijri: gregorianToHijri(date), isCurrentMonth: false });
        }

        // Jours du mois actuel
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            days.push({ date, hijri: gregorianToHijri(date), isCurrentMonth: true });
        }

        // Jours du mois suivant
        const remainingDays = 42 - days.length; // 6 semaines * 7 jours
        for (let i = 1; i <= remainingDays; i++) {
            const date = new Date(year, month + 1, i);
            days.push({ date, hijri: gregorianToHijri(date), isCurrentMonth: false });
        }

        return days;
    }, [currentDate]);

    const goToPrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const goToToday = () => {
        setCurrentDate(new Date());
        setSelectedDate(new Date());
    };

    const isToday = (date: Date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const isSelected = (date: Date) => {
        return date.toDateString() === selectedDate.toDateString();
    };

    const getEventTypeColor = (type: IslamicEvent['type']) => {
        switch (type) {
            case 'celebration': return ['#F59E0B', '#D97706'];
            case 'fasting': return ['#10B981', '#059669'];
            case 'sacred': return ['#8B5CF6', '#7C3AED'];
            case 'recommended': return ['#3B82F6', '#2563EB'];
            default: return ['#6B7280', '#4B5563'];
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header avec date Hijri */}
                <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.header}>
                    <View style={styles.headerContent}>
                        <View>
                            <Text style={styles.headerTitle}>📅 Calendrier Hijri</Text>
                            <Text style={styles.hijriDate}>{formatHijriDate(todayHijri)}</Text>
                            <Text style={styles.hijriArabic}>{todayHijri.monthNameArabic}</Text>
                        </View>
                        <View style={styles.moonContainer}>
                            <Moon size={48} color="#FEF3C7" fill="#FEF3C7" />
                        </View>
                    </View>

                    {/* Compteur Ramadan */}
                    {!isInRamadan && daysToRamadan > 0 && daysToRamadan < 100 && (
                        <View style={styles.ramadanBanner}>
                            <Text style={styles.ramadanEmoji}>🌙</Text>
                            <View>
                                <Text style={styles.ramadanTitle}>Ramadan approche!</Text>
                                <Text style={styles.ramadanDays}>{daysToRamadan} jours restants</Text>
                            </View>
                        </View>
                    )}

                    {isInRamadan && (
                        <LinearGradient colors={['#10B981', '#059669']} style={styles.ramadanActiveBanner}>
                            <Text style={styles.ramadanActiveEmoji}>✨</Text>
                            <Text style={styles.ramadanActiveText}>Ramadan Mubarak!</Text>
                        </LinearGradient>
                    )}
                </LinearGradient>

                {/* Navigation du calendrier */}
                <View style={styles.calendarNav}>
                    <TouchableOpacity onPress={goToPrevMonth} style={styles.navButton}>
                        <ChevronLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={goToToday}>
                        <Text style={styles.monthTitle}>
                            {currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={goToNextMonth} style={styles.navButton}>
                        <ChevronRight size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Jours de la semaine */}
                <View style={styles.weekDays}>
                    {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => (
                        <Text key={day} style={styles.weekDayText}>{day}</Text>
                    ))}
                </View>

                {/* Grille du calendrier */}
                <View style={styles.calendarGrid}>
                    {calendarDays.map((day, index) => {
                        const events = getEventsForDate(day.hijri);
                        const hasEvent = events.length > 0;
                        const isWhiteDayFlag = isWhiteDay(day.hijri.day);
                        const isFastingDay = isRecommendedFastingDay(day.date);

                        return (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.dayCell,
                                    !day.isCurrentMonth && styles.dayCellInactive,
                                    isToday(day.date) && styles.dayCellToday,
                                    isSelected(day.date) && styles.dayCellSelected,
                                ]}
                                onPress={() => setSelectedDate(day.date)}
                            >
                                <Text style={[
                                    styles.gregorianDay,
                                    !day.isCurrentMonth && styles.gregorianDayInactive,
                                    isToday(day.date) && styles.gregorianDayToday,
                                    isSelected(day.date) && styles.gregorianDaySelected,
                                ]}>
                                    {day.date.getDate()}
                                </Text>
                                <Text style={[
                                    styles.hijriDay,
                                    !day.isCurrentMonth && styles.hijriDayInactive,
                                    isSelected(day.date) && styles.hijriDaySelected,
                                ]}>
                                    {day.hijri.day}
                                </Text>

                                {/* Indicateurs */}
                                <View style={styles.indicators}>
                                    {hasEvent && <View style={[styles.indicator, styles.indicatorEvent]} />}
                                    {isWhiteDayFlag && <View style={[styles.indicator, styles.indicatorWhite]} />}
                                    {isFastingDay && !hasEvent && <View style={[styles.indicator, styles.indicatorFasting]} />}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Légende */}
                <View style={styles.legend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
                        <Text style={styles.legendText}>Événement</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: '#FFFFFF' }]} />
                        <Text style={styles.legendText}>Jour blanc</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
                        <Text style={styles.legendText}>Jeûne recommandé</Text>
                    </View>
                </View>

                {/* Événements du jour sélectionné */}
                {selectedEvents.length > 0 && (
                    <View style={styles.selectedEventsSection}>
                        <Text style={styles.sectionTitle}>
                            📌 {selectedDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                        </Text>
                        {selectedEvents.map(event => (
                            <LinearGradient
                                key={event.id}
                                colors={getEventTypeColor(event.type)}
                                style={styles.eventCard}
                            >
                                <Text style={styles.eventIcon}>{event.icon}</Text>
                                <View style={styles.eventInfo}>
                                    <Text style={styles.eventName}>{event.name}</Text>
                                    <Text style={styles.eventArabic}>{event.nameArabic}</Text>
                                    <Text style={styles.eventDesc}>{event.description}</Text>
                                </View>
                            </LinearGradient>
                        ))}
                    </View>
                )}

                {/* Événements à venir */}
                <View style={styles.upcomingSection}>
                    <Text style={styles.sectionTitle}>🗓️ Événements à venir</Text>
                    {upcomingEvents.slice(0, 5).map((item, index) => (
                        <TouchableOpacity
                            key={`${item.event.id}-${index}`}
                            style={styles.upcomingCard}
                            onPress={() => setSelectedDate(item.date)}
                        >
                            <LinearGradient
                                colors={getEventTypeColor(item.event.type)}
                                style={styles.upcomingIcon}
                            >
                                <Text style={styles.upcomingEmoji}>{item.event.icon}</Text>
                            </LinearGradient>
                            <View style={styles.upcomingInfo}>
                                <Text style={styles.upcomingName}>{item.event.name}</Text>
                                <Text style={styles.upcomingDate}>
                                    {item.daysUntil === 0 ? "Aujourd'hui" :
                                        item.daysUntil === 1 ? "Demain" :
                                            `Dans ${item.daysUntil} jours`}
                                </Text>
                            </View>
                            <ChevronRight size={20} color="#64748B" />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        padding: 24,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    hijriDate: {
        fontSize: 18,
        fontWeight: '600',
        color: '#10B981',
    },
    hijriArabic: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FFFFFF',
        marginTop: 4,
        fontFamily: 'serif',
    },
    moonContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(254, 243, 199, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ramadanBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderRadius: 16,
        padding: 16,
        marginTop: 16,
        gap: 12,
    },
    ramadanEmoji: {
        fontSize: 32,
    },
    ramadanTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#10B981',
    },
    ramadanDays: {
        fontSize: 14,
        color: '#FFFFFF',
        marginTop: 2,
    },
    ramadanActiveBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        padding: 16,
        marginTop: 16,
        gap: 8,
    },
    ramadanActiveEmoji: {
        fontSize: 24,
    },
    ramadanActiveText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    calendarNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    navButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    monthTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        textTransform: 'capitalize',
    },
    weekDays: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginBottom: 8,
    },
    weekDayText: {
        width: DAY_SIZE,
        textAlign: 'center',
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 24,
    },
    dayCell: {
        width: DAY_SIZE,
        height: DAY_SIZE + 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: 4,
    },
    dayCellInactive: {
        opacity: 0.3,
    },
    dayCellToday: {
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
    },
    dayCellSelected: {
        backgroundColor: '#10B981',
    },
    gregorianDay: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    gregorianDayInactive: {
        color: '#64748B',
    },
    gregorianDayToday: {
        color: '#10B981',
    },
    gregorianDaySelected: {
        color: '#FFFFFF',
    },
    hijriDay: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 1,
    },
    hijriDayInactive: {
        color: '#475569',
    },
    hijriDaySelected: {
        color: 'rgba(255,255,255,0.8)',
    },
    indicators: {
        flexDirection: 'row',
        gap: 2,
        marginTop: 2,
    },
    indicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
    indicatorEvent: {
        backgroundColor: '#F59E0B',
    },
    indicatorWhite: {
        backgroundColor: '#FFFFFF',
    },
    indicatorFasting: {
        backgroundColor: '#10B981',
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        paddingVertical: 16,
        paddingHorizontal: 24,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendText: {
        fontSize: 11,
        color: '#94A3B8',
    },
    selectedEventsSection: {
        paddingHorizontal: 24,
        marginTop: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    eventCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        gap: 16,
    },
    eventIcon: {
        fontSize: 32,
    },
    eventInfo: {
        flex: 1,
    },
    eventName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    eventArabic: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.8)',
        fontFamily: 'serif',
        marginTop: 2,
    },
    eventDesc: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 4,
    },
    upcomingSection: {
        paddingHorizontal: 24,
        marginTop: 24,
    },
    upcomingCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        gap: 12,
    },
    upcomingIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    upcomingEmoji: {
        fontSize: 24,
    },
    upcomingInfo: {
        flex: 1,
    },
    upcomingName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    upcomingDate: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
});
