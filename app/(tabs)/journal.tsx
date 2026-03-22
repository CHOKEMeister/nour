import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Animated,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';

const { width } = Dimensions.get('window');

// Mood options
const MOODS = [
    { emoji: '😊', label: 'Heureux', color: '#10B981' },
    { emoji: '🤲', label: 'Reconnaissant', color: '#6366F1' },
    { emoji: '😌', label: 'Serein', color: '#0EA5E9' },
    { emoji: '🤔', label: 'Pensif', color: '#F59E0B' },
    { emoji: '😔', label: 'Triste', color: '#94A3B8' },
    { emoji: '💪', label: 'Motivé', color: '#EC4899' },
    { emoji: '🙏', label: 'Repentant', color: '#8B5CF6' },
    { emoji: '😰', label: 'Anxieux', color: '#EF4444' },
];

// Tags for journal entries
const TAGS = [
    'Gratitude', 'Patience', 'Prière', 'Famille', 'Travail',
    'Santé', 'Coran', 'Communauté', 'Dua exaucée', 'Épreuve',
    'Apprentissage', 'Dhikr', 'Charité', 'Pardon',
];

interface JournalEntry {
    id: string;
    date: string;
    mood: string;
    moodLabel: string;
    text: string;
    tags: string[];
    timestamp: number;
}

const JOURNAL_STORAGE_KEY = '@nour_journal_entries';

