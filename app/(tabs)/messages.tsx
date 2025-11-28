import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Edit, User, Users, Heart } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const conversations = [
    {
        id: '1',
        name: 'Famille',
        message: 'Maman: N\'oubliez pas le repas de vendredi !',
        time: '10:30',
        unread: 2,
        type: 'group',
        avatar: Users,
        color: '#3B82F6'
    },
    {
        id: '2',
        name: 'Mon Époux',
        message: 'Salam, je rentre un peu plus tard ce soir.',
        time: '09:15',
        unread: 0,
        type: 'private',
        avatar: Heart,
        color: '#EC4899'
    },
    {
        id: '3',
        name: 'Groupe Mosquée',
        message: 'Imam: La prière de l\'Eid sera à 8h00.',
        time: 'Hier',
        unread: 5,
        type: 'group',
        avatar: User,
        color: '#10B981'
    },
];

export default function MessagesScreen() {
    const router = useRouter();

    const handlePress = (id: string) => {
        if (id === '2') { // Partner chat
            router.push('/chat');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Search size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Edit size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={conversations}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.conversationItem}
                        onPress={() => handlePress(item.id)}
                    >
                        <View style={[styles.avatarContainer, { backgroundColor: item.color }]}>
                            <item.avatar size={24} color="#FFFFFF" />
                        </View>
                        <View style={styles.messageContent}>
                            <View style={styles.messageHeader}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.time}>{item.time}</Text>
                            </View>
                            <View style={styles.messageFooter}>
                                <Text style={styles.lastMessage} numberOfLines={1}>
                                    {item.message}
                                </Text>
                                {item.unread > 0 && (
                                    <View style={styles.unreadBadge}>
                                        <Text style={styles.unreadText}>{item.unread}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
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
});
