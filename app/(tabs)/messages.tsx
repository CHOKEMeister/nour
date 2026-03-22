import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Edit, User, Users, Heart } from 'lucide-react-native';
import { useRouter } from 'expo-router';

import { useData } from '../../context/DataContext';

export default function MessagesScreen() {
    const router = useRouter();
    const { partner, messages, isPartnerOnline } = useData();

    const handlePress = () => {
        if (partner) {
            router.push('/chat');
        }
    };

    // Calculate unread count
    const unreadCount = messages.filter((m: any) => !m.read && m.senderId === partner?.id).length;
    const lastMessage = messages.length > 0 ? messages[messages.length - 1] : null;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Search size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.listContent}>
                {partner ? (
                    <TouchableOpacity
                        style={styles.conversationItem}
                        onPress={handlePress}
                    >
                        <View style={[styles.avatarContainer, { backgroundColor: '#10B981' }]}>
                            <User size={24} color="#FFFFFF" />
                            {isPartnerOnline && <View style={styles.onlineBadge} />}
                        </View>
                        <View style={styles.messageContent}>
                            <View style={styles.messageHeader}>
                                <Text style={styles.name}>{partner.fullName}</Text>
                                <Text style={styles.time}>
                                    {lastMessage ? new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                                </Text>
                            </View>
                            <View style={styles.messageFooter}>
                                <Text style={styles.lastMessage} numberOfLines={1}>
                                    {lastMessage ? lastMessage.content : 'Démarrer la conversation'}
                                </Text>
                                {unreadCount > 0 && (
                                    <View style={styles.unreadBadge}>
                                        <Text style={styles.unreadText}>{unreadCount}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>Aucun partenaire associé.</Text>
                        <Text style={styles.emptySubText}>Invitez un partenaire pour commencer à discuter.</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'Outfit',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 16,
    },
    iconButton: {
        padding: 4,
    },
    listContent: {
        padding: 20,
    },
    conversationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1E293B',
    },
    avatarContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        position: 'relative',
    },
    onlineBadge: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#10B981',
        borderWidth: 2,
        borderColor: '#0F172A',
    },
    messageContent: {
        flex: 1,
    },
    messageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    time: {
        fontSize: 12,
        color: '#94A3B8',
    },
    messageFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    lastMessage: {
        fontSize: 14,
        color: '#94A3B8',
        flex: 1,
        marginRight: 8,
    },
    unreadBadge: {
        backgroundColor: '#10B981',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
    },
    unreadText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    emptySubText: {
        color: '#94A3B8',
        fontSize: 14,
        textAlign: 'center',
    },
});