export default function SpiritualJournal() {
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [selectedMood, setSelectedMood] = useState<typeof MOODS[0] | null>(null);
    const [text, setText] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);

    // Animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        loadEntries();
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    async function loadEntries() {
        try {
            const stored = await AsyncStorage.getItem(JOURNAL_STORAGE_KEY);
            if (stored) {
                setEntries(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading journal entries:', error);
        }
    }

    async function saveEntry() {
        if (!selectedMood || !text.trim()) return;

        setSaving(true);
        const newEntry: JournalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString().split('T')[0],
            mood: selectedMood.emoji,
            moodLabel: selectedMood.label,
            text: text.trim(),
            tags: selectedTags,
            timestamp: Date.now(),
        };

        const updated = [newEntry, ...entries];
        setEntries(updated);
        try {
            await AsyncStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Error saving journal entry:', error);
        }

        setText('');
        setSelectedMood(null);
        setSelectedTags([]);
        setShowForm(false);
        setSaving(false);
    }

    function toggleTag(tag: string) {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    }

    function getMoodStats() {
        const last7Days = entries.filter(e => {
            const diff = Date.now() - e.timestamp;
            return diff <= 7 * 24 * 60 * 60 * 1000;
        });
        const moodCounts: Record<string, number> = {};
        last7Days.forEach(e => {
            moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
        });
        return { count: last7Days.length, moodCounts };
    }

    const stats = getMoodStats();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>📝 Journal Spirituel</Text>
                        <Text style={styles.subtitle}>
                            Notez vos réflexions et suivez votre évolution
                        </Text>
                    </View>

                    {/* Weekly Stats Card */}
                    <View style={styles.statsCard}>
                        <Text style={styles.statsTitle}>Cette semaine</Text>
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{stats.count}</Text>
                                <Text style={styles.statLabel}>entrées</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>
                                    {Object.keys(stats.moodCounts).length}
                                </Text>
                                <Text style={styles.statLabel}>humeurs</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{entries.length}</Text>
                                <Text style={styles.statLabel}>total</Text>
                            </View>
                        </View>
                        {Object.entries(stats.moodCounts).length > 0 && (
                            <View style={styles.moodBarContainer}>
                                {Object.entries(stats.moodCounts).map(([emoji, count]) => (
                                    <View key={emoji} style={styles.moodBarItem}>
                                        <Text style={styles.moodBarEmoji}>{emoji}</Text>
                                        <View
                                            style={[
                                                styles.moodBar,
                                                { width: `${(count as number / stats.count) * 100}%` },
                                            ]}
                                        />
                                        <Text style={styles.moodBarCount}>{count as number}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>

                    {/* New Entry Button */}
                    {!showForm && (
                        <TouchableOpacity
                            style={styles.newEntryButton}
                            onPress={() => setShowForm(true)}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.newEntryButtonText}>✍️ Nouvelle entrée</Text>
                        </TouchableOpacity>
                    )}

                    {/* Entry Form */}
                    {showForm && (
                        <View style={styles.formCard}>
                            <Text style={styles.formTitle}>Comment vous sentez-vous ?</Text>

                            {/* Mood Selector */}
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.moodGrid}
                            >
                                {MOODS.map(mood => (
                                    <TouchableOpacity
                                        key={mood.label}
                                        style={[
                                            styles.moodChip,
                                            selectedMood?.label === mood.label && {
                                                backgroundColor: mood.color + '30',
                                                borderColor: mood.color,
                                            },
                                        ]}
                                        onPress={() => setSelectedMood(mood)}
                                    >
                                        <Text style={styles.moodChipEmoji}>{mood.emoji}</Text>
                                        <Text
                                            style={[
                                                styles.moodChipLabel,
                                                selectedMood?.label === mood.label && { color: mood.color },
                                            ]}
                                        >
                                            {mood.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {/* Text Input */}
                            <TextInput
                                style={styles.textInput}
                                placeholder="Partagez vos pensées, réflexions spirituelles..."
                                placeholderTextColor={darkTheme.inputPlaceholder}
                                multiline
                                numberOfLines={6}
                                value={text}
                                onChangeText={setText}
                                textAlignVertical="top"
                            />

                            {/* Tags */}
                            <Text style={styles.tagTitle}>Tags (optionnel)</Text>
                            <View style={styles.tagGrid}>
                                {TAGS.map(tag => (
                                    <TouchableOpacity
                                        key={tag}
                                        style={[
                                            styles.tagChip,
                                            selectedTags.includes(tag) && styles.tagChipSelected,
                                        ]}
                                        onPress={() => toggleTag(tag)}
                                    >
                                        <Text
                                            style={[
                                                styles.tagChipText,
                                                selectedTags.includes(tag) && styles.tagChipTextSelected,
                                            ]}
                                        >
                                            {tag}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* Actions */}
                            <View style={styles.formActions}>
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={() => {
                                        setShowForm(false);
                                        setSelectedMood(null);
                                        setText('');
                                        setSelectedTags([]);
                                    }}
                                >
                                    <Text style={styles.cancelButtonText}>Annuler</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[
                                        styles.saveButton,
                                        (!selectedMood || !text.trim()) && styles.saveButtonDisabled,
                                    ]}
                                    onPress={saveEntry}
                                    disabled={!selectedMood || !text.trim() || saving}
                                >
                                    <Text style={styles.saveButtonText}>
                                        {saving ? 'Sauvegarde...' : 'Sauvegarder'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* Past Entries */}
                    <Text style={styles.sectionTitle}>📖 Entrées récentes</Text>
                    {entries.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyEmoji}>🌱</Text>
                            <Text style={styles.emptyText}>
                                Commencez votre journal spirituel.{'\n'}
                                Chaque entrée est un pas vers la connaissance de soi.
                            </Text>
                        </View>
                    ) : (
                        entries.slice(0, 20).map(entry => (
                            <View key={entry.id} style={styles.entryCard}>
                                <View style={styles.entryHeader}>
                                    <View style={styles.entryMood}>
                                        <Text style={{ fontSize: 28 }}>{entry.mood}</Text>
                                        <View>
                                            <Text style={styles.entryMoodLabel}>{entry.moodLabel}</Text>
                                            <Text style={styles.entryDate}>
                                                {new Date(entry.timestamp).toLocaleDateString('fr-FR', {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long',
                                                })}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={styles.entryText}>{entry.text}</Text>
                                {entry.tags.length > 0 && (
                                    <View style={styles.entryTags}>
                                        {entry.tags.map(tag => (
                                            <View key={tag} style={styles.entryTag}>
                                                <Text style={styles.entryTagText}>{tag}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                            </View>
                        ))
                    )}

                    <View style={{ height: 100 }} />
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
    },
    scrollContent: {
        padding: spacing.xl,
    },
    header: {
        marginBottom: spacing['2xl'],
    },
    title: {
        fontSize: fontSize['3xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: spacing.xs,
    },
    subtitle: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
    },

    // Stats Card
    statsCard: {
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        marginBottom: spacing.xl,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    statsTitle: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textSecondary,
        marginBottom: spacing.lg,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.primary,
    },
    statLabel: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: darkTheme.border,
    },
    moodBarContainer: {
        gap: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: darkTheme.border,
        paddingTop: spacing.lg,
    },
    moodBarItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    moodBarEmoji: {
        fontSize: 20,
        width: 28,
    },
    moodBar: {
        height: 6,
        backgroundColor: darkTheme.primary,
        borderRadius: 3,
        minWidth: 4,
    },
    moodBarCount: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        minWidth: 20,
    },

    // New Entry Button
    newEntryButton: {
        backgroundColor: darkTheme.primary,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        marginBottom: spacing['2xl'],
        ...shadows.glow('#10B981'),
    },
    newEntryButtonText: {
        color: '#FFFFFF',
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
    },

    // Form
    formCard: {
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        marginBottom: spacing['2xl'],
        borderWidth: 1,
        borderColor: darkTheme.primaryBorder,
    },
    formTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: spacing.lg,
    },
    moodGrid: {
        gap: spacing.sm,
        paddingBottom: spacing.lg,
    },
    moodChip: {
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        borderRadius: radius.lg,
        backgroundColor: darkTheme.glass,
        borderWidth: 1.5,
        borderColor: darkTheme.border,
        minWidth: 80,
    },
    moodChipEmoji: {
        fontSize: 28,
        marginBottom: 4,
    },
    moodChipLabel: {
        fontSize: fontSize.xs,
        color: darkTheme.textMuted,
        fontWeight: fontWeight.medium,
    },
    textInput: {
        backgroundColor: darkTheme.inputBg,
        borderWidth: 1,
        borderColor: darkTheme.inputBorder,
        borderRadius: radius.lg,
        padding: spacing.lg,
        fontSize: fontSize.base,
        color: darkTheme.inputText,
        minHeight: 120,
        marginBottom: spacing.lg,
        lineHeight: 22,
    },
    tagTitle: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textSecondary,
        marginBottom: spacing.sm,
    },
    tagGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    tagChip: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radius.full,
        backgroundColor: darkTheme.glass,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    tagChipSelected: {
        backgroundColor: darkTheme.primaryBg,
        borderColor: darkTheme.primary,
    },
    tagChipText: {
        fontSize: fontSize.xs,
        color: darkTheme.textMuted,
    },
    tagChipTextSelected: {
        color: darkTheme.primary,
        fontWeight: fontWeight.semibold,
    },
    formActions: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        borderRadius: radius.lg,
        backgroundColor: darkTheme.glass,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    cancelButtonText: {
        color: darkTheme.textMuted,
        fontSize: fontSize.md,
        fontWeight: fontWeight.medium,
    },
    saveButton: {
        flex: 2,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        borderRadius: radius.lg,
        backgroundColor: darkTheme.primary,
        ...shadows.glow('#10B981'),
    },
    saveButtonDisabled: {
        backgroundColor: darkTheme.textDim,
        ...shadows.sm,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: fontSize.md,
        fontWeight: fontWeight.bold,
    },

    // Entries
    sectionTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: spacing.lg,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: spacing['4xl'],
    },
    emptyEmoji: {
        fontSize: 56,
        marginBottom: spacing.lg,
    },
    emptyText: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
        textAlign: 'center',
        lineHeight: 22,
    },
    entryCard: {
        backgroundColor: darkTheme.surface,
        borderRadius: radius.xl,
        padding: spacing.lg,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    entryHeader: {
        marginBottom: spacing.md,
    },
    entryMood: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    entryMoodLabel: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.semibold,
        color: darkTheme.text,
    },
    entryDate: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
        marginTop: 2,
    },
    entryText: {
        fontSize: fontSize.md,
        color: darkTheme.textSecondary,
        lineHeight: 22,
        marginBottom: spacing.md,
    },
    entryTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },
    entryTag: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 3,
        borderRadius: radius.sm,
        backgroundColor: darkTheme.primaryBg,
    },
    entryTagText: {
        fontSize: 10,
        color: darkTheme.primary,
        fontWeight: fontWeight.medium,
    },
});
