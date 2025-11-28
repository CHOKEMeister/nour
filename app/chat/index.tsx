import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../../context/DataContext';

interface Message {
    id: string;
    senderId: string;
    content: string;
    type: 'text' | 'verse' | 'dua';
    timestamp: number;
}

const MOCK_MESSAGES: Message[] = [
    {
        id: '1',
        senderId: 'partner',
        content: 'As-salamu alaykum! Comment vas-tu aujourd\'hui?',
        type: 'text',
        timestamp: Date.now() - 3600000,
    },
    {
        id: '2',
        senderId: 'me',
        content: 'Wa alaykumu s-salam! Alhamdulillah, je vais bien. Et toi?',
        type: 'text',
        timestamp: Date.now() - 3500000,
    },
    {
        id: '3',
        senderId: 'partner',
        content: 'Alhamdulillah! J\'ai terminé ma lecture du Coran ce matin 📖',
        type: 'text',
        timestamp: Date.now() - 3400000,
    },
];

export default function ChatScreen() {
    const router = useRouter();
    const flatListRef = useRef<FlatList>(null);
    const { currentUser, partner, messages, sendMessage: sendContextMessage, theme } = useData();
    const isDark = theme === 'dark';

    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false); // Mock typing state for now

    useEffect(() => {
        // Scroll to end on mount and when messages change
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
    }, [messages]);

    const handleSendMessage = () => {
        if (!input.trim()) return;

        sendContextMessage({
            content: input.trim(),
            type: 'text'
        });

        setInput('');
    };

    const renderMessage = ({ item }: { item: any }) => {
        const isMe = item.senderId === currentUser.id;

        return (
            <View style={[styles.messageBubble, isMe ? styles.myMessage : styles.partnerMessage]}>
                {!isMe && (
                    <View style={styles.partnerAvatar}>
                        <Text style={styles.partnerAvatarText}>
                            {partner?.fullName?.[0] || 'P'}
                        </Text>
                    </View>
                )}
                <View style={[
                    styles.messageContent,
                    isMe ? styles.myMessageContent : [styles.partnerMessageContent, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]
                ]}>
                    <Text style={[
                        styles.messageText,
                        isMe ? styles.myMessageText : [styles.partnerMessageText, { color: isDark ? '#E2E8F0' : '#1E293B' }]
                    ]}>
                        {item.content}
                    </Text>
                    <Text style={[
                        styles.messageTime,
                        isMe ? styles.myMessageTime : [styles.partnerMessageTime, { color: isDark ? '#94A3B8' : '#94A3B8' }]
                    ]}>
                        {new Date(item.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                </View>
            </View>
        );
    };

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const headerStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderBottomColor: isDark ? '#334155' : '#E2E8F0' };
    const textStyle = { color: isDark ? '#FFFFFF' : '#1E293B' };
    const subTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };
    const inputContainerStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderTopColor: isDark ? '#334155' : '#E2E8F0' };
    const inputStyle = { backgroundColor: isDark ? '#334155' : '#F1F5F9', color: isDark ? '#FFFFFF' : '#1E293B' };
    const quickActionStyle = { backgroundColor: isDark ? '#334155' : '#FFFFFF', borderColor: isDark ? '#475569' : '#E2E8F0' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, headerStyle]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View style={styles.partnerHeaderAvatar}>
                    <Text style={styles.partnerHeaderAvatarText}>
                        {partner?.fullName?.[0] || 'P'}
                    </Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={[styles.headerTitle, textStyle]}>{partner?.fullName || 'Partenaire'}</Text>
                    <Text style={styles.headerStatus}>🟢 En ligne</Text>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                    <Text style={[styles.moreIcon, subTextStyle]}>⋮</Text>
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                style={styles.content}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                {/* Messages */}
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    keyExtractor={item => item.id}
                    renderItem={renderMessage}
                    contentContainerStyle={styles.messagesContainer}
                    showsVerticalScrollIndicator={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                />

                {/* Typing Indicator */}
                {isTyping && (
                    <View style={styles.typingContainer}>
                        <View style={styles.partnerAvatar}>
                            <Text style={styles.partnerAvatarText}>
                                {partner?.fullName?.[0] || 'P'}
                            </Text>
                        </View>
                        <View style={[styles.typingBubble, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
                            <View style={styles.typingDots}>
                                <View style={styles.dot} />
                                <View style={styles.dot} />
                                <View style={styles.dot} />
                            </View>
                        </View>
                    </View>
                )}

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                    <TouchableOpacity style={[styles.quickActionButton, quickActionStyle]}>
                        <Text style={styles.quickActionIcon}>📖</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.quickActionButton, quickActionStyle]}>
                        <Text style={styles.quickActionIcon}>🤲</Text>
                    </TouchableOpacity>
                </View>

                {/* Input */}
                <View style={[styles.inputContainer, inputContainerStyle]}>
                    <TextInput
                        style={[styles.input, inputStyle]}
                        placeholder="Écrivez un message..."
                        placeholderTextColor="#94A3B8"
                        value={input}
                        onChangeText={setInput}
                        multiline
                        maxLength={500}
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, !input.trim() && styles.sendButtonDisabled]}
                        onPress={handleSendMessage}
                        disabled={!input.trim()}
                    >
                        <Text style={styles.sendIcon}>↑</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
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
        padding: 16,
        borderBottomWidth: 1,
    },
    backButton: {
        marginRight: 12,
    },
    backIcon: {
        fontSize: 28,
        color: '#10B981',
    },
    partnerHeaderAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    partnerHeaderAvatarText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerStatus: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    moreButton: {
        padding: 8,
    },
    moreIcon: {
        fontSize: 24,
    },
    content: {
        flex: 1,
    },
    messagesContainer: {
        padding: 16,
        paddingBottom: 8,
    },
    messageBubble: {
        flexDirection: 'row',
        marginBottom: 16,
        maxWidth: '80%',
    },
    myMessage: {
        alignSelf: 'flex-end',
        flexDirection: 'row-reverse',
    },
    partnerMessage: {
        alignSelf: 'flex-start',
    },
    partnerAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    partnerAvatarText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    messageContent: {
        flex: 1,
        borderRadius: 16,
        padding: 12,
    },
    myMessageContent: {
        backgroundColor: '#10B981',
        borderTopRightRadius: 4,
    },
    partnerMessageContent: {
        borderTopLeftRadius: 4,
        borderWidth: 1,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 4,
    },
    myMessageText: {
        color: '#FFFFFF',
    },
    partnerMessageText: {
        // Dynamic
    },
    messageTime: {
        fontSize: 11,
    },
    myMessageTime: {
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'right',
    },
    partnerMessageTime: {
        // Dynamic
    },
    typingContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    typingBubble: {
        borderRadius: 16,
        borderTopLeftRadius: 4,
        padding: 12,
        borderWidth: 1,
    },
    typingDots: {
        flexDirection: 'row',
        gap: 4,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#94A3B8',
    },
    quickActions: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 8,
        marginBottom: 8,
    },
    quickActionButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
    },
    quickActionIcon: {
        fontSize: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        borderTopWidth: 1,
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        maxHeight: 100,
        marginRight: 8,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        backgroundColor: '#CBD5E1',
    },
    sendIcon: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});
