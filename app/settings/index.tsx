import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Switch, TextInput, Modal, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';
import { useAuthStore } from '../../stores/authStore';
import { RECITERS } from '../../lib/quran/api';
import { ChevronLeft, User, Moon, Bell, BookOpen, Info, LogOut, Check, ChevronRight, HeartHandshake } from 'lucide-react-native';

export default function SettingsScreen() {
    const router = useRouter();
    const signOut = useAuthStore(state => state.signOut);
    const { currentUser, theme, setTheme, defaultReciterId, setDefaultReciterId, appMode } = useData();
    const isDark = theme === 'dark';

    const [notifications, setNotifications] = useState(true);
    const [prayerReminders, setPrayerReminders] = useState(true);
    const [userName, setUserName] = useState(currentUser.fullName);
    const [isEditingName, setIsEditingName] = useState(false);
    const [showReciterModal, setShowReciterModal] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        router.replace('/(auth)/login');
    };

    const handleSaveName = () => {
        // TODO: Update user profile in Supabase
        setIsEditingName(false);
    };

    const currentReciter = RECITERS.find(r => r.id === defaultReciterId) || RECITERS[0];

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const cardBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#F1F5F9' };
    const textStyle = { color: isDark ? '#F1F5F9' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const iconColor = isDark ? '#F1F5F9' : '#1E293B';
    const headerStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderBottomColor: isDark ? '#334155' : '#F1F5F9' };

    const renderSectionHeader = (title: string, icon: React.ReactNode) => (
        <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
                {icon}
            </View>
            <Text style={styles.sectionTitle}>{title}</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, headerStyle]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, isDark && { backgroundColor: '#334155' }]}>
                    <ChevronLeft size={24} color={iconColor} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, textStyle]}>Paramètres</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Profile Section */}
                <View style={styles.section}>
                    {renderSectionHeader('Mon Compte', <User size={18} color="#64748B" />)}
                    <View style={[styles.card, cardBgStyle]}>
                        <View style={styles.profileRow}>
                            <View style={[styles.avatar, { borderColor: isDark ? '#064E3B' : '#ECFDF5' }]}>
                                <Text style={styles.avatarText}>
                                    {(userName || 'U')[0].toUpperCase()}
                                </Text>
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={styles.inputLabel}>Nom d'affichage</Text>
                                {isEditingName ? (
                                    <View style={[styles.inputContainer, { borderBottomColor: '#10B981' }]}>
                                        <TextInput
                                            style={[styles.nameInput, textStyle]}
                                            value={userName}
                                            onChangeText={setUserName}
                                            autoFocus
                                            onBlur={handleSaveName}
                                            placeholderTextColor="#94A3B8"
                                        />
                                    </View>
                                ) : (
                                    <TouchableOpacity onPress={() => setIsEditingName(true)}>
                                        <Text style={[styles.profileName, textStyle]}>{userName}</Text>
                                    </TouchableOpacity>
                                )}
                                <Text style={styles.profileEmail}>{currentUser.email}</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => isEditingName ? handleSaveName() : setIsEditingName(true)}
                                style={[styles.editButton, isDark && { backgroundColor: '#334155' }]}
                            >
                                {isEditingName ? <Check size={16} color="#10B981" /> : <Text style={styles.editIcon}>✏️</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Mode Section */}
                <View style={styles.section}>
                    {renderSectionHeader('Mode & Famille', <HeartHandshake size={18} color="#64748B" />)}
                    <View style={[styles.card, cardBgStyle]}>
                        <TouchableOpacity
                            style={styles.settingRow}
                            onPress={() => router.push('/mode-selection')}
                        >
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Mode actuel</Text>
                                <Text style={styles.settingDescription}>
                                    {appMode ? appMode.charAt(0).toUpperCase() + appMode.slice(1) : 'Non défini'}
                                </Text>
                            </View>
                            <ChevronRight size={20} color="#CBD5E1" />
                        </TouchableOpacity>
                        <View style={[styles.divider, isDark && { backgroundColor: '#334155' }]} />
                        <TouchableOpacity
                            style={styles.settingRow}
                            onPress={() => router.push('/settings/partner')}
                        >
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Lier un partenaire</Text>
                                <Text style={styles.settingDescription}>Rejoindre votre famille ou conjoint</Text>
                            </View>
                            <ChevronRight size={20} color="#CBD5E1" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Quran Settings */}
                <View style={styles.section}>
                    {renderSectionHeader('Coran', <BookOpen size={18} color="#64748B" />)}
                    <View style={[styles.card, cardBgStyle]}>
                        <TouchableOpacity
                            style={styles.settingRow}
                            onPress={() => setShowReciterModal(true)}
                        >
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Récitateur par défaut</Text>
                                <Text style={styles.settingDescription}>{currentReciter.name}</Text>
                            </View>
                            <ChevronRight size={20} color="#CBD5E1" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Appearance */}
                <View style={styles.section}>
                    {renderSectionHeader('Apparence', <Moon size={18} color="#64748B" />)}
                    <View style={[styles.card, cardBgStyle]}>
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Mode Sombre</Text>
                                <Text style={styles.settingDescription}>Activer le thème sombre</Text>
                            </View>
                            <Switch
                                value={isDark}
                                onValueChange={(val) => setTheme(val ? 'dark' : 'light')}
                                trackColor={{ false: '#E2E8F0', true: '#10B981' }}
                                thumbColor={'#FFFFFF'}
                            />
                        </View>
                    </View>
                </View>

                {/* Notifications */}
                <View style={styles.section}>
                    {renderSectionHeader('Notifications', <Bell size={18} color="#64748B" />)}
                    <View style={[styles.card, cardBgStyle]}>
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Notifications Push</Text>
                                <Text style={styles.settingDescription}>Activer toutes les notifications</Text>
                            </View>
                            <Switch
                                value={notifications}
                                onValueChange={setNotifications}
                                trackColor={{ false: '#E2E8F0', true: '#10B981' }}
                                thumbColor={'#FFFFFF'}
                            />
                        </View>
                        <View style={[styles.divider, isDark && { backgroundColor: '#334155' }]} />
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, textStyle]}>Rappels de prière</Text>
                                <Text style={styles.settingDescription}>Avant chaque prière</Text>
                            </View>
                            <Switch
                                value={prayerReminders}
                                onValueChange={setPrayerReminders}
                                trackColor={{ false: '#E2E8F0', true: '#10B981' }}
                                thumbColor={'#FFFFFF'}
                            />
                        </View>
                    </View>
                </View>

                {/* Sign Out */}
                <TouchableOpacity style={[styles.signOutButton, isDark && { backgroundColor: '#450a0a', borderColor: '#7f1d1d' }]} onPress={handleSignOut}>
                    <LogOut size={20} color="#EF4444" style={{ marginRight: 8 }} />
                    <Text style={styles.signOutText}>Déconnexion</Text>
                </TouchableOpacity>

                <Text style={styles.versionText}>Nour App v1.0.0 • Made with ❤️</Text>
            </ScrollView>

            {/* Reciter Modal */}
            <Modal
                visible={showReciterModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowReciterModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, cardBgStyle]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, textStyle]}>Choisir un récitateur</Text>
                            <TouchableOpacity onPress={() => setShowReciterModal(false)}>
                                <Text style={styles.closeButton}>Fermer</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={RECITERS}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.reciterItem,
                                        defaultReciterId === item.id && { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.1)' : '#F0FDF4' }
                                    ]}
                                    onPress={() => {
                                        setDefaultReciterId(item.id);
                                        setShowReciterModal(false);
                                    }}
                                >
                                    <Text style={[styles.reciterName, textStyle, defaultReciterId === item.id && { color: '#10B981' }]}>
                                        {item.name}
                                    </Text>
                                    {defaultReciterId === item.id && <Check size={20} color="#10B981" />}
                                </TouchableOpacity>
                            )}
                        />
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
        padding: 16,
        borderBottomWidth: 1,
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
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    sectionIconContainer: {
        marginRight: 8,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: 20,
        padding: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
        borderWidth: 4,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    profileInfo: {
        flex: 1,
    },
    inputLabel: {
        fontSize: 12,
        color: '#94A3B8',
        marginBottom: 2,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 2,
    },
    inputContainer: {
        borderBottomWidth: 2,
        marginBottom: 4,
    },
    nameInput: {
        fontSize: 18,
        fontWeight: '700',
        paddingVertical: 0,
    },
    profileEmail: {
        fontSize: 14,
        color: '#64748B',
    },
    editButton: {
        padding: 8,
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
    },
    editIcon: {
        fontSize: 16,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    settingInfo: {
        flex: 1,
        marginRight: 16,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: 13,
        color: '#94A3B8',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginLeft: 16,
    },
    signOutButton: {
        flexDirection: 'row',
        backgroundColor: '#FEF2F2',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    signOutText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#EF4444',
    },
    versionText: {
        textAlign: 'center',
        marginTop: 24,
        color: '#94A3B8',
        fontSize: 12,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        color: '#EF4444',
        fontWeight: '600',
    },
    reciterItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
    },
    reciterName: {
        fontSize: 16,
        fontWeight: '500',
    },
});
