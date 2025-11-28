import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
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
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

const SUGGESTIONS = [
    'Comment améliorer ma concentration pendant la prière ?',
    'Des invocations pour le matin',
    'Conseils pour lire le Coran quotidiennement',
    'Comment gérer le stress de manière islamique ?',
];

export default function CoachScreen() {
    const router = useRouter();
    const scrollViewRef = useRef<ScrollView>(null);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'As-salamu alaykum! 🌙 Je suis Nour, votre coach spirituel. Comment puis-je vous aider aujourd\'hui dans votre cheminement spirituel?',
            timestamp: Date.now(),
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Scroll to bottom when new message
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input.trim(),
            timestamp: Date.now(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        // Simulate AI response (en production: utiliser Gemini API)
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Merci pour votre question "${userMessage.content}". En tant que coach spirituel, je vous recommande de rester constant dans vos pratiques et de toujours chercher à vous améliorer. N'oubliez pas que chaque petit effort compte auprès d'Allah. 🤲\n\n(Note: L'intégration avec Gemini AI sera ajoutée pour des réponses personnalisées)`,
                timestamp: Date.now(),
            };
            setMessages(prev => [...prev, aiResponse]);
            setLoading(false);
        }, 1500);
    };

    const handleSuggestion = (suggestion: string) => {
        setInput(suggestion);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>Coach Spirituel</Text>
                    <Text style={styles.headerStatus}>🟢 Nour • En ligne</Text>
                </View>
            </View>

            <KeyboardAvoidingView
                style={styles.content}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                {/* Messages */}
                <ScrollView
                    ref={scrollViewRef}
                    contentContainerStyle={styles.messagesContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {messages.map(message => (
                        <View
                            key={message.id}
                            style={[
                                styles.messageBubble,
                                message.role === 'user' ? styles.userBubble : styles.assistantBubble,
                            ]}
                        >
                            {message.role === 'assistant' && (
                                <Text style={styles.assistantIcon}>🌙</Text>
                            )}
                            <View style={styles.messageContent}>
                                <Text
                                    style={[
                                        styles.messageText,
                                        message.role === 'user' ? styles.userText : styles.assistantText,
                                    ]}
                                >
                                    {message.content}
                                </Text>
                            </View>
                        </View>
                    ))}

                    {loading && (
                        <View style={[styles.messageBubble, styles.assistantBubble]}>
                            <Text style={styles.assistantIcon}>🌙</Text>
                            <View style={styles.loadingDots}>
                                <View style={styles.dot} />
                                <View style={styles.dot} />
                                <View style={styles.dot} />
                            </View>
                        </View>
                    )}

                    {/* Suggestions */}
                    {messages.length === 1 && (
                        <View style={styles.suggestionsContainer}>
                            <Text style={styles.suggestionsTitle}>Suggestions :</Text>
                            {SUGGESTIONS.map((suggestion, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.suggestionButton}
                                    onPress={() => handleSuggestion(suggestion)}
                                >
                                    <Text style={styles.suggestionText}>{suggestion}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </ScrollView>

                {/* Input */}
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Posez votre question..."
                        placeholderTextColor="#94A3B8"
                        value={input}
                        onChangeText={setInput}
                        multiline
                        maxLength={500}
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, (!input.trim() || loading) && styles.sendButtonDisabled]}
                        onPress={sendMessage}
                        disabled={!input.trim() || loading}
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
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    backButton: {
        marginRight: 12,
    },
    backIcon: {
        fontSize: 28,
        color: '#10B981',
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    headerStatus: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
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
        maxWidth: '85%',
    },
    userBubble: {
        alignSelf: 'flex-end',
        flexDirection: 'row-reverse',
    },
    assistantBubble: {
        alignSelf: 'flex-start',
    },
    assistantIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    messageContent: {
        flex: 1,
    },
    userText: {
        backgroundColor: '#10B981',
        color: '#FFFFFF',
        padding: 12,
        borderRadius: 16,
        borderTopRightRadius: 4,
        fontSize: 15,
        lineHeight: 22,
    },
    assistantText: {
        backgroundColor: '#FFFFFF',
        color: '#1E293B',
        padding: 12,
        borderRadius: 16,
        borderTopLeftRadius: 4,
        fontSize: 15,
        lineHeight: 22,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    messageText: {},
    loadingDots: {
        flexDirection: 'row',
        gap: 4,
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#94A3B8',
    },
    suggestionsContainer: {
        marginTop: 16,
    },
    suggestionsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 12,
    },
    suggestionButton: {
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    suggestionText: {
        fontSize: 14,
        color: '#475569',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1E293B',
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
