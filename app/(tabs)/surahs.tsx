import React, { useState } from 'react';
import { FlatList, TouchableOpacity, StyleSheet, TextInput, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { SURAHS } from '../../constants/index';
import { useData } from '../../context/DataContext';
import { SurahData } from '../../types';
import { Search } from 'lucide-react-native';

export default function SurahsScreen() {
    const [search, setSearch] = useState('');
    const { currentUser, getSurahProgress } = useData();
    const router = useRouter();

    const filteredSurahs: SurahData[] = SURAHS.filter((surah: SurahData) =>
        surah.name.toLowerCase().includes(search.toLowerCase()) ||
        surah.nameArabic.includes(search) ||
        surah.id.toString().includes(search)
    );

    const renderSurahCard = ({ item }: { item: SurahData }) => {
        const progress = getSurahProgress(currentUser.id, item.id);
        const progressPercent = progress?.versesRead?.length
            ? Math.round((progress.versesRead.length / item.versesCount) * 100)
            : 0;

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => {
                    router.push(`/surah/${item.id}` as any);
                }}
                activeOpacity={0.7}
            >
                <View style={styles.cardLeft}>
                    <View style={styles.numberContainer}>
                        <View style={styles.numberHexagon}>
                            <Text style={styles.numberText}>{item.id}</Text>
                        </View>
                    </View>

                    <View style={styles.infoContainer}>
                        <View style={styles.titleRow}>
                            <Text style={styles.title}>{item.name}</Text>
                            <Text style={styles.revelationType}>{item.revelationPlace === 'Mecca' ? '🕋' : '🕌'}</Text>
                        </View>
                        <Text style={styles.subtitle}>
                            {item.versesCount} versets
                        </Text>
                    </View>
                </View>

                <View style={styles.cardRight}>
                    <Text style={styles.arabicName}>{item.nameArabic}</Text>
                    {progressPercent > 0 && (
                        <View style={styles.miniProgress}>
                            <Text style={styles.progressText}>{progressPercent}%</Text>
                            <View style={styles.progressBarBg}>
                                <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
                            </View>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Le Saint Coran</Text>
                    <Text style={styles.headerSubtitle}>Lisez, écoutez et méditez</Text>
                </View>
                <View style={styles.headerIconContainer}>
                    <Text style={styles.headerIcon}>📖</Text>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={20} color="#94A3B8" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher une sourate..."
                        placeholderTextColor="#94A3B8"
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
            </View>

            <FlatList
                data={filteredSurahs}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContent}
                renderItem={renderSurahCard}
                showsVerticalScrollIndicator={false}
                initialNumToRender={10}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Dark Mode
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
        color: '#FFFFFF', // White text
        marginBottom: 4,
        fontFamily: 'Outfit',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '500',
    },
    headerIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: 'rgba(16, 185, 129, 0.1)', // Darker green bg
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
        backgroundColor: '#1E293B', // Dark card bg
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        borderWidth: 1,
        borderColor: '#334155',
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#FFFFFF',
        height: '100%',
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1E293B', // Dark card bg
        padding: 16,
        borderRadius: 20,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#334155',
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    numberContainer: {
        marginRight: 16,
    },
    numberHexagon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#0F172A',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#334155',
        transform: [{ rotate: '45deg' }],
    },
    numberText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#10B981',
        transform: [{ rotate: '-45deg' }],
    },
    infoContainer: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    revelationType: {
        fontSize: 10,
    },
    subtitle: {
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '500',
    },
    cardRight: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    arabicName: {
        fontSize: 20,
        color: '#10B981',
        fontWeight: '600',
        fontFamily: 'serif',
        marginBottom: 4,
    },
    miniProgress: {
        alignItems: 'flex-end',
    },
    progressText: {
        fontSize: 10,
        color: '#10B981',
        fontWeight: '700',
        marginBottom: 2,
    },
    progressBarBg: {
        width: 40,
        height: 3,
        backgroundColor: '#334155',
        borderRadius: 1.5,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 1.5,
    },
});
