import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Brain, Trophy } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { QUIZ_CATEGORIES } from '../../constants/quiz-data';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { useStaggeredMount } from '../../lib/utils/animations';

export default function QuizIndexScreen() {
    const router = useRouter();
    const anims = useStaggeredMount(QUIZ_CATEGORIES.length + 1, 80);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={darkTheme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🧠 Quiz</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Animated.View style={anims[0]?.style}>
                    <View style={styles.heroCard}>
                        <Brain size={40} color={darkTheme.primary} />
                        <Text style={styles.heroTitle}>Testez vos connaissances</Text>
                        <Text style={styles.heroSubtitle}>
                            Choisissez une catégorie et répondez aux questions. Obtenez 80%+ pour gagner un badge !
                        </Text>
                    </View>
                </Animated.View>

                {QUIZ_CATEGORIES.map((cat, i) => (
                    <Animated.View key={cat.id} style={anims[i + 1]?.style}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => router.push(`/quiz/${cat.id}` as any)}
                        >
                            <LinearGradient colors={[...cat.gradient]} style={styles.categoryCard}>
                                <View style={styles.categoryLeft}>
                                    <Text style={styles.categoryIcon}>{cat.icon}</Text>
                                    <View style={styles.categoryInfo}>
                                        <Text style={styles.categoryTitle}>{cat.title}</Text>
                                        <Text style={styles.categoryDesc}>{cat.description}</Text>
                                    </View>
                                </View>
                                <View style={styles.categoryRight}>
                                    <Text style={styles.questionCount}>{cat.questions.length}</Text>
                                    <Text style={styles.questionLabel}>questions</Text>
                                    <ChevronRight size={18} color="rgba(255,255,255,0.7)" />
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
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
    heroTitle: { fontSize: fs['2xl'], fontWeight: fw.extrabold, color: darkTheme.text, textAlign: 'center', marginTop: spacing.md, marginBottom: spacing.sm },
    heroSubtitle: { fontSize: fs.sm, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 22 },
    categoryCard: { borderRadius: radius.xl, padding: spacing.xl, marginBottom: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    categoryLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 },
    categoryIcon: { fontSize: 32 },
    categoryInfo: { flex: 1 },
    categoryTitle: { fontSize: fs.base, fontWeight: fw.bold, color: '#FFF' },
    categoryDesc: { fontSize: fs.xs, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
    categoryRight: { alignItems: 'center' },
    questionCount: { fontSize: fs.xl, fontWeight: fw.extrabold, color: '#FFF' },
    questionLabel: { fontSize: 10, color: 'rgba(255,255,255,0.7)', marginBottom: spacing.xs },
});
