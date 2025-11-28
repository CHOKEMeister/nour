import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { View } from '../ui/View';
import { Text } from '../ui/Text';

export function ProgressionDashboardMobile() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Ma Progression Spirituelle</Text>
                <Text style={styles.subtitle}>
                    Suivez votre cheminement spirituel
                </Text>

                {/* Section placeholder - à personnaliser */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>📖 Lectures Quotidiennes</Text>
                    <Text style={styles.cardText}>
                        Continuez votre routine de lecture du Coran
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🤲 Prières</Text>
                    <Text style={styles.cardText}>
                        Suivez vos prières accomplies
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>📿 Dhikr</Text>
                    <Text style={styles.cardText}>
                        Comptez vos invocations quotidiennes
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🎯 Objectifs</Text>
                    <Text style={styles.cardText}>
                        Progressez vers vos objectifs spirituels
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        marginBottom: 24,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 8,
    },
    cardText: {
        fontSize: 14,
        color: '#64748b',
    },
});
