import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useData } from '../../context/DataContext';
import { Sun, Moon, Sunrise, Star } from 'lucide-react-native';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw, shadows } from '../../constants/theme';
import { usePulse } from '../../lib/utils/animations';

const GreetingCard: React.FC = () => {
    const { currentUser, getStreak } = useData();
    const streak = getStreak(currentUser.id);
    const iconPulse = usePulse(0.97, 1.03, 1500);

    // Dynamic greeting based on time of day
    const hour = new Date().getHours();
    let greeting = "Salam";
    let subText = "Que la paix soit sur vous.";
    let IconComponent = Sun;
    let iconColor = '#F59E0B';

    if (hour < 5) {
        greeting = "Bonne nuit";
        subText = "Le repos est aussi une adoration.";
        IconComponent = Moon;
        iconColor = '#6366F1';
    } else if (hour < 12) {
        greeting = "Sabah el Kheir";
        subText = "Un nouveau jour de baraka.";
        IconComponent = Sunrise;
        iconColor = '#F59E0B';
    } else if (hour < 18) {
        greeting = "Bonjour";
        subText = "Gardez le souvenir d'Allah.";
        IconComponent = Sun;
        iconColor = '#F59E0B';
    } else {
        greeting = "Masa el Kheir";
        subText = "Apaisez votre cœur ce soir.";
        IconComponent = Star;
        iconColor = '#A78BFA';
    }

    const dateStr = new Date().toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.textContainer}>
                    <View style={styles.dateRow}>
                        <Animated.View style={iconPulse.style}>
                            <IconComponent size={18} color={iconColor} />
                        </Animated.View>
                        <Text style={styles.dateText}>{dateStr}</Text>
                    </View>
                    <Text style={styles.greetingText}>
                        {greeting},{'\n'}
                        <Text style={styles.nameText}>{currentUser.fullName}</Text>
                    </Text>
                    <Text style={styles.subText}>{subText}</Text>
                </View>

                <View style={styles.rightSection}>
                    {streak.currentDays > 0 && (
                        <View style={styles.streakBadge}>
                            <Text style={styles.streakIcon}>🔥</Text>
                            <Text style={styles.streakText}>{streak.currentDays}</Text>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: radius.xl,
        overflow: 'hidden',
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
        marginBottom: spacing.xl,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: spacing.xl,
    },
    textContainer: {
        flex: 1,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
        gap: spacing.sm,
    },
    dateText: {
        color: darkTheme.textMuted,
        fontSize: fs.sm,
        fontWeight: fw.medium,
        textTransform: 'capitalize',
    },
    greetingText: {
        color: darkTheme.text,
        fontSize: fs['3xl'],
        fontWeight: fw.extrabold,
        lineHeight: 38,
        marginBottom: spacing.sm,
    },
    nameText: {
        color: darkTheme.primary,
    },
    subText: {
        color: darkTheme.textSecondary,
        fontSize: fs.sm,
        fontWeight: fw.medium,
        lineHeight: 20,
    },
    rightSection: {
        alignItems: 'flex-end',
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        gap: spacing.xs,
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.2)',
    },
    streakIcon: {
        fontSize: 14,
    },
    streakText: {
        color: '#F59E0B',
        fontSize: fs.sm,
        fontWeight: fw.bold,
    },
});

export default GreetingCard;
