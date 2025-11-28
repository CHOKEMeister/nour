import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useData } from '../context/DataContext';

export default function TasbihScreen() {
    const router = useRouter();
    const { incrementTasbih, getTasbihCountForDate, currentUser } = useData();
    const [count, setCount] = useState(0);
    const [target, setTarget] = useState(33);

    const handleTap = () => {
        setCount(c => c + 1);
        incrementTasbih();
        Vibration.vibrate(10);

        if ((count + 1) % target === 0) {
            Vibration.vibrate([0, 50, 50, 50]);
        }
    };

    const handleReset = () => {
        setCount(0);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Tasbih Digital</Text>
                <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
                    <Text style={styles.resetIcon}>↺</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.counterContainer}>
                    <View style={styles.ring}>
                        <Text style={styles.countText}>{count}</Text>
                        <Text style={styles.targetText}>/ {target}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.tapArea}
                    onPress={handleTap}
                    activeOpacity={0.8}
                >
                    <View style={styles.tapInner}>
                        <Text style={styles.tapText}>Appuyer</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Aujourd'hui</Text>
                        <Text style={styles.statValue}>
                            {getTasbihCountForDate(currentUser.id, new Date().toISOString().split('T')[0]) + count}
                        </Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Total</Text>
                        <Text style={styles.statValue}>1,243</Text>
                    </View>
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
    resetButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    resetIcon: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#64748B',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        paddingBottom: 40,
    },
    counterContainer: {
        marginTop: 40,
    },
    ring: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        borderColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    countText: {
        fontSize: 64,
        fontWeight: '800',
        color: '#1E293B',
        fontVariant: ['tabular-nums'],
    },
    targetText: {
        fontSize: 16,
        color: '#94A3B8',
        fontWeight: '600',
        marginTop: 4,
    },
    tapArea: {
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: '#ECFDF5',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#10B981',
    },
    tapInner: {
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: '#10B981',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    tapText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 20,
        width: '100%',
        justifyContent: 'space-around',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
    },
    statItem: {
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1E293B',
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: '#E2E8F0',
    },
});
