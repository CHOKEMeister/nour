import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { PROPHETS, ADDITIONAL_PROPHETS } from '../../constants/prophets-stories';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { useStaggeredMount } from '../../lib/utils/animations';

export default function StoriesIndexScreen() {
    const router = useRouter();
    const allProphets = [...PROPHETS, ...ADDITIONAL_PROPHETS];
    const anims = useStaggeredMount(allProphets.length, 60);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>📖 Les Prophètes</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={styles.heroCard}>
                    <Text style={styles.heroEmoji}>🕌</Text>
                    <Text style={styles.heroTitle}>Les 25 Prophètes du Coran</Text>
                    <Text style={styles.heroSubtitle}>
                        Découvrez les histoires inspirantes des messagers d'Allah, leurs épreuves et les leçons pour notre vie.
                    </Text>
                </View>

                {/* Main Prophets */}
                <Text style={styles.sectionTitle}>🌟 Prophètes majeurs</Text>
                {PROPHETS.map((prophet, i) => (
                    <Animated.View key={prophet.id} style={anims[i]?.style}>
                        <TouchableOpacity
                            style={styles.prophetCard}
                            onPress={() => router.push(`/stories/${prophet.id}` as any)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.prophetIcon}>
                                <Text style={styles.prophetEmoji}>{prophet.icon}</Text>
                            </View>
                            <View style={styles.prophetInfo}>
                                <Text style={styles.prophetName}>{prophet.name}</Text>
                                <Text style={styles.prophetNameAr}>{prophet.nameAr} — {prophet.title}</Text>
                                <Text style={styles.prophetEra}>{prophet.era}</Text>
                            </View>
                            <View style={styles.chaptersCount}>
                                <Text style={styles.chaptersNumber}>{prophet.chapters.length}</Text>
                                <Text style={styles.chaptersLabel}>ch.</Text>
                            </View>
                            <ChevronRight size={18} color={darkTheme.textDim} />
                        </TouchableOpacity>
                    </Animated.View>
                ))}

                {/* Additional Prophets */}
                <Text style={[styles.sectionTitle, { marginTop: spacing['2xl'] }]}>📿 Autres prophètes</Text>
                {ADDITIONAL_PROPHETS.map((prophet, i) => (
                    <Animated.View key={prophet.id} style={anims[PROPHETS.length + i]?.style}>
                        <View style={styles.miniProphetCard}>
                            <Text style={styles.miniEmoji}>{prophet.icon}</Text>
                            <View style={styles.prophetInfo}>
                                <Text style={styles.miniName}>{prophet.name} ({prophet.nameAr})</Text>
                                <Text style={styles.miniTitle}>{prophet.title}</Text>
                            </View>
                        </View>
                    </Animated.View>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: darkTheme.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: darkTheme.border },
    headerTitle: { fontSize: fs.xl, fontWeight: fw.bold, color: darkTheme.text },
    content: { padding: spacing.xl },
    heroCard: { backgroundColor: darkTheme.surface, borderRadius: radius['2xl'], padding: spacing['2xl'], alignItems: 'center', marginBottom: spacing['2xl'], borderWidth: 1, borderColor: darkTheme.border },
    heroEmoji: { fontSize: 48, marginBottom: spacing.md },
    heroTitle: { fontSize: fs['2xl'], fontWeight: fw.extrabold, color: darkTheme.text, textAlign: 'center', marginBottom: spacing.sm },
    heroSubtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22 },
    sectionTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.lg },
    prophetCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.surface, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: darkTheme.border, gap: spacing.md },
    prophetIcon: { width: 48, height: 48, borderRadius: radius.lg, backgroundColor: darkTheme.primaryBg, alignItems: 'center', justifyContent: 'center' },
    prophetEmoji: { fontSize: 24 },
    prophetInfo: { flex: 1 },
    prophetName: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },
    prophetNameAr: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.medium },
    prophetEra: { fontSize: fs.xs, color: darkTheme.textMuted, marginTop: 2 },
    chaptersCount: { alignItems: 'center', backgroundColor: darkTheme.glass, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.lg },
    chaptersNumber: { fontSize: fs.sm, fontWeight: fw.bold, color: darkTheme.primary },
    chaptersLabel: { fontSize: 9, color: darkTheme.textMuted },
    miniProphetCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: darkTheme.surface, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: darkTheme.border, gap: spacing.md },
    miniEmoji: { fontSize: 20 },
    miniName: { fontSize: fs.sm, fontWeight: fw.semibold, color: darkTheme.text },
    miniTitle: { fontSize: fs.xs, color: darkTheme.textMuted },
});
