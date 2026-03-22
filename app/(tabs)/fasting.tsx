import React, { useState, useEffect, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ChevronLeft, Plus, Minus, Calendar, Flame, Trophy, Target, Moon } from 'lucide-react-native';
import { useData } from '../../context/DataContext';
import { useAuthStore } from '../../stores/authStore';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import {
    gregorianToHijri,
    isRamadan,
    daysUntilRamadan,
    HIJRI_MONTHS,
} from '../../lib/utils/hijri-calendar';
// Note: theme tokens imported above for future style migration

const { width } = Dimensions.get('window');

interface FastingLog {
    date: string;
    type: 'obligatory' | 'sunnah' | 'nafl' | 'makeup';
    completed: boolean;
}

export default function FastingScreen() {
    const router = useRouter();
    const user = useAuthStore(state => state.user);

    // État local (à connecter à Supabase plus tard)
    const [fastingLogs, setFastingLogs] = useState<FastingLog[]>([]);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [totalFasts, setTotalFasts] = useState(0);
    const [makeupDays, setMakeupDays] = useState(0);

    const todayHijri = useMemo(() => gregorianToHijri(new Date()), []);
    const inRamadan = useMemo(() => isRamadan(), []);
    const daysToRamadan = useMemo(() => daysUntilRamadan(), []);

    const todayStr = new Date().toISOString().split('T')[0];
    const todayFast = fastingLogs.find(log => log.date === todayStr);

    const toggleTodayFast = (type: FastingLog['type'] = 'sunnah') => {
        if (todayFast) {
            setFastingLogs(logs => logs.filter(log => log.date !== todayStr));
            setTotalFasts(prev => prev - 1);
        } else {
            setFastingLogs(logs => [...logs, { date: todayStr, type, completed: true }]);
            setTotalFasts(prev => prev + 1);
        }
        calculateStreak();
    };

    const calculateStreak = () => {
        // Simple streak calculation
        let streak = 0;
        const today = new Date();

        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            if (fastingLogs.find(log => log.date === dateStr)) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }

        setCurrentStreak(streak);
    };

    useEffect(() => {
        calculateStreak();
    }, [fastingLogs]);

    const addMakeupDay = () => {
        setMakeupDays(prev => prev + 1);
    };

    const completeMakeupDay = () => {
        if (makeupDays > 0) {
            setMakeupDays(prev => prev - 1);
            setTotalFasts(prev => prev + 1);
        }
    };

    // Calcul des jours recommandés pour ce mois
    const getRecommendedDays = () => {
        const days: { day: number; reason: string; icon: string }[] = [];

        // Lundis et jeudis
        const today = new Date();
        const month = today.getMonth();
        const year = today.getFullYear();

        for (let d = 1; d <= new Date(year, month + 1, 0).getDate(); d++) {
            const date = new Date(year, month, d);
            const dayOfWeek = date.getDay();
            const hijri = gregorianToHijri(date);

            if (dayOfWeek === 1) {
                days.push({ day: d, reason: 'Lundi', icon: '📅' });
            } else if (dayOfWeek === 4) {
                days.push({ day: d, reason: 'Jeudi', icon: '📅' });
            }

            // Jours blancs
            if ([13, 14, 15].includes(hijri.day)) {
                days.push({ day: d, reason: `Jour blanc (${hijri.day})`, icon: '⚪' });
            }
        }

        return days.filter(d => d.day >= today.getDate()).slice(0, 6);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <ChevronLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>🍽️ Suivi du Jeûne</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Carte principale - Aujourd'hui */}
                <LinearGradient
                    colors={todayFast ? ['#10B981', '#059669'] : ['#1E293B', '#334155']}
                    style={styles.mainCard}
                >
                    <View style={styles.dateContainer}>
                        <Moon size={32} color="#FEF3C7" />
                        <View style={styles.dateInfo}>
                            <Text style={styles.dateHijri}>{todayHijri.day} {todayHijri.monthName}</Text>
                            <Text style={styles.dateGregorian}>
                                {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.statusContainer}>
                        <Text style={styles.statusIcon}>{todayFast ? '✅' : '🌙'}</Text>
                        <Text style={styles.statusText}>
                            {todayFast ? 'Jeûne enregistré!' : "Jeûnez-vous aujourd'hui?"}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.fastButton, todayFast && styles.fastButtonDone]}
                        onPress={() => toggleTodayFast()}
                    >
                        <Text style={styles.fastButtonText}>
                            {todayFast ? 'Annuler le jeûne' : 'Marquer le jeûne'}
                        </Text>
                    </TouchableOpacity>
                </LinearGradient>

                {/* Statistiques */}
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <LinearGradient colors={['#F59E0B', '#D97706']} style={styles.statIcon}>
                            <Flame size={24} color="#FFFFFF" />
                        </LinearGradient>
                        <Text style={styles.statValue}>{currentStreak}</Text>
                        <Text style={styles.statLabel}>Série actuelle</Text>
                    </View>

                    <View style={styles.statCard}>
                        <LinearGradient colors={['#10B981', '#059669']} style={styles.statIcon}>
                            <Trophy size={24} color="#FFFFFF" />
                        </LinearGradient>
                        <Text style={styles.statValue}>{totalFasts}</Text>
                        <Text style={styles.statLabel}>Total jeûnes</Text>
                    </View>

                    <View style={styles.statCard}>
                        <LinearGradient colors={['#EF4444', '#DC2626']} style={styles.statIcon}>
                            <Target size={24} color="#FFFFFF" />
                        </LinearGradient>
                        <Text style={styles.statValue}>{makeupDays}</Text>
                        <Text style={styles.statLabel}>À rattraper</Text>
                    </View>
                </View>

                {/* Compteur Ramadan */}
                {!inRamadan && daysToRamadan > 0 && daysToRamadan < 120 && (
                    <View style={styles.ramadanCard}>
                        <Text style={styles.ramadanEmoji}>🌙</Text>
                        <View style={styles.ramadanInfo}>
                            <Text style={styles.ramadanTitle}>Ramadan 1447</Text>
                            <Text style={styles.ramadanSubtitle}>{daysToRamadan} jours restants</Text>
                        </View>
                        <View style={styles.ramadanProgress}>
                            <View style={[styles.ramadanProgressBar, { width: `${Math.max(0, 100 - (daysToRamadan / 3.65))}%` }]} />
                        </View>
                    </View>
                )}

                {inRamadan && (
                    <LinearGradient colors={['#8B5CF6', '#7C3AED']} style={styles.ramadanActiveCard}>
                        <Text style={styles.ramadanActiveEmoji}>✨</Text>
                        <View>
                            <Text style={styles.ramadanActiveTitle}>Ramadan Mubarak!</Text>
                            <Text style={styles.ramadanActiveSubtitle}>
                                Jour {todayHijri.day} sur ~30
                            </Text>
                        </View>
                    </LinearGradient>
                )}

                {/* Jours de rattrapage */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>📝 Jours à rattraper</Text>
                    </View>

                    <View style={styles.makeupCard}>
                        <View style={styles.makeupCounter}>
                            <TouchableOpacity
                                style={[styles.counterButton, styles.counterButtonMinus]}
                                onPress={completeMakeupDay}
                                disabled={makeupDays === 0}
                            >
                                <Minus size={20} color="#FFFFFF" />
                            </TouchableOpacity>

                            <View style={styles.counterValue}>
                                <Text style={styles.counterNumber}>{makeupDays}</Text>
                                <Text style={styles.counterLabel}>jours</Text>
                            </View>

                            <TouchableOpacity
                                style={[styles.counterButton, styles.counterButtonPlus]}
                                onPress={addMakeupDay}
                            >
                                <Plus size={20} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.makeupHint}>
                            Utilisez - quand vous rattrapez un jour
                        </Text>
                    </View>
                </View>

                {/* Jours recommandés */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🌟 Jours recommandés ce mois</Text>

                    <View style={styles.recommendedGrid}>
                        {getRecommendedDays().map((day, index) => (
                            <View key={index} style={styles.recommendedCard}>
                                <Text style={styles.recommendedDay}>{day.day}</Text>
                                <Text style={styles.recommendedIcon}>{day.icon}</Text>
                                <Text style={styles.recommendedReason}>{day.reason}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Types de jeûne */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📚 Types de jeûne</Text>

                    <View style={styles.typesList}>
                        {[
                            { type: 'Lundi & Jeudi', desc: 'Sunna hebdomadaire du Prophète ﷺ', icon: '📅' },
                            { type: 'Jours blancs', desc: '13, 14, 15 de chaque mois hijri', icon: '⚪' },
                            { type: 'Achoura', desc: '9-10 ou 10-11 Muharram', icon: '🤲' },
                            { type: 'Arafat', desc: '9 Dhul Hijjah (non-pèlerins)', icon: '🕋' },
                            { type: 'Chawal', desc: '6 jours après l\'Aïd al-Fitr', icon: '✨' },
                        ].map((item, index) => (
                            <View key={index} style={styles.typeCard}>
                                <Text style={styles.typeIcon}>{item.icon}</Text>
                                <View style={styles.typeInfo}>
                                    <Text style={styles.typeName}>{item.type}</Text>
                                    <Text style={styles.typeDesc}>{item.desc}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    mainCard: {
        marginHorizontal: 24,
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    dateInfo: {
        flex: 1,
    },
    dateHijri: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    dateGregorian: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 2,
        textTransform: 'capitalize',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    statusIcon: {
        fontSize: 32,
    },
    statusText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    fastButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    fastButtonDone: {
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    fastButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    statsGrid: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },
    statIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    statLabel: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 4,
        textAlign: 'center',
    },
    ramadanCard: {
        marginHorizontal: 24,
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    ramadanEmoji: {
        fontSize: 32,
    },
    ramadanInfo: {
        flex: 1,
    },
    ramadanTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    ramadanSubtitle: {
        fontSize: 14,
        color: '#10B981',
        marginTop: 2,
    },
    ramadanProgress: {
        width: 60,
        height: 6,
        backgroundColor: '#334155',
        borderRadius: 3,
    },
    ramadanProgressBar: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 3,
    },
    ramadanActiveCard: {
        marginHorizontal: 24,
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    ramadanActiveEmoji: {
        fontSize: 40,
    },
    ramadanActiveTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    ramadanActiveSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    makeupCard: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 20,
    },
    makeupCounter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        marginBottom: 16,
    },
    counterButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    counterButtonMinus: {
        backgroundColor: '#EF4444',
    },
    counterButtonPlus: {
        backgroundColor: '#10B981',
    },
    counterValue: {
        alignItems: 'center',
    },
    counterNumber: {
        fontSize: 48,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    counterLabel: {
        fontSize: 14,
        color: '#94A3B8',
    },
    makeupHint: {
        textAlign: 'center',
        fontSize: 12,
        color: '#64748B',
    },
    recommendedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    recommendedCard: {
        width: (width - 72) / 3,
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
    },
    recommendedDay: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    recommendedIcon: {
        fontSize: 16,
        marginVertical: 4,
    },
    recommendedReason: {
        fontSize: 10,
        color: '#94A3B8',
        textAlign: 'center',
    },
    typesList: {
        gap: 12,
    },
    typeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        gap: 16,
    },
    typeIcon: {
        fontSize: 24,
    },
    typeInfo: {
        flex: 1,
    },
    typeName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    typeDesc: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
});
