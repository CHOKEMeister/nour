import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Search, Filter, Bookmark, Share2 } from 'lucide-react-native';

export default function HadithScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Tous');

    const categories = ['Tous', 'Foi', 'Comportement', 'Prière', 'Famille', 'Savoir'];

    const hadiths = [
        {
            id: 1,
            text: "La pureté est la moitié de la foi.",
            source: "Rapporté par Muslim",
            category: "Foi",
            book: "Sahih Muslim",
            number: 223
        },
        {
            id: 2,
            text: "Le meilleur d'entre vous est celui qui a le meilleur comportement.",
            source: "Rapporté par Bukhari",
            category: "Comportement",
            book: "Sahih Bukhari",
            number: 6035
        },
        {
            id: 3,
            text: "Celui qui emprunte un chemin à la recherche du savoir, Allah lui facilite un chemin vers le Paradis.",
            source: "Rapporté par Muslim",
            category: "Savoir",
            book: "Sahih Muslim",
            number: 2699
        },
        {
            id: 4,
            text: "Nulle prière n'est plus lourde pour les hypocrites que la prière de l'aube (Fajr) et celle du soir (Isha).",
            source: "Rapporté par Bukhari",
            category: "Prière",
            book: "Sahih Bukhari",
            number: 657
        }
    ];

    const filteredHadiths = hadiths.filter(h =>
        (selectedCategory === 'Tous' || h.category === selectedCategory) &&
        (h.text.toLowerCase().includes(searchQuery.toLowerCase()) || h.source.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#1E293B" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Salle des Hadiths</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={20} color="#94A3B8" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher un hadith..."
                        placeholderTextColor="#94A3B8"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity style={styles.filterButton}>
                    <Filter size={20} color="#1E293B" />
                </TouchableOpacity>
            </View>

            <View style={styles.categoriesContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {filteredHadiths.map((hadith) => (
                    <View key={hadith.id} style={styles.hadithCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.categoryBadge}>
                                <Text style={styles.categoryBadgeText}>{hadith.category}</Text>
                            </View>
                            <View style={styles.cardActions}>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Bookmark size={18} color="#94A3B8" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Share2 size={18} color="#94A3B8" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <Text style={styles.hadithText}>"{hadith.text}"</Text>

                        <View style={styles.cardFooter}>
                            <Text style={styles.hadithSource}>{hadith.source}</Text>
                            <Text style={styles.hadithReference}>{hadith.book} #{hadith.number}</Text>
                        </View>
                    </View>
                ))}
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
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        fontFamily: 'Outfit',
    },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 20,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1E293B',
        fontFamily: 'Plus Jakarta Sans',
    },
    filterButton: {
        width: 48,
        height: 48,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    categoriesContainer: {
        marginBottom: 20,
    },
    categoriesContent: {
        paddingHorizontal: 20,
        gap: 8,
    },
    categoryChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 100,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    categoryChipActive: {
        backgroundColor: '#1E293B',
        borderColor: '#1E293B',
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
    },
    categoryTextActive: {
        color: '#FFFFFF',
    },
    content: {
        padding: 20,
        paddingTop: 0,
        paddingBottom: 40,
    },
    hadithCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryBadge: {
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    categoryBadgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#10B981',
        textTransform: 'uppercase',
    },
    cardActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 4,
    },
    hadithText: {
        fontSize: 18,
        color: '#1E293B',
        lineHeight: 28,
        marginBottom: 16,
        fontFamily: 'Plus Jakarta Sans',
        fontStyle: 'italic',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F8FAFC',
        paddingTop: 16,
    },
    hadithSource: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    hadithReference: {
        fontSize: 12,
        color: '#94A3B8',
    },
});
