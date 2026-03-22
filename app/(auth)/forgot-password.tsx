import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase/client';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react-native';
import { authGradient, darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const router = useRouter();

    async function handleResetPassword() {
        if (!email) {
            Alert.alert('Erreur', 'Veuillez entrer votre adresse email');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Erreur', 'Veuillez entrer une adresse email valide');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: 'nour://reset-password',
            });

            if (error) {
                Alert.alert('Erreur', error.message);
            } else {
                setSent(true);
            }
        } catch (error) {
            Alert.alert('Erreur', 'Une erreur est survenue. Veuillez réessayer.');
        }
        setLoading(false);
    }

    return (
        <LinearGradient colors={authGradient} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top']}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                    >
                        {/* Back Button */}
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => router.back()}
                        >
                            <ArrowLeft size={24} color={darkTheme.textSecondary} />
                            <Text style={styles.backText}>Retour</Text>
                        </TouchableOpacity>

                        {sent ? (
                            /* Success State */
                            <View style={styles.successContainer}>
                                <View style={styles.successIconContainer}>
                                    <CheckCircle size={64} color={darkTheme.primary} />
                                </View>
                                <Text style={styles.successTitle}>Email envoyé ! ✉️</Text>
                                <Text style={styles.successText}>
                                    Un lien de réinitialisation a été envoyé à{' '}
                                    <Text style={styles.emailHighlight}>{email}</Text>.
                                    {'\n\n'}Vérifiez votre boîte de réception et vos spams.
                                </Text>
                                <TouchableOpacity
                                    style={styles.primaryButton}
                                    onPress={() => router.replace('/(auth)/login')}
                                >
                                    <Text style={styles.primaryButtonText}>
                                        Retour à la connexion
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.secondaryButton}
                                    onPress={() => {
                                        setSent(false);
                                        handleResetPassword();
                                    }}
                                >
                                    <Text style={styles.secondaryButtonText}>
                                        Renvoyer l'email
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            /* Form State */
                            <View style={styles.formContainer}>
                                <View style={styles.header}>
                                    <View style={styles.iconContainer}>
                                        <Mail size={40} color={darkTheme.primary} />
                                    </View>
                                    <Text style={styles.title}>Mot de passe oublié ?</Text>
                                    <Text style={styles.subtitle}>
                                        Entrez votre adresse email et nous vous enverrons un lien
                                        pour réinitialiser votre mot de passe.
                                    </Text>
                                </View>

                                <View style={styles.form}>
                                    <View style={styles.inputContainer}>
                                        <Text style={styles.label}>Adresse email</Text>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="exemple@email.com"
                                            placeholderTextColor={darkTheme.inputPlaceholder}
                                            value={email}
                                            onChangeText={setEmail}
                                            autoCapitalize="none"
                                            keyboardType="email-address"
                                            autoFocus
                                            editable={!loading}
                                        />
                                    </View>

                                    <TouchableOpacity
                                        style={[styles.primaryButton, loading && styles.buttonDisabled]}
                                        onPress={handleResetPassword}
                                        disabled={loading}
                                    >
                                        <Text style={styles.primaryButtonText}>
                                            {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        padding: spacing['2xl'],
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing['3xl'],
    },
    backText: {
        color: darkTheme.textSecondary,
        fontSize: fontSize.base,
        fontWeight: fontWeight.medium,
    },

    // Header
    header: {
        alignItems: 'center',
        marginBottom: spacing['4xl'],
    },
    iconContainer: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: darkTheme.primaryBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xl,
        borderWidth: 2,
        borderColor: darkTheme.primaryBorder,
    },
    title: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        marginBottom: spacing.sm,
    },
    subtitle: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
        textAlign: 'center',
        lineHeight: 22,
    },

    // Form
    formContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    form: {
        width: '100%',
        gap: spacing.lg,
    },
    inputContainer: {
        gap: spacing.sm,
    },
    label: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textSecondary,
    },
    input: {
        backgroundColor: darkTheme.inputBg,
        borderWidth: 1.5,
        borderColor: darkTheme.inputBorder,
        borderRadius: radius.lg,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        fontSize: fontSize.base,
        color: darkTheme.inputText,
    },

    // Buttons
    primaryButton: {
        backgroundColor: darkTheme.primary,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        ...shadows.glow('#10B981'),
    },
    buttonDisabled: {
        backgroundColor: darkTheme.textDim,
        ...shadows.sm,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
    },
    secondaryButton: {
        paddingVertical: spacing.lg,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: darkTheme.textMuted,
        fontSize: fontSize.md,
        fontWeight: fontWeight.medium,
    },

    // Success state
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: spacing.lg,
    },
    successIconContainer: {
        marginBottom: spacing.lg,
    },
    successTitle: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        textAlign: 'center',
    },
    successText: {
        fontSize: fontSize.base,
        color: darkTheme.textMuted,
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: spacing.lg,
    },
    emailHighlight: {
        color: darkTheme.primary,
        fontWeight: fontWeight.semibold,
    },
});
