import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../context/DataContext';

export default function QiblaScreen() {
    const router = useRouter();
    const { location } = useData();
    const [heading, setHeading] = useState(0);

    // Mock compass animation
    const spinValue = new Animated.Value(0);

    useEffect(() => {
        // Mock rotation for demo
        Animated.loop(
            Animated.sequence([
                Animated.timing(spinValue, { toValue: 1, duration: 3000, useNativeDriver: true }),
                Animated.timing(spinValue, { toValue: 0, duration: 3000, useNativeDriver: true })
            ])
        ).start();
    }, []);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '10deg']
    });

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Qibla</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                <View style={styles.compassContainer}>
                    <Animated.View style={[styles.compass, { transform: [{ rotate: spin }] }]}>
                        <View style={styles.compassInner}>
                            <Text style={styles.kaabaIcon}>🕋</Text>
                            <View style={styles.needle} />
                        </View>
                    </Animated.View>
                </View>

                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Direction de la Mecque</Text>
                    <Text style={styles.infoValue}>119° Sud-Est</Text>
                    <Text style={styles.locationText}>Depuis {location?.city || 'Paris'}, {location?.country || 'France'}</Text>
                </View>
            </View>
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
        justifyContent: 'space-between',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    backIcon: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    compassContainer: {
        marginBottom: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    compass: {
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#FFFFFF',
        borderWidth: 8,
        borderColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    compassInner: {
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: '#F0FDF4',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    kaabaIcon: {
        fontSize: 64,
    },
    needle: {
        position: 'absolute',
        top: 20,
        width: 4,
        height: 40,
        backgroundColor: '#EF4444',
        borderRadius: 2,
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 24,
        width: '100%',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
    },
    infoTitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    infoValue: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 8,
    },
    locationText: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '500',
    },
});
