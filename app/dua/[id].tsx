import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { getDuaById } from '../../constants/duas';
import ImmersiveDuaReader from '../../components/ImmersiveDuaReader';

export default function DuaDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { isDuaFavorite, toggleFavoriteDua, getDuaNote, updateDuaNote } = useData();

    const duaId = parseInt(id);
    const dua = getDuaById(duaId);

    // State for notes
    const [note, setNote] = useState(getDuaNote(duaId));
    const [isEditingNote, setIsEditingNote] = useState(false);
    const [showImmersive, setShowImmersive] = useState(false);

    if (!dua) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.error}>Dua non trouvée</Text>
            </SafeAreaView>
        );
    }

    const isFavorite = isDuaFavorite(duaId);

    const handleSaveNote = () => {
        updateDuaNote(duaId, note);
        setIsEditingNote(false);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>{dua.title}</Text>
                    <Text style={styles.headerCategory}>{dua.categoryId}</Text>
                </View>
                <TouchableOpacity
                    onPress={() => toggleFavoriteDua(duaId)}
                    style={styles.favoriteButton}
                >
                    <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Arabic Text */}
                <View style={styles.arabicCard}>
                    <Text style={styles.quoteIcon}>"</Text>
                    <Text style={styles.arabicText}>{dua.arabic}</Text>
                </View>

                {/* MODE IMMERSIF BUTTON - GRAND ET VISIBLE */}
                <TouchableOpacity
                    style={styles.immersiveButton}
                    onPress={() => setShowImmersive(true)}
                    activeOpacity={0.85}
                >
                    <Text style={styles.immersiveButtonIcon}>✨</Text>
                    <View style={styles.immersiveButtonContent}>
                        <Text style={styles.immersiveButtonTitle}>MODE IMMERSIF</Text>
                        <Text style={styles.immersiveButtonSubtitle}>Lecture apaisante plein écran</Text>
                    </View>
                    <Text style={styles.immersiveButtonArrow}>→</Text>
                </TouchableOpacity>

                {/* Phonetic */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Phonétique</Text>
                    <View style={styles.card}>
                        <Text style={styles.phoneticText}>{dua.phonetic}</Text>
                    </View>
                </View>

                {/* Translation */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Traduction</Text>
                    <View style={styles.card}>
                        <Text style={styles.translationText}>{dua.translation}</Text>
                    </View>
                </View>

                {/* Reference */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Référence</Text>
                    <View style={styles.referenceCard}>
                        <Text style={styles.referenceIcon}>📚</Text>
                        <Text style={styles.referenceText}>{dua.reference}</Text>
                    </View>
                </View>

                {/* Notes */}
                <View style={styles.section}>
                    <View style={styles.notesHeader}>
                        <Text style={styles.sectionTitle}>Notes personnelles</Text>
                        {isEditingNote ? (
                            <TouchableOpacity onPress={handleSaveNote} style={styles.saveButton}>
                                <Text style={styles.saveButtonText}>Sauvegarder</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={() => setIsEditingNote(true)} style={styles.editButton}>
                                <Text style={styles.editIcon}>✏️</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    <View style={styles.card}>
                        {isEditingNote ? (
                            <TextInput
                                style={styles.noteInput}
                                value={note}
                                onChangeText={setNote}
                                placeholder="Ajoutez vos notes ici..."
                                placeholderTextColor="#94A3B8"
                                multiline
                            />
                        ) : (
                            <Text style={styles.noteText}>
                                {note || 'Aucune note. Tapez sur ✏️ pour en ajouter.'}
                            </Text>
                        )}
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionsContainer}>
                    <TouchableOpacity style={styles.actionButtonLarge}>
                        <Text style={styles.actionButtonIcon}>🔊</Text>
                        <Text style={styles.actionButtonText}>Écouter</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButtonLarge}>
                        <Text style={styles.actionButtonIcon}>📤</Text>
                        <Text style={styles.actionButtonText}>Partager</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Immersive Mode Modal */}
            <ImmersiveDuaReader
                visible={showImmersive}
                onClose={() => setShowImmersive(false)}
                arabic={dua.arabic}
                transliteration={dua.phonetic}
                translation={dua.translation}
                title={dua.title}
                backgroundId="sky"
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
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    headerCategory: {
        fontSize: 13,
        color: '#10B981',
        marginTop: 2,
        textTransform: 'capitalize',
    },
    favoriteButton: {
        padding: 8,
    },
    favoriteIcon: {
        fontSize: 24,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },
    arabicCard: {
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        padding: 32,
        borderRadius: 20,
        marginBottom: 24,
        position: 'relative',
    },
    quoteIcon: {
        position: 'absolute',
        top: 8,
        left: 16,
        fontSize: 48,
        color: 'rgba(16, 185, 129, 0.2)',
        fontWeight: 'bold',
    },
    arabicText: {
        fontSize: 26,
        lineHeight: 48,
        color: '#1E293B',
        textAlign: 'right',
        fontWeight: '600',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    phoneticText: {
        fontSize: 16,
        lineHeight: 26,
        color: '#475569',
        fontStyle: 'italic',
    },
    translationText: {
        fontSize: 16,
        lineHeight: 26,
        color: '#1E293B',
    },
    referenceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    referenceIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    referenceText: {
        fontSize: 15,
        color: '#64748B',
        fontWeight: '500',
    },
    notesHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    editButton: {
        padding: 4,
    },
    editIcon: {
        fontSize: 20,
    },
    saveButton: {
        backgroundColor: '#10B981',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    noteInput: {
        fontSize: 15,
        color: '#1E293B',
        minHeight: 100,
        textAlignVertical: 'top',
    },
    noteText: {
        fontSize: 15,
        color: '#64748B',
        lineHeight: 24,
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    actionButtonLarge: {
        flex: 1,
        backgroundColor: '#10B981',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    actionButtonIcon: {
        fontSize: 20,
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    immersiveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#8B5CF6',
        padding: 20,
        borderRadius: 20,
        marginBottom: 24,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 12,
    },
    immersiveButtonIcon: {
        fontSize: 32,
        marginRight: 16,
    },
    immersiveButtonContent: {
        flex: 1,
    },
    immersiveButtonTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    immersiveButtonSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '600',
    },
    immersiveButtonArrow: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    error: {
        fontSize: 16,
        color: '#EF4444',
        textAlign: 'center',
        padding: 40,
    },
});
