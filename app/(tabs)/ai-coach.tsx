import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Sparkles } from 'lucide-react-native';
import { useData } from '../../context/DataContext';
import { CoachMessage } from '../../types';
import { generateAIResponse } from '../../lib/ai/gemini';

export default function AICoachScreen() {
    const { theme } = useData();
    const isDark = theme === 'dark';
    const scrollViewRef = useRef<ScrollView>(null);

    const [message, setMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState<CoachMessage[]>([
        { id: '1', content: "As-salamu alaykum! Je suis Nour, votre coach spirituel. Comment puis-je vous aider aujourd'hui ?", role: 'model', createdAt: new Date().toISOString() }
    ]);

    const handleSend = async () => {
        if (!message.trim()) return;

        const userMsg: CoachMessage = {
            id: Date.now().toString(),
            content: message,
            role: 'user',
            createdAt: new Date().toISOString()
        };
        const newMessages = [...messages, userMsg];

        setMessages(newMessages);
        setMessage('');
        setIsTyping(true);

        try {
            const responseText = await generateAIResponse(newMessages);
            const botMsg: CoachMessage = {
                id: (Date.now() + 1).toString(),
                content: responseText,
                role: 'model',
                createdAt: new Date().toISOString()
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error("AI Error:", error);
            const errorMsg: CoachMessage = {
                id: (Date.now() + 1).toString(),
                content: "Désolé, je rencontre des difficultés de connexion. Veuillez réessayer plus tard.",
                role: 'model',
                createdAt: new Date().toISOString()
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const suggestions = ["Rappel Fajr", "Dua du jour", "Conseil tristesse", "Mariage en Islam"];

    const bgStyle = { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' };
    const headerBorderStyle = { borderBottomColor: isDark ? '#1E293B' : '#E2E8F0' };
    const textStyle = { color: isDark ? '#FFFFFF' : '#1E293B' };
    const inputBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0', borderWidth: 1 };
    const suggestionBgStyle = { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' };
    const suggestionTextStyle = { color: isDark ? '#94A3B8' : '#64748B' };

    return (
        <SafeAreaView style={[styles.container, bgStyle]} edges={['top']}>
            {/* Header */}
            <View style={[styles.header, headerBorderStyle]}>
                <View style={styles.headerLeft}>
                    <View style={styles.botAvatar}>
                        <Sparkles size={20} color="#FFFFFF" />
                    </View>
                    <View>
                        <Text style={[styles.headerTitle, textStyle]}>Nour AI</Text>
                        <Text style={styles.headerStatus}>En ligne</Text>
                    </View>
                </View>
            </View>

            {/* Chat Area */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.chatArea}
                contentContainerStyle={styles.chatContent}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
                {messages.map((msg) => (
                    <View key={msg.id} style={[
                        styles.messageBubble,
                        msg.role === 'user' ? styles.userBubble : [styles.botBubble, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderWidth: isDark ? 0 : 1, borderColor: '#E2E8F0' }]
                    ]}>
                        <Text style={[
                            styles.messageText,
                            msg.role === 'user' ? styles.userText : [styles.botText, { color: isDark ? '#E2E8F0' : '#1E293B' }]
                        ]}>{msg.content}</Text>
                    </View>
                ))}

                {isTyping && (
                    <View style={[styles.messageBubble, styles.botBubble, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', width: 60, alignItems: 'center' }]}>
                        <ActivityIndicator size="small" color="#10B981" />
                    </View>
                )}
            </ScrollView>

            {/* Input Area */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={100}
                style={[styles.inputWrapper, bgStyle, { borderTopColor: isDark ? '#1E293B' : '#E2E8F0' }]}
            >
                {/* Suggestions */}
                <View style={styles.suggestionsContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {suggestions.map((s, i) => (
                            <TouchableOpacity
                                key={i}
                                style={[styles.suggestionChip, suggestionBgStyle]}
                                onPress={() => setMessage(s)}
                            >
                                <Text style={[styles.suggestionText, suggestionTextStyle]}>{s}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <View style={[styles.inputContainer, inputBgStyle]}>
                    <TextInput
                        style={[styles.input, { color: isDark ? '#FFFFFF' : '#1E293B' }]}
                        placeholder="Discutez avec votre coach..."
                        placeholderTextColor={isDark ? "#94A3B8" : "#94A3B8"}
                        value={message}
                        onChangeText={setMessage}
                        onSubmitEditing={handleSend}
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                        <Send size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderBottomWidth: 1,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    botAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: 'Outfit',
    },
    headerStatus: {
        fontSize: 12,
        color: '#10B981',
    },
    chatArea: {
        flex: 1,
    },
    chatContent: {
        padding: 20,
        gap: 20,
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 16,
        borderRadius: 20,
    },
    botBubble: {
        alignSelf: 'flex-start',
        borderBottomLeftRadius: 4,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: '#10B981',
        borderBottomRightRadius: 4,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 22,
        fontFamily: 'Plus Jakarta Sans',
    },
    botText: {
        // Dynamic
    },
    userText: {
        color: '#FFFFFF',
    },
    inputWrapper: {
        padding: 20,
        borderTopWidth: 1,
    },
    suggestionsContainer: {
        marginBottom: 16,
    },
    suggestionChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 100,
        marginRight: 8,
        borderWidth: 1,
    },
    suggestionText: {
        fontSize: 12,
        fontWeight: '600',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 24,
        padding: 8,
        paddingLeft: 20,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: 40,
    },
    sendButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
