import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions } from 'react-native';
import { Bell, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface NotificationToastProps {
    message: string;
    visible: boolean;
    onDismiss: () => void;
    onAction?: () => void;
    actionText?: string;
    duration?: number;
}

export default function NotificationToast({
    message,
    visible,
    onDismiss,
    onAction,
    actionText = 'Voir',
    duration = 5000
}: NotificationToastProps) {
    const [slideAnim] = useState(new Animated.Value(-100));

    useEffect(() => {
        if (visible) {
            // Slide in
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
                tension: 50,
                friction: 7
            }).start();

            // Auto dismiss
            const timer = setTimeout(() => {
                onDismiss();
            }, duration);

            return () => clearTimeout(timer);
        } else {
            // Slide out
            Animated.timing(slideAnim, {
                toValue: -100,
                duration: 200,
                useNativeDriver: true
            }).start();
        }
    }, [visible]);

    if (!visible) return null;

    return (
        <Animated.View
            style={[
                styles.container,
                { transform: [{ translateY: slideAnim }] }
            ]}
        >
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Bell size={20} color="#10B981" />
                </View>
                <Text style={styles.message}>{message}</Text>
                <View style={styles.actions}>
                    {onAction && (
                        <TouchableOpacity onPress={onAction} style={styles.actionButton}>
                            <Text style={styles.actionText}>{actionText}</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={onDismiss} style={styles.closeButton}>
                        <X size={18} color="#64748B" />
                    </TouchableOpacity>
                </View>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 60,
        left: 16,
        right: 16,
        zIndex: 1000,
        backgroundColor: '#1E293B',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    message: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#F1F5F9',
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#10B981',
        borderRadius: 8,
    },
    actionText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    closeButton: {
        padding: 6,
    },
});
