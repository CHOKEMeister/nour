import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';
import { Users, CheckCircle, XCircle } from 'lucide-react-native';
import { useData } from '@/context/DataContext';

export default function JoinPartnership() {
    const { code } = useLocalSearchParams<{ code: string }>();
    const router = useRouter();
    const user = useAuthStore(state => state.user);
    const { theme } = useData();
    const isDark = theme === 'dark';

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [inviteData, setInviteData] = useState<any>(null);
    const [accepting, setAccepting] = useState(false);

    useEffect(() => {
        if (!user) {
            router.replace('/login');
            return;
        }

        if (code) {
            validateInvite();
        }
    }, [code, user]);

    async function validateInvite() {
        try {
            setLoading(true);
            setError(null);

            // Fetch invite details
            const { data, error: fetchError } = await supabase
                .from('partnership_invites')
                .select(`
                    id,
                    code,
                    partnership_type,
                    expires_at,
                    creator_id,
                    profiles:creator_id (
                        full_name,
                        email
                    )
                `)
                .eq('code', code?.toString().toUpperCase())
                .gt('expires_at', new Date().toISOString())
                .is('used_at', null)
                .single();

            if (fetchError || !data) {
                setError('Ce lien d\'invitation n\'est pas valide, a expiré ou a déjà été utilisé.');
                setLoading(false);
                return;
            }

            // Check if user is trying to accept their own invite
            if (data.creator_id === user?.id) {
                setError('Vous ne pouvez pas accepter votre propre invitation.');
                setLoading(false);
                return;
            }

            setInviteData(data);
            setLoading(false);
        } catch (err: any) {
            console.error('Error validating invite:', err);
            setError('Une erreur est survenue lors de la validation de l\'invitation.');
            setLoading(false);
        }
    }

    async function acceptInvite() {
        try {
            setAccepting(true);

            // Call Supabase function to accept invite
            const { data, error: rpcError } = await supabase.rpc('accept_partnership_invite', {
                p_code: code?.toString().toUpperCase()
            });

            if (rpcError) {
                throw rpcError;
            }

            // Success!
            Alert.alert(
                'Partenariat accepté ! 🎉',
                'Vous êtes maintenant connecté avec votre partenaire.',
                [
                    {
                        text: 'OK',
                        onPress: () => router.replace('/(tabs)/dashboard')
                    }
                ]
            );
        } catch (err: any) {
            console.error('Error accepting invite:', err);
            setError(err.message || 'Erreur lors de l\'acceptation de l\'invitation.');
            setAccepting(false);
        }
    }

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color="#10B981" />
                    <Text style={[styles.loadingText, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                        Vérification de l'invitation...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <View style={styles.centerContent}>
                    <XCircle size={64} color="#EF4444" />
                    <Text style={[styles.title, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                        Invitation invalide
                    </Text>
                    <Text style={[styles.errorText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        {error}
                    </Text>
                    <TouchableOpacity
                        style={[styles.button, styles.secondaryButton]}
                        onPress={() => router.replace('/(tabs)/dashboard')}
                    >
                        <Text style={styles.secondaryButtonText}>Retour au tableau de bord</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Users size={64} color="#10B981" />
                </View>

                <Text style={[styles.title, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                    Invitation de partenariat
                </Text>

                <View style={[styles.inviteCard, {
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0'
                }]}>
                    <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        Invité par
                    </Text>
                    <Text style={[styles.partnerName, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                        {inviteData?.profiles?.full_name || 'Partenaire'}
                    </Text>

                    <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B', marginTop: 16 }]}>
                        Type de partenariat
                    </Text>
                    <Text style={[styles.partnershipType, { color: isDark ? '#34D399' : '#10B981' }]}>
                        {inviteData?.partnership_type === 'duo' ? '👥 Duo' : '👨‍👩‍👧‍👦 Famille'}
                    </Text>

                    <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B', marginTop: 16 }]}>
                        Code d'invitation
                    </Text>
                    <Text style={[styles.code, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                        {inviteData?.code}
                    </Text>
                </View>

                <TouchableOpacity
                    style={[styles.button, styles.primaryButton, accepting && styles.buttonDisabled]}
                    onPress={acceptInvite}
                    disabled={accepting}
                >
                    {accepting ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <>
                            <CheckCircle size={20} color="#FFFFFF" />
                            <Text style={styles.primaryButtonText}>Accepter l'invitation</Text>
                        </>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.secondaryButton]}
                    onPress={() => router.back()}
                    disabled={accepting}
                >
                    <Text style={styles.secondaryButtonText}>Annuler</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 24,
        fontFamily: 'Outfit',
    },
    loadingText: {
        fontSize: 16,
        marginTop: 16,
        fontFamily: 'Plus Jakarta Sans',
    },
    errorText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 24,
        fontFamily: 'Plus Jakarta Sans',
        lineHeight: 24,
    },
    inviteCard: {
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 32,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 0.5,
        marginBottom: 8,
        fontFamily: 'Plus Jakarta Sans',
        textTransform: 'uppercase',
    },
    partnerName: {
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'Outfit',
    },
    partnershipType: {
        fontSize: 20,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    code: {
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: 4,
        fontFamily: 'monospace',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        gap: 8,
        marginBottom: 12,
    },
    primaryButton: {
        backgroundColor: '#10B981',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#94A3B8',
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    secondaryButtonText: {
        color: '#64748B',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
});
