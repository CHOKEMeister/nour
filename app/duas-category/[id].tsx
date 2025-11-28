import React from 'react';
import { FlatList, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getDuasByCategory, getCategoryById } from '../../constants/duas';

export default function DuasCategoryScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    const category = getCategoryById(id);
    const duas = getDuasByCategory(id);

    if (!category) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.error}>Catégorie non trouvée</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerIcon}>{category.icon}</Text>
                    <Text style={styles.headerTitle}>{category.name}</Text>
                    <Text style={styles.headerSubtitle}>{duas.length} invocations</Text>
                </View>
            </View>

            {/* Duas List */}
            <FlatList
                data={duas}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.duaCard}
                        onPress={() => router.push(`/dua/${item.id}` as any)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.duaHeader}>
                            <Text style={styles.duaTitle}>{item.title}</Text>
                            <Text style={styles.chevron}>›</Text>
                        </View>
                        <Text style={styles.duaArabic} numberOfLines={2}>
                            {item.arabic}
                        </Text>
                        <Text style={styles.duaTranslation} numberOfLines={2}>
                            {item.translation}
                        </Text>
                    </TouchableOpacity>
                )}
            />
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
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    backButton: {
        marginRight: 12,
    },
    backIcon: {
        fontSize: 28,
        color: '#10B981',
    },
    headerInfo: {
        flex: 1,
        alignItems: 'center',
    },
    headerIcon: {
        fontSize: 40,
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#64748B',
    },
    listContent: {
        padding: 16,
        paddingBottom: 40,
    },
    duaCard: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    duaHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    duaTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1E293B',
        flex: 1,
    },
    chevron: {
        fontSize: 24,
        color: '#CBD5E1',
        marginLeft: 8,
    },
    duaArabic: {
        fontSize: 18,
        color: '#1E293B',
        textAlign: 'right',
        lineHeight: 30,
        fontWeight: '500',
        marginBottom: 8,
    },
    duaTranslation: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 22,
    },
    error: {
        fontSize: 16,
        color: '#EF4444',
        textAlign: 'center',
        padding: 40,
    },
});
