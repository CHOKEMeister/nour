import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, TextInput, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { DUAS_CATEGORIES, ALL_DUAS } from '../../constants/duas';

export default function DuasScreen() {
    const [search, setSearch] = useState('');
    const router = useRouter();

    // Popular duas (first 3)
    const popularDuas = ALL_DUAS.slice(0, 3);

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
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher une invocation..."
                        placeholderTextColor="#94A3B8"
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Categories */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Catégories</Text>
                    <View style={styles.categoriesGrid}>
                        {DUAS_CATEGORIES.map(cat => (
                            <TouchableOpacity
                                key={cat.id}
                                style={styles.categoryCard}
                                activeOpacity={0.7}
                                onPress={() => router.push(`/duas-category/${cat.id}` as any)}
                            >
                                <View style={styles.categoryIconBg}>
                                    <Text style={styles.categoryIcon}>{cat.icon}</Text>
                                </View>
                                <Text style={styles.categoryName}>{cat.name}</Text>
                                <Text style={styles.categoryCount}>{cat.count} duas</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Featured Duas */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Duas Populaires</Text>
                    {popularDuas.map(dua => (
                        <TouchableOpacity
                            key={dua.id}
                            style={styles.duaCard}
                            activeOpacity={0.7}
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
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 24,
        paddingBottom: 16,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '500',
    },
    headerIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#F0FDF4',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerIcon: {
        fontSize: 24,
    },
    searchContainer: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    searchIcon: {
        fontSize: 18,
        marginRight: 12,
        opacity: 0.5,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1E293B',
        height: '100%',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    section: {
        paddingVertical: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 20,
        gap: 12,
    },
    categoryCard: {
        width: '31%',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    categoryIconBg: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    categoryIcon: {
        fontSize: 24,
    },
    categoryName: {
        fontSize: 12,
        fontWeight: '700',
        color: '#334155',
        textAlign: 'center',
        marginBottom: 4,
    },
    categoryCount: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '600',
    },
    duaCard: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 20,
        marginHorizontal: 24,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    duaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    duaIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFF7ED',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    duaIcon: {
        fontSize: 20,
    },
    duaInfo: {
        flex: 1,
    },
    duaTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 2,
    },
    duaCategory: {
        fontSize: 12,
        color: '#F59E0B',
        fontWeight: '600',
    },
    arrowContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrow: {
        fontSize: 16,
        color: '#94A3B8',
    },
    duaPreview: {
        backgroundColor: '#F8FAFC',
        padding: 12,
        borderRadius: 12,
    },
    duaArabic: {
        fontSize: 18,
        color: '#64748B',
        textAlign: 'right',
        fontFamily: 'serif',
    },
});
