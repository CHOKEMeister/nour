import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { ChevronLeft, Plus, Users } from 'lucide-react-native';
import { supabase } from '../../lib/supabase';
import PartnershipInviteCard from '../../components/PartnershipInviteCard';

export default function PartnerLinkScreen() {
    const router = useRouter();
    const { currentUser, theme, partner, updatePartnerNickname } = useData();
    const isDark = theme === 'dark';

    const [loading, setLoading] = useState(false);
    const [inviteData, setInviteData] = useState<any>(null);
    const [joinCode, setJoinCode] = useState('');
    const [joining, setJoining] = useState(false);
    const [nickname, setNickname] = useState(partner?.fullName || '');
    const [updatingNickname, setUpdatingNickname] = useState(false);

    // Update nickname state when partner loads
    React.useEffect(() => {
        if (partner?.fullName) {
            setNickname(partner.fullName);
        }
    }, [partner]);

    const handleUpdateNickname = async () => {
        if (!nickname.trim()) return;
        try {
            setUpdatingNickname(true);
            await updatePartnerNickname(nickname.trim());
            Alert.alert('Succès', 'Le surnom a été mis à jour !');
        } catch (error) {
            console.error('Error updating nickname:', error);
            Alert.alert('Erreur', 'Impossible de mettre à jour le surnom.');
        } finally {
            setUpdatingNickname(false);
        }
    };

    const handleCreateInvite = async () => {
        try {
            setLoading(true);

            const { data, error } = await supabase.rpc('create_partnership_invite', {
                p_partnership_type: 'duo'
            });

            if (error) throw error;

            setInviteData(data);
            Alert.alert(
                'Invitation créée ! 🎉',
                'Partagez le code avec votre partenaire pour le lier à votre compte.'
            );
        } catch (error: any) {
            console.error('Error creating invite:', error);
            Alert.alert('Erreur', 'Impossible de créer l\'invitation. Vérifiez que la migration SQL est exécutée.');
        } finally {
            setLoading(false);
        }
    };

    const handleRefreshInvite = async () => {
        await handleCreateInvite();
    };

    const handleJoinWithCode = async () => {
        if (!joinCode || joinCode.length < 6) {
            Alert.alert('Erreur', 'Veuillez entrer un code valide (6 caractères).');
            return;
        }

        try {
            setJoining(true);

            const { data, error } = await supabase.rpc('accept_partnership_invite', {
                p_code: joinCode.toUpperCase()
            });

            if (error) throw error;

            Alert.alert(
                'Partenariat accepté ! 🎉',
                'Vous êtes maintenant connecté avec votre partenaire. Profitez du mode Duo Tasbih !',
                [
                    {
                        text: 'OK',
                        onPress: () => router.replace('/(tabs)/dashboard')
                    }
                ]
            );
        } catch (error: any) {
            console.error('Error joining partnership:', error);
            let errorMessage = 'Impossible de rejoindre le partenariat.';

            if (error.message.includes('Invalid, expired')) {
                errorMessage = 'Ce code est invalide, expiré ou déjà utilisé.';
            } else if (error.message.includes('Cannot accept your own')) {
                errorMessage = 'Vous ne pouvez pas accepter votre propre invitation.';
            } else if (error.message.includes('already exists')) {
                errorMessage = 'Vous êtes déjà en partenariat avec cette personne.';
            }

            Alert.alert('Erreur', errorMessage);
        } finally {
            setJoining(false);
        }
    };

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const iconColor = isDark ? '#F1F5F9' : '#1E293B';

    if (partner) {
        return (
            <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
                <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                    <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B' }]}>
                        <ChevronLeft size={24} color={iconColor} />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, textStyle]}>Mon Partenaire</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                    <View style={styles.iconContainer}>
                        <View style={[styles.iconCircle, { backgroundColor: isDark ? '#10B981' : '#DCFCE7' }]}>
                            <Users size={48} color={isDark ? '#FFFFFF' : '#10B981'} />
                        </View>
                    </View>

                    <Text style={[styles.title, textStyle]}>
                        {partner.fullName}
                    </Text>
                    <Text style={[styles.subtitle, subTextStyle]}>
                        Connecté depuis le {new Date(partner.createdAt).toLocaleDateString()}
                    </Text>

                    {/* Nickname Edit Section */}
                    <View style={[styles.joinSection, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
                        <Text style={[styles.joinTitle, textStyle]}>Modifier le nom affiché</Text>
                        <Text style={[styles.joinSubtitle, subTextStyle]}>
                            Choisissez comment vous souhaitez voir apparaître le nom de votre partenaire.
                        </Text>

                        <TextInput
                            style={[styles.input, {
                                color: textStyle.color,
                                backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                                borderColor: isDark ? '#334155' : '#E2E8F0',
                                textAlign: 'left',
                                letterSpacing: 0,
                                fontFamily: 'Outfit'
                            }]}
                            placeholder="Surnom du partenaire"
                            placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
                            value={nickname}
                            onChangeText={setNickname}
                        />

                        <TouchableOpacity
                            style={[styles.joinButton, (!nickname || updatingNickname) && styles.joinButtonDisabled]}
                            onPress={handleUpdateNickname}
                            disabled={!nickname || updatingNickname}
                        >
                            {updatingNickname ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.joinButtonText}>Enregistrer le surnom</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, isDark && { backgroundColor: '#0F172A', borderBottomColor: '#334155' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#1E293B' }]}>
                    <ChevronLeft size={24} color={iconColor} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Inviter un partenaire</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                {/* Icon */}
                <View style={styles.iconContainer}>
                    <View style={[styles.iconCircle, { backgroundColor: isDark ? '#10B981' : '#DCFCE7' }]}>
                        <Users size={48} color={isDark ? '#FFFFFF' : '#10B981'} />
                    </View>
                </View>

                {/* Title & Description */}
                <Text style={[styles.title, textStyle]}>
                    Partenariat Spirituel
                </Text>
                <Text style={[styles.subtitle, subTextStyle]}>
                    Créez une invitation et partagez-la avec la personne que vous souhaitez accompagner dans votre cheminement spirituel.
                </Text>

                {/* Invite Card or Create Button */}
                {inviteData ? (
                    <PartnershipInviteCard
                        code={inviteData.code}
                        expiresAt={inviteData.expires_at}
                        onRefresh={handleRefreshInvite}
                        isDark={isDark}
                    />
                ) : (
                    <TouchableOpacity
                        style={[styles.createButton, loading && styles.createButtonDisabled]}
                        onPress={handleCreateInvite}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <>
                                <Plus size={24} color="#FFFFFF" />
                                <Text style={styles.createButtonText}>Créer une invitation</Text>
                            </>
                        )}
                    </TouchableOpacity>
                )}

                {/* Divider */}
                <View style={styles.divider}>
                    <View style={[styles.dividerLine, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]} />
                    <Text style={[styles.dividerText, subTextStyle]}>ou</Text>
                    <View style={[styles.dividerLine, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]} />
                </View>

                {/* Join with Code Section */}
                <View style={[styles.joinSection, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
                    <Text style={[styles.joinTitle, textStyle]}>Rejoindre avec un code</Text>
                    <Text style={[styles.joinSubtitle, subTextStyle]}>
                        Vous avez reçu un code d'invitation ? Entrez-le ici
                    </Text>

                    <TextInput
                        style={[styles.input, {
                            color: textStyle.color,
                            backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                            borderColor: isDark ? '#334155' : '#E2E8F0'
                        }]}
                        placeholder="Entrez le code (ex: ABC123)"
                        placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
                        value={joinCode}
                        onChangeText={(text) => setJoinCode(text.toUpperCase())}
                        maxLength={6}
                        autoCapitalize="characters"
                        autoCorrect={false}
                    />

                    <TouchableOpacity
                        style={[styles.joinButton, (!joinCode || joining) && styles.joinButtonDisabled]}
                        onPress={handleJoinWithCode}
                        disabled={!joinCode || joining}
                    >
                        {joining ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.joinButtonText}>Rejoindre</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Info Text */}
                <View style={[styles.infoBox, { backgroundColor: isDark ? '#1E293B' : '#F1F5F9', borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
                    <Text style={[styles.infoText, subTextStyle]}>
                        💡 <Text style={{ fontWeight: '600' }}>Comment ça marche ?</Text>
                    </Text>
                    <Text style={[styles.infoText, subTextStyle]}>
                        • Créez une invitation avec un code court{'\n'}
                        • Partagez le lien ou le code avec votre partenaire{'\n'}
                        • Votre partenaire scanne le QR ou entre le code{'\n'}
                        • Une fois accepté, profitez du mode Duo Tasbih ensemble !
                    </Text>
                </View>
            </ScrollView>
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
        fontFamily: 'Outfit',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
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
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12,
        fontFamily: 'Outfit',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
        fontFamily: 'Plus Jakarta Sans',
    },
    createButton: {
        backgroundColor: '#10B981',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 16,
        gap: 12,
        marginBottom: 24,
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    createButtonDisabled: {
        opacity: 0.5,
    },
    createButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
        gap: 16,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        fontFamily: 'Plus Jakarta Sans',
    },
    joinSection: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 24,
    },
    joinTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    joinSubtitle: {
        fontSize: 14,
        marginBottom: 16,
        fontFamily: 'Plus Jakarta Sans',
    },
    input: {
        height: 56,
        borderRadius: 12,
        paddingHorizontal: 20,
        fontSize: 18,
        fontWeight: '600',
        letterSpacing: 2,
        textAlign: 'center',
        borderWidth: 2,
        marginBottom: 12,
        fontFamily: 'monospace',
    },
    joinButton: {
        backgroundColor: '#10B981',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    joinButtonDisabled: {
        opacity: 0.5,
    },
    joinButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    infoBox: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        marginTop: 8,
    },
    infoText: {
        fontSize: 14,
        lineHeight: 22,
        fontFamily: 'Plus Jakarta Sans',
        marginBottom: 8,
    },
});
