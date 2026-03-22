import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Switch, TextInput, Modal, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { useAuthStore } from '../../stores/authStore';
import { RECITERS } from '../../lib/quran/api';
import { ChevronLeft, User, Moon, Bell, BookOpen, Info, LogOut, Check, ChevronRight, HeartHandshake, Shield, Palette, Globe, Sparkles } from 'lucide-react-native';
import { darkTheme, lightTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';

const APP_VERSION = '1.0.0';

export default function SettingsScreen() {
    const router = useRouter();
    const signOut = useAuthStore(state => state.signOut);
    const { currentUser, updateCurrentUser, theme, setTheme, accentTheme, setAccentTheme, defaultReciterId, setDefaultReciterId, appMode, isKidsMode, setIsKidsMode, notificationsEnabled, toggleNotifications } = useData();
    const isDark = theme === 'dark' || theme === 'system';

    const t = isDark ? darkTheme : lightTheme;

    const [userName, setUserName] = useState(currentUser.fullName);
    const [isEditingName, setIsEditingName] = useState(false);
    const [showReciterModal, setShowReciterModal] = useState(false);
    const [showAccentModal, setShowAccentModal] = useState(false);

    const handleSignOut = async () => {
        Alert.alert(
            'Déconnexion',
            'Voulez-vous vraiment vous déconnecter ?',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Déconnexion',
                    style: 'destructive',
                    onPress: async () => {
                        await signOut();
                        router.replace('/(auth)/login');
                    },
                },
            ]
        );
    };

    const handleSaveName = () => {
        if (userName.trim()) {
            updateCurrentUser({ fullName: userName.trim() });
        }
        setIsEditingName(false);
    };

    const currentReciter = RECITERS.find(r => r.id === defaultReciterId) || RECITERS[0];

    const accentOptions = [
        { key: 'default', label: 'Émeraude', color: '#10B981', emoji: '💚' },
        { key: 'ramadan', label: 'Ramadan', color: '#8B5CF6', emoji: '🌙' },
        { key: 'calm', label: 'Sérénité', color: '#0EA5E9', emoji: '🌊' },
        { key: 'energy', label: 'Énergie', color: '#F59E0B', emoji: '⚡' },
    ];

    const themeOptions = [
        { key: 'dark', label: 'Sombre', emoji: '🌙' },
        { key: 'light', label: 'Clair', emoji: '☀️' },
        { key: 'system', label: 'Auto (prières)', emoji: '🕌' },
    ];

    const currentAccent = accentOptions.find(a => a.key === accentTheme) || accentOptions[0];

    const renderSectionHeader = (title: string, icon: React.ReactNode) => (
        <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: t.primaryBg }]}>
                {icon}
            </View>
            <Text style={[styles.sectionTitle, { color: t.textMuted }]}>{title}</Text>
        </View>
    );

    const renderToggleRow = (label: string, description: string, value: boolean, onToggle: (val: boolean) => void) => (
        <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
                <Text style={[styles.settingLabel, { color: t.text }]}>{label}</Text>
                <Text style={[styles.settingDescription, { color: t.textDim }]}>{description}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onToggle}
                trackColor={{ false: isDark ? '#334155' : '#E2E8F0', true: '#10B981' }}
                thumbColor={'#FFFFFF'}
            />
        </View>
    );

    const renderNavRow = (label: string, description: string, onPress: () => void) => (
        <TouchableOpacity style={styles.settingRow} onPress={onPress}>
            <View style={styles.settingInfo}>
                <Text style={[styles.settingLabel, { color: t.text }]}>{label}</Text>
                <Text style={[styles.settingDescription, { color: t.textDim }]}>{description}</Text>
            </View>
            <ChevronRight size={20} color={t.textDim} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: t.background }]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: t.surface, borderBottomColor: t.border }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: t.surfaceAlt }]}>
                    <ChevronLeft size={24} color={t.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: t.text }]}>Paramètres</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* ── Profile ── */}
                <View style={styles.section}>
                    {renderSectionHeader('Mon Compte', <User size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        <View style={styles.profileRow}>
                            <View style={[styles.avatar, { borderColor: t.primaryBorder }]}>
                                <Text style={styles.avatarText}>
                                    {(userName || 'U')[0].toUpperCase()}
                                </Text>
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={[styles.inputLabel, { color: t.textDim }]}>Nom d'affichage</Text>
                                {isEditingName ? (
                                    <View style={[styles.inputContainer, { borderBottomColor: t.primary }]}>
                                        <TextInput
                                            style={[styles.nameInput, { color: t.text }]}
                                            value={userName}
                                            onChangeText={setUserName}
                                            autoFocus
                                            onBlur={handleSaveName}
                                            placeholderTextColor={t.textDim}
                                        />
                                    </View>
                                ) : (
                                    <TouchableOpacity onPress={() => setIsEditingName(true)}>
                                        <Text style={[styles.profileName, { color: t.text }]}>{userName}</Text>
                                    </TouchableOpacity>
                                )}
                                <Text style={[styles.profileEmail, { color: t.textMuted }]}>{currentUser.email}</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => isEditingName ? handleSaveName() : setIsEditingName(true)}
                                style={[styles.editButton, { backgroundColor: t.surfaceAlt }]}
                            >
                                {isEditingName ? <Check size={16} color={t.primary} /> : <Text style={styles.editIcon}>✏️</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* ── Mode & Family ── */}
                <View style={styles.section}>
                    {renderSectionHeader('Mode & Famille', <HeartHandshake size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        {renderNavRow(
                            'Mode actuel',
                            appMode ? appMode.charAt(0).toUpperCase() + appMode.slice(1) : 'Non défini',
                            () => router.push('/mode-selection')
                        )}
                        <View style={[styles.divider, { backgroundColor: t.border }]} />
                        {renderNavRow(
                            'Lier un partenaire',
                            'Rejoindre votre famille ou conjoint',
                            () => router.push('/settings/partner')
                        )}
                    </View>
                </View>

                {/* ── Quran ── */}
                <View style={styles.section}>
                    {renderSectionHeader('Coran', <BookOpen size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        {renderNavRow(
                            'Récitateur par défaut',
                            currentReciter.name,
                            () => setShowReciterModal(true)
                        )}
                    </View>
                </View>

                {/* ── Appearance ── */}
                <View style={styles.section}>
                    {renderSectionHeader('Apparence', <Palette size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        {/* Theme Selector */}
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, { color: t.text }]}>Thème</Text>
                                <Text style={[styles.settingDescription, { color: t.textDim }]}>
                                    {themeOptions.find(o => o.key === theme)?.label || 'Sombre'}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.themeButtonsRow}>
                            {themeOptions.map(opt => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[
                                        styles.themeButton,
                                        { borderColor: t.border },
                                        theme === opt.key && { borderColor: t.primary, backgroundColor: t.primaryBg },
                                    ]}
                                    onPress={() => setTheme(opt.key as any)}
                                >
                                    <Text style={styles.themeButtonEmoji}>{opt.emoji}</Text>
                                    <Text style={[
                                        styles.themeButtonLabel,
                                        { color: t.textMuted },
                                        theme === opt.key && { color: t.primary },
                                    ]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={[styles.divider, { backgroundColor: t.border }]} />

                        {/* Accent theme */}
                        {renderNavRow(
                            'Couleur d\'accent',
                            `${currentAccent.emoji} ${currentAccent.label}`,
                            () => setShowAccentModal(true)
                        )}

                        <View style={[styles.divider, { backgroundColor: t.border }]} />

                        {renderToggleRow(
                            'Mode Enfant 🎮',
                            'Active Coran Quest (gamification)',
                            isKidsMode,
                            setIsKidsMode
                        )}
                    </View>
                </View>

                {/* ── Notifications ── */}
                <View style={styles.section}>
                    {renderSectionHeader('Notifications', <Bell size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        {renderToggleRow(
                            'Notifications Push',
                            'Activer toutes les notifications',
                            notificationsEnabled,
                            () => toggleNotifications()
                        )}
                        <View style={[styles.divider, { backgroundColor: t.border }]} />
                        {renderToggleRow(
                            'Rappels de prière',
                            'Rappel avant chaque prière',
                            notificationsEnabled,
                            () => toggleNotifications()
                        )}
                        <View style={[styles.divider, { backgroundColor: t.border }]} />
                        {renderToggleRow(
                            'Rappel de streak 🔥',
                            'Rappel si streak en danger',
                            notificationsEnabled,
                            () => toggleNotifications()
                        )}
                    </View>
                </View>

                {/* ── About ── */}
                <View style={styles.section}>
                    {renderSectionHeader('À propos', <Info size={18} color={t.primary} />)}
                    <View style={[styles.card, { backgroundColor: t.surface, borderColor: t.border }]}>
                        <View style={styles.settingRow}>
                            <Text style={[styles.settingLabel, { color: t.text }]}>Version</Text>
                            <Text style={[styles.settingDescription, { color: t.textDim }]}>{APP_VERSION}</Text>
                        </View>
                        <View style={[styles.divider, { backgroundColor: t.border }]} />
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, { color: t.text }]}>Données</Text>
                                <Text style={[styles.settingDescription, { color: t.textDim }]}>
                                    Chiffrées et sécurisées
                                </Text>
                            </View>
                            <Shield size={18} color={t.primary} />
                        </View>
                    </View>
                </View>

                {/* ── Sign Out ── */}
                <TouchableOpacity
                    style={[
                        styles.signOutButton,
                        { backgroundColor: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.2)' },
                    ]}
                    onPress={handleSignOut}
                >
                    <LogOut size={20} color="#EF4444" style={{ marginRight: 8 }} />
                    <Text style={styles.signOutText}>Déconnexion</Text>
                </TouchableOpacity>

                <Text style={[styles.versionText, { color: t.textDim }]}>
                    Nour v{APP_VERSION} • Made with ❤️ & Iman
                </Text>

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* ── Reciter Modal ── */}
            <Modal visible={showReciterModal} transparent animationType="slide" onRequestClose={() => setShowReciterModal(false)}>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: t.surface, borderColor: t.border }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: t.text }]}>Choisir un récitateur</Text>
                            <TouchableOpacity onPress={() => setShowReciterModal(false)}>
                                <Text style={[styles.closeButton, { color: t.primary }]}>Fermer</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={RECITERS}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.reciterItem,
                                        { borderColor: t.border },
                                        defaultReciterId === item.id && { backgroundColor: t.primaryBg, borderColor: t.primaryBorder },
                                    ]}
                                    onPress={() => {
                                        setDefaultReciterId(item.id);
                                        setShowReciterModal(false);
                                    }}
                                >
                                    <Text style={[styles.reciterName, { color: t.text }, defaultReciterId === item.id && { color: t.primary }]}>
                                        {item.name}
                                    </Text>
                                    {defaultReciterId === item.id && <Check size={20} color={t.primary} />}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </View>
            </Modal>

            {/* ── Accent Theme Modal ── */}
            <Modal visible={showAccentModal} transparent animationType="slide" onRequestClose={() => setShowAccentModal(false)}>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: t.surface, borderColor: t.border }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: t.text }]}>Couleur d'accent</Text>
                            <TouchableOpacity onPress={() => setShowAccentModal(false)}>
                                <Text style={[styles.closeButton, { color: t.primary }]}>Fermer</Text>
                            </TouchableOpacity>
                        </View>
                        {accentOptions.map(opt => (
                            <TouchableOpacity
                                key={opt.key}
                                style={[
                                    styles.accentItem,
                                    { borderColor: t.border },
                                    accentTheme === opt.key && { backgroundColor: opt.color + '15', borderColor: opt.color + '40' },
                                ]}
                                onPress={() => {
                                    setAccentTheme(opt.key as any);
                                    setShowAccentModal(false);
                                }}
                            >
                                <View style={[styles.accentDot, { backgroundColor: opt.color }]} />
                                <Text style={[styles.accentLabel, { color: t.text }]}>
                                    {opt.emoji} {opt.label}
                                </Text>
                                {accentTheme === opt.key && <Check size={20} color={opt.color} />}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>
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
        padding: spacing.lg,
        borderBottomWidth: 1,
    },
    backButton: {
        padding: spacing.sm,
        borderRadius: radius.md,
    },
    headerTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
    },
    scrollContent: {
        padding: spacing.xl,
        paddingBottom: spacing['4xl'],
    },
    section: {
        marginBottom: spacing['2xl'],
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
        paddingHorizontal: spacing.xs,
        gap: spacing.sm,
    },
    sectionIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sectionTitle: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: radius.xl,
        padding: spacing.xs,
        borderWidth: 1,
        ...shadows.sm,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.lg,
        borderWidth: 3,
    },
    avatarText: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: '#FFFFFF',
    },
    profileInfo: {
        flex: 1,
    },
    inputLabel: {
        fontSize: fontSize.xs,
        marginBottom: 2,
    },
    profileName: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        marginBottom: 2,
    },
    inputContainer: {
        borderBottomWidth: 2,
        marginBottom: 4,
    },
    nameInput: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
        paddingVertical: 0,
    },
    profileEmail: {
        fontSize: fontSize.md,
    },
    editButton: {
        padding: spacing.sm,
        borderRadius: radius.md,
    },
    editIcon: {
        fontSize: 16,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
    },
    settingInfo: {
        flex: 1,
        marginRight: spacing.lg,
    },
    settingLabel: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.semibold,
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: fontSize.sm,
    },
    divider: {
        height: 1,
        marginLeft: spacing.lg,
    },

    // Theme buttons
    themeButtonsRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
        gap: spacing.sm,
    },
    themeButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: spacing.md,
        borderRadius: radius.lg,
        borderWidth: 1.5,
        gap: 4,
    },
    themeButtonEmoji: {
        fontSize: 20,
    },
    themeButtonLabel: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
    },

    // Sign out
    signOutButton: {
        flexDirection: 'row',
        padding: spacing.lg,
        borderRadius: radius.xl,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: spacing.sm,
        borderWidth: 1,
    },
    signOutText: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
        color: '#EF4444',
    },
    versionText: {
        textAlign: 'center',
        marginTop: spacing['2xl'],
        fontSize: fontSize.xs,
    },

    // Modals
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: radius['2xl'],
        borderTopRightRadius: radius['2xl'],
        padding: spacing.xl,
        maxHeight: '80%',
        borderWidth: 1,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    modalTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.bold,
    },
    closeButton: {
        fontWeight: fontWeight.semibold,
    },
    reciterItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.lg,
        borderRadius: radius.lg,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    reciterName: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.medium,
    },

    // Accent items
    accentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: radius.lg,
        marginBottom: spacing.sm,
        borderWidth: 1.5,
        gap: spacing.md,
    },
    accentDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    accentLabel: {
        flex: 1,
        fontSize: fontSize.base,
        fontWeight: fontWeight.medium,
    },
});
