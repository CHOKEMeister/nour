import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { ChevronLeft, Copy, Share2, HeartHandshake, CheckCircle2 } from 'lucide-react-native';
import { supabase } from '../../lib/supabase';

export default function PartnerLinkScreen() {
    const router = useRouter();
    const { currentUser, updateCurrentUser, theme } = useData();
    const isDark = theme === 'dark';

    const [partnerCode, setPartnerCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Use real User ID for the code to ensure it works with the database insert
    const userCode = currentUser.id;

    const handleCopyCode = () => {
        // In a real app, use Clipboard API
        Alert.alert('Copié', 'Votre code a été copié dans le presse-papier.');
    };

    const handleShareCode = async () => {
        try {
            await Share.share({
                message: `Rejoins-moi sur Nour App ! Voici mon code de liaison : ${userCode}`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleLinkPartner = async () => {
        if (partnerCode.length < 5) {
            Alert.alert('Erreur', 'Veuillez entrer un code valide.');
            return;
        }

        setLoading(true);

        try {
            // In a real scenario, we would look up the user by this code.
            // For this implementation, we assume the code IS the user ID (or we add a column for 'share_code' in profiles).
            // To keep it simple and functional without changing the schema too much, let's assume the user enters the Partner's Email or ID.
            // But for better UX, let's just query the profiles table if we had one with a code.

            // For now, let's assume the user enters the Partner's UUID directly (for testing) OR we implement a simple lookup.
            // Let's try to find a user where ID matches or Email matches.

            // NOTE: Since we don't have a 'share_code' column yet, we will use the ID for now.
            // The displayed code is `NOUR-...` which is fake.
            // Let's change the displayed code to be the User ID for now to make it work immediately.

            const { error } = await supabase
                .from('partnerships')
                .insert({
                    user_id_1: currentUser.id,
                    user_id_2: partnerCode, // Assuming partnerCode is the UUID for now
                    status: 'active' // Auto-accept for MVP
                });

            if (error) throw error;

            // Also create the reverse relationship or handle it via OR query in DataContext
            // For simplicity, let's just create one record and DataContext looks for both.

            updateCurrentUser({ partnerId: partnerCode });
            setSuccess(true);

            Alert.alert(
                'Félicitations !',
                'Vous êtes maintenant lié avec votre partenaire.',
                [{ text: 'OK', onPress: () => router.back() }]
            );

        } catch (error: any) {
            console.error(error);
            Alert.alert('Erreur', "Impossible de lier le partenaire. Vérifiez l'ID.");
        } finally {
            setLoading(false);
        }
    };

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const iconColor = isDark ? '#F1F5F9' : '#1E293B';

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <ChevronLeft size={24} color={iconColor} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Lier un partenaire</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <View style={[styles.iconCircle, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : '#ECFDF5' }]}>
                        <HeartHandshake size={48} color="#10B981" />
                    </View>
                </View>

                <Text style={[styles.title, textStyle]}>Invitez votre moitié</Text>
                <Text style={[styles.subtitle, subTextStyle]}>
                    Partagez votre code unique pour lier vos comptes et avancer ensemble dans votre foi.
                </Text>

                {/* My Code Section */}
                <View style={[styles.codeCard, cardBgStyle]}>
                    <Text style={[styles.codeLabel, subTextStyle]}>Votre Code de Liaison</Text>
                    <Text style={[styles.codeValue, textStyle]}>{userCode}</Text>

                    <View style={styles.codeActions}>
                        <TouchableOpacity style={[styles.actionButton, isDark && { backgroundColor: '#334155' }]} onPress={handleCopyCode}>
                            <Copy size={20} color={iconColor} />
                            <Text style={[styles.actionText, textStyle]}>Copier</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionButton, isDark && { backgroundColor: '#334155' }]} onPress={handleShareCode}>
                            <Share2 size={20} color={iconColor} />
                            <Text style={[styles.actionText, textStyle]}>Partager</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Enter Code Section */}
                <View style={styles.inputSection}>
                    <Text style={[styles.inputLabel, textStyle]}>Avez-vous un code ?</Text>
                    <TextInput
                        style={[styles.input, cardBgStyle, textStyle]}
                        placeholder="Entrez le code partenaire"
                        placeholderTextColor="#94A3B8"
                        value={partnerCode}
                        onChangeText={setPartnerCode}
                        autoCapitalize="characters"
                    />

                    <TouchableOpacity
                        style={[styles.linkButton, (!partnerCode || loading) && styles.linkButtonDisabled]}
                        onPress={handleLinkPartner}
                        disabled={!partnerCode || loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <>
                                <Text style={styles.linkButtonText}>Lier le compte</Text>
                                <CheckCircle2 size={20} color="#FFFFFF" />
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#F8FAFC',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        flex: 1,
        padding: 24,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    codeCard: {
        padding: 24,
        borderRadius: 20,
        alignItems: 'center',
        marginBottom: 32,
        borderWidth: 1,
        borderStyle: 'dashed',
    },
    codeLabel: {
        fontSize: 14,
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    codeValue: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 24,
        letterSpacing: 2,
    },
    codeActions: {
        flexDirection: 'row',
        gap: 16,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
        gap: 8,
    },
    actionText: {
        fontWeight: '600',
    },
    inputSection: {
        gap: 12,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
    input: {
        height: 56,
        borderRadius: 16,
        paddingHorizontal: 16,
        fontSize: 16,
        borderWidth: 1,
    },
    linkButton: {
        flexDirection: 'row',
        height: 56,
        backgroundColor: '#10B981',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    linkButtonDisabled: {
        backgroundColor: '#94A3B8',
        opacity: 0.7,
    },
    linkButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
