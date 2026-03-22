import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, TextInput, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, Search } from 'lucide-react-native';
import { DUAS_CATEGORIES, ALL_DUAS } from '../../constants/duas';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import ImmersiveDuaReader from '../../components/ImmersiveDuaReader';

export default function DuasScreen() {
    const [search, setSearch] = useState('');
    const [showImmersive, setShowImmersive] = useState(false);
    const [selectedCategoryForImmersive, setSelectedCategoryForImmersive] = useState<string | undefined>();
    const router = useRouter();

    const popularDuas = ALL_DUAS.slice(0, 3);

    const handleImmersiveForCategory = (categoryId: string) => {
        setSelectedCategoryForImmersive(categoryId);
        setShowImmersive(true);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Invocations</Text>
                    <Text style={styles.headerSubtitle}>Pour chaque moment de vie</Text>
                </View>
                <View style={styles.headerIconContainer}>
                    <Text style={styles.headerIcon}>🤲</Text>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={18} color={darkTheme.textMuted} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher une invocation..."
                        placeholderTextColor={darkTheme.textMuted}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Categories */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Catégories</Text>
                    <View style={styles.categoriesGrid}>
                        {DUAS_CATEGORIES.map(cat => (
                            <View key={cat.id} style={styles.categoryCardWrapper}>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => router.push(`/duas-category/${cat.id}` as any)}
                                >
                                    <LinearGradient
                                        colors={(cat.gradient as any) || ['#334155', '#1E293B']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.categoryCard}
                                    >
                                        <View style={styles.categoryIconBg}>
                                            <Text style={styles.categoryIcon}>{cat.icon}</Text>
                                        </View>
                                        <Text style={styles.categoryName}>{cat.name}</Text>
                                        <Text style={styles.categoryCount}>{cat.count} duas</Text>

                                        <TouchableOpacity
                                            style={styles.immersiveButtonSmall}
                                            onPress={(e) => {
                                                e.stopPropagation();
                                                handleImmersiveForCategory(cat.id);
                                            }}
                                        >
                                            <Sparkles size={14} color="#FFFFFF" />
                                        </TouchableOpacity>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Popular Duas */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Duas Populaires</Text>
                    {popularDuas.map(dua => (
                        <TouchableOpacity
                            key={dua.id}
                            style={styles.duaCard}
                            activeOpacity={0.8}
                            onPress={() => router.push(`/dua/${dua.id}` as any)}
                        >
                            <View style={styles.duaHeader}>
                                <View style={styles.duaIconContainer}>
                                    <Text style={styles.duaIcon}>✨</Text>
                                </View>
                                <View style={styles.duaInfo}>
                                    <Text style={styles.duaTitle}>{dua.title}</Text>
                                    <Text style={styles.duaCategory}>
                                        {DUAS_CATEGORIES.find(c => c.id === dua.categoryId)?.name}
                                    </Text>
                                </View>
                                <View style={styles.arrowContainer}>
                                    <Text style={styles.arrow}>→</Text>
                                </View>
                            </View>
                            <View style={styles.duaPreview}>
                                <Text style={styles.duaArabic} numberOfLines={1}>{dua.arabic}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <ImmersiveDuaReader
                visible={showImmersive}
                onClose={() => setShowImmersive(false)}
                categoryId={selectedCategoryForImmersive}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.xl,
        paddingBottom: spacing.lg,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: fw.extrabold,
        color: darkTheme.text,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: fs.sm,
        color: darkTheme.textMuted,
        fontWeight: fw.medium,
    },
    headerIconContainer: {
        width: 48,
        height: 48,
        borderRadius: radius.xl,
        backgroundColor: darkTheme.glass,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerIcon: {
        fontSize: 24,
    },
    searchContainer: {
        paddingHorizontal: spacing.xl,
        marginBottom: spacing.lg,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: darkTheme.glass,
        borderRadius: radius.xl,
        paddingHorizontal: spacing.lg,
        height: 52,
        borderWidth: 1,
        borderColor: darkTheme.border,
        gap: spacing.md,
    },
    searchInput: {
        flex: 1,
        fontSize: fs.base,
        color: darkTheme.text,
        height: '100%',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    section: {
        paddingVertical: spacing.lg,
    },
    sectionTitle: {
        fontSize: fs.lg,
        fontWeight: fw.bold,
        color: darkTheme.text,
        paddingHorizontal: spacing.xl,
        marginBottom: spacing.lg,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: spacing.lg,
        gap: spacing.md,
    },
    categoryCardWrapper: {
        width: '31%',
    },
    categoryCard: {
        padding: spacing.lg,
        borderRadius: radius['2xl'],
        alignItems: 'center',
        minHeight: 120,
        justifyContent: 'center',
    },
    categoryIconBg: {
        width: 52,
        height: 52,
        borderRadius: radius.xl,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    categoryIcon: {
        fontSize: 28,
    },
    categoryName: {
        fontSize: 13,
        fontWeight: fw.bold,
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 4,
    },
    categoryCount: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: fw.semibold,
    },
    duaCard: {
        backgroundColor: darkTheme.glass,
        padding: spacing.lg,
        borderRadius: radius['2xl'],
        marginHorizontal: spacing.xl,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    duaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    duaIconContainer: {
        width: 40,
        height: 40,
        borderRadius: radius.lg,
        backgroundColor: darkTheme.primaryBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    duaIcon: {
        fontSize: 20,
    },
    duaInfo: {
        flex: 1,
    },
    duaTitle: {
        fontSize: fs.base,
        fontWeight: fw.bold,
        color: darkTheme.text,
        marginBottom: 2,
    },
    duaCategory: {
        fontSize: fs.xs,
        color: darkTheme.primary,
        fontWeight: fw.semibold,
    },
    arrowContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: darkTheme.glass,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrow: {
        fontSize: 16,
        color: darkTheme.textMuted,
    },
    duaPreview: {
        backgroundColor: darkTheme.glass,
        padding: spacing.md,
        borderRadius: radius.lg,
    },
    duaArabic: {
        fontSize: 18,
        color: darkTheme.textSecondary,
        textAlign: 'right',
    },
    immersiveButtonSmall: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
