import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, BookOpen, CheckCircle2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { JUMUAH_SUNNAHS } from '../../constants/prayer-recitations';

export default function JumuahScreen() {
    const router = useRouter();
    const [completedSunnahs, setCompletedSunnahs] = useState<string[]>([]);

    const toggleSunnah = (id: string) => {
        setCompletedSunnahs(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const progress = completedSunnahs.length / JUMUAH_SUNNAHS.length;

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Guide du Vendredi</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                    {/* Hero */}
                    <View style={styles.heroCard}>
                        <Text style={styles.heroEmoji}>🕌</Text>
                        <Text style={styles.heroTitle}>Jumu'ah — Le Meilleur Jour</Text>
                        <Text style={styles.heroSubtitle}>
                            Le Prophète ﷺ a dit : « Le meilleur jour sur lequel le soleil se lève est le vendredi. »
                        </Text>
                        <Text style={styles.heroSource}>— Muslim</Text>
                    </View>

                    {/* Progress */}
                    <View style={styles.progressCard}>
                        <View style={styles.progressHeader}>
                            <Text style={styles.progressTitle}>Sunna du Vendredi</Text>
                            <Text style={styles.progressCount}>
                                {completedSunnahs.length}/{JUMUAH_SUNNAHS.length}
                            </Text>
                        </View>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                        </View>
                    </View>

                    {/* Sunnahs List */}
                    {JUMUAH_SUNNAHS.map((sunnah) => {
                        const isDone = completedSunnahs.includes(sunnah.id);
                        return (
                            <TouchableOpacity
                                key={sunnah.id}
                                style={[styles.sunnahCard, isDone && styles.sunnahCardDone]}
                                onPress={() => toggleSunnah(sunnah.id)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.sunnahHeader}>
                                    <Text style={styles.sunnahEmoji}>{sunnah.emoji}</Text>
                                    <View style={styles.sunnahInfo}>
                                        <Text style={[styles.sunnahTitle, isDone && styles.sunnahTitleDone]}>
                                            {sunnah.title}
                                        </Text>
                                        <Text style={styles.sunnahDesc}>{sunnah.description}</Text>
                                    </View>
                                    <View style={[styles.checkCircle, isDone && styles.checkCircleDone]}>
                                        {isDone ? (
                                            <CheckCircle2 size={24} color="#10B981" />
                                        ) : (
                                            <View style={styles.emptyCircle} />
                                        )}
                                    </View>
                                </View>

                                <View style={styles.hadithBox}>
                                    <BookOpen size={14} color={darkTheme.textMuted} />
                                    <Text style={styles.hadithText}>
                                        « {sunnah.hadith} »
                                    </Text>
                                </View>
                                <Text style={styles.sourceText}>📚 {sunnah.source}</Text>
                            </TouchableOpacity>
                        );
                    })}

                    {/* Extra info */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoTitle}>⏰ L'heure exaucée</Text>
                        <Text style={styles.infoText}>
                            Il y a une heure le vendredi pendant laquelle Allah exauce toute invocation.
                            Les savants disent qu'elle se situe entre la montée de l'imam sur le minbar
                            et la fin de la prière, ou dans la dernière heure avant le Maghrib.
                        </Text>
                        <Text style={styles.infoText}>
                            Profitez de ces moments pour faire des duas sincères pour vous, votre famille et la Oumma.
                        </Text>
                    </View>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoTitle}>📖 Sourate Al-Kahf</Text>
                        <Text style={styles.infoText}>
                            Celui qui lit la sourate Al-Kahf le vendredi sera éclairé d'une lumière entre
                            les deux vendredis. Vous pouvez la lire du jeudi soir (après le Maghrib)
                            jusqu'au coucher du soleil le vendredi.
                        </Text>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },

    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text },

    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Hero
    heroCard: { alignItems: 'center', backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.xl, marginBottom: spacing.lg },
    heroEmoji: { fontSize: 56, marginBottom: spacing.md },
    heroTitle: { fontSize: 22, fontWeight: fw.bold, color: darkTheme.text, textAlign: 'center', marginBottom: spacing.sm },
    heroSubtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22, fontStyle: 'italic' },
    heroSource: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: spacing.sm },

    // Progress
    progressCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    progressTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    progressCount: { fontSize: fs.base, fontWeight: fw.extrabold, color: darkTheme.primary },
    progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: 6, backgroundColor: darkTheme.primary, borderRadius: 3 },

    // Sunnah Cards
    sunnahCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent' },
    sunnahCardDone: { borderColor: 'rgba(16,185,129,0.3)', backgroundColor: 'rgba(16,185,129,0.05)' },
    sunnahHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, marginBottom: spacing.md },
    sunnahEmoji: { fontSize: 28 },
    sunnahInfo: { flex: 1 },
    sunnahTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: 4 },
    sunnahTitleDone: { color: darkTheme.primary },
    sunnahDesc: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },
    checkCircle: { marginTop: 2 },
    checkCircleDone: {},
    emptyCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: darkTheme.textMuted },

    hadithBox: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: radius.lg, padding: spacing.md },
    hadithText: { flex: 1, fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20, fontStyle: 'italic' },
    sourceText: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: spacing.sm },

    // Info Cards
    infoCard: { backgroundColor: darkTheme.primaryBg, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md },
    infoTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.primary, marginBottom: spacing.sm },
    infoText: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
});
