import React, { useState, useRef, useEffect } from 'react';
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
import { Link, useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase/client';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react-native';
import { authGradient, darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';

function PasswordStrength({ password }: { password: string }) {
    const getStrength = (): { level: number; label: string; color: string } => {
        if (!password) return { level: 0, label: '', color: 'transparent' };
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 1) return { level: 1, label: 'Faible', color: '#EF4444' };
        if (score <= 2) return { level: 2, label: 'Moyen', color: '#F59E0B' };
        if (score <= 3) return { level: 3, label: 'Bon', color: '#0EA5E9' };
        return { level: 4, label: 'Fort', color: '#10B981' };
    };

    const strength = getStrength();
    if (!password) return null;

    return (
        <View style={strengthStyles.container}>
            <View style={strengthStyles.barContainer}>
                {[1, 2, 3, 4].map((i) => (
                    <View
                        key={i}
                        style={[
                            strengthStyles.bar,
                            {
                                backgroundColor: i <= strength.level ? strength.color : 'rgba(255,255,255,0.1)',
                            },
                        ]}
                    />
                ))}
            </View>
            <Text style={[strengthStyles.label, { color: strength.color }]}>
                {strength.label}
            </Text>
        </View>
    );
}

const strengthStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
        gap: spacing.sm,
    },
    barContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 4,
    },
    bar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },
    label: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        minWidth: 40,
        textAlign: 'right',
    },
});

export default function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    // Entrance animation
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    async function signUpWithEmail() {
        if (!email || !password || !fullName) {
            Alert.alert('Erreur', 'Veuillez remplir tous les champs');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
            return;
        }

        setLoading(true);
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });

        if (error) {
            Alert.alert('Erreur d\'inscription', error.message);
        } else if (data.session) {
            router.replace('/(auth)/onboarding' as any);
        } else {
            Alert.alert('Succès', 'Vérifiez votre email pour confirmer votre inscription.', [
                { text: 'OK', onPress: () => router.replace('/(auth)/login') }
            ]);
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
                        <Animated.View
                            style={{
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }],
                            }}
                        >
                            {/* Header */}
                            <View style={styles.header}>
                                <View style={styles.logoContainer}>
                                    <Text style={styles.logoEmoji}>✨</Text>
                                </View>
                                <Text style={styles.title}>Créer un compte</Text>
                                <Text style={styles.subtitle}>
                                    Rejoignez la communauté Nour
                                </Text>
                            </View>

                            {/* Form */}
                            <View style={styles.form}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Nom complet</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Votre nom"
                                        placeholderTextColor={darkTheme.inputPlaceholder}
                                        value={fullName}
                                        onChangeText={setFullName}
                                        editable={!loading}
                                    />
                                </View>

                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Email</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="exemple@email.com"
                                        placeholderTextColor={darkTheme.inputPlaceholder}
                                        value={email}
                                        onChangeText={setEmail}
                                        autoCapitalize="none"
                                        keyboardType="email-address"
                                        editable={!loading}
                                    />
                                </View>

                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Mot de passe</Text>
                                    <View style={styles.passwordContainer}>
                                        <TextInput
                                            style={styles.passwordInput}
                                            placeholder="Minimum 6 caractères"
                                            placeholderTextColor={darkTheme.inputPlaceholder}
                                            value={password}
                                            onChangeText={setPassword}
                                            secureTextEntry={!showPassword}
                                            editable={!loading}
                                        />
                                        <TouchableOpacity
                                            style={styles.eyeButton}
                                            onPress={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? (
                                                <EyeOff size={20} color={darkTheme.textMuted} />
                                            ) : (
                                                <Eye size={20} color={darkTheme.textMuted} />
                                            )}
                                        </TouchableOpacity>
                                    </View>
                                    <PasswordStrength password={password} />
                                </View>

                                <TouchableOpacity
                                    style={[styles.button, loading && styles.buttonDisabled]}
                                    onPress={signUpWithEmail}
                                    disabled={loading}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.buttonText}>
                                        {loading ? 'Inscription...' : "S'inscrire"}
                                    </Text>
                                </TouchableOpacity>

                                {/* Security note */}
                                <View style={styles.securityNote}>
                                    <ShieldCheck size={16} color={darkTheme.textDim} />
                                    <Text style={styles.securityText}>
                                        Vos données sont chiffrées et sécurisées
                                    </Text>
                                </View>

                                <View style={styles.footer}>
                                    <Text style={styles.footerText}>Déjà un compte ? </Text>
                                    <Link href="/(auth)/login" asChild>
                                        <TouchableOpacity>
                                            <Text style={styles.linkText}>Se connecter</Text>
                                        </TouchableOpacity>
                                    </Link>
                                </View>
                            </View>
                        </Animated.View>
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
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing['3xl'],
    },
    logoContainer: {
        width: 96,
        height: 96,
        backgroundColor: darkTheme.primaryBg,
        borderRadius: 48,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
        borderWidth: 2,
        borderColor: darkTheme.primaryBorder,
    },
    logoEmoji: {
        fontSize: 48,
    },
    title: {
        fontSize: fontSize['3xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.primary,
        marginBottom: spacing.sm,
    },
    subtitle: {
        fontSize: fontSize.base,
        color: darkTheme.textMuted,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        marginBottom: spacing.xl,
    },
    label: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.semibold,
        color: darkTheme.textSecondary,
        marginBottom: spacing.sm,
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
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: darkTheme.inputBg,
        borderWidth: 1.5,
        borderColor: darkTheme.inputBorder,
        borderRadius: radius.lg,
    },
    passwordInput: {
        flex: 1,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        fontSize: fontSize.base,
        color: darkTheme.inputText,
    },
    eyeButton: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
    },
    button: {
        backgroundColor: darkTheme.primary,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        marginTop: spacing.sm,
        ...shadows.glow('#10B981'),
    },
    buttonDisabled: {
        backgroundColor: darkTheme.textDim,
        ...shadows.sm,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
    },
    securityNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        marginTop: spacing.lg,
    },
    securityText: {
        fontSize: fontSize.xs,
        color: darkTheme.textDim,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing['2xl'],
        alignItems: 'center',
    },
    footerText: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
    },
    linkText: {
        fontSize: fontSize.md,
        color: darkTheme.primary,
        fontWeight: fontWeight.bold,
    },
});
