import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Calendar, TrendingUp, Sparkles, Heart, Crown, Globe, User, ChevronRight, Settings, LogOut } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface SidebarMenuProps {
    visible: boolean;
    onClose: () => void;
}

export default function SidebarMenu({ visible, onClose }: SidebarMenuProps) {
    const router = useRouter();
    const slideAnim = useRef(new Animated.Value(-width)).current;

    useEffect(() => {
        if (visible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: -width,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const menuItems = [
        { id: 'ummah', label: 'Ummah Live', icon: Globe, route: '/ummah' },
        { id: 'calendar', label: 'Calendrier', icon: Calendar, route: '/calendar' },
        { id: 'progression', label: 'Progression', icon: TrendingUp, route: '/(tabs)/progression' },
        { id: 'insights', label: 'Insights IA', icon: Sparkles, route: '/insights' },
        { id: 'sadaqah', label: 'Sadaqah Jariyah', icon: Heart, route: '/sadaqah' },
        { id: 'guide', label: 'Guide Prière', icon: User, route: '/(tabs)/tutorials' }, // Moved from tabs
        { id: 'coach', label: 'Coach IA', icon: Sparkles, route: '/(tabs)/ai-coach' },
        { id: 'premium', label: 'Premium', icon: Crown, route: '/premium' },
    ];

    if (!visible && slideAnim._value === -width) return null;

    return (
        <View style={[styles.overlay, !visible && styles.hidden]} pointerEvents={visible ? 'auto' : 'none'}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
                <LinearGradient
                    colors={['#0F172A', '#1E293B']}
                    style={styles.gradient}
                >
                    <View style={styles.header}>
                        <View style={styles.logoContainer}>
                            <Text style={styles.logoText}>Nour</Text>
                        </View>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <X size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView contentContainerStyle={styles.menuContent} showsVerticalScrollIndicator={false}>
                        {/* User Card */}
                        <View style={styles.userCard}>
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>SQ</Text>
                            </View>
                            <View style={styles.userInfo}>
                                <Text style={styles.userName}>Sarah Q.</Text>
                                <Text style={styles.userStatus}>Premium Member</Text>
                            </View>
                        </View>

                        {/* Menu Items */}
                        <View style={styles.menuList}>
                            <Text style={styles.sectionLabel}>COMMUNAUTÉ</Text>
                            {menuItems.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.menuItem}
                                    onPress={() => {
                                        onClose();
                                        router.push(item.route as any);
                                    }}
                                >
                                    <View style={styles.menuIcon}>
                                        <item.icon size={20} color="#FFFFFF" />
                                    </View>
                                    <Text style={styles.menuLabel}>{item.label}</Text>
                                    <ChevronRight size={16} color="#475569" />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.divider} />

                        {/* Bottom Actions */}
                        <TouchableOpacity style={styles.menuItem}>
                            <View style={styles.menuIcon}>
                                <Settings size={20} color="#94A3B8" />
                            </View>
                            <Text style={[styles.menuLabel, { color: '#94A3B8' }]}>Paramètres</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <View style={styles.menuIcon}>
                                <LogOut size={20} color="#EF4444" />
                            </View>
                            <Text style={[styles.menuLabel, { color: '#EF4444' }]}>Déconnexion</Text>
                        </TouchableOpacity>

                    </ScrollView>
                </LinearGradient>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        flexDirection: 'row',
    },
    hidden: {
        opacity: 0,
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    sidebar: {
        width: width * 0.8,
        height: '100%',
        backgroundColor: '#0F172A',
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        shadowColor: "#000",
        shadowOffset: { width: 4, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
    gradient: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'Outfit',
    },
    closeButton: {
        padding: 8,
    },
    menuContent: {
        paddingBottom: 40,
    },
    userCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 16,
        borderRadius: 16,
        marginBottom: 30,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    avatarText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    userStatus: {
        color: '#10B981',
        fontSize: 12,
        fontWeight: '600',
    },
    sectionLabel: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 16,
        letterSpacing: 1,
    },
    menuList: {
        gap: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 12,
        // backgroundColor: 'rgba(255,255,255,0.02)',
    },
    menuIcon: {
        width: 32,
        alignItems: 'center',
        marginRight: 12,
    },
    menuLabel: {
        flex: 1,
        color: '#E2E8F0',
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginVertical: 20,
    },
});
