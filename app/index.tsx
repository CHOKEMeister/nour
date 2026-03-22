import React from 'react';
import { Redirect } from 'expo-router';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { useData } from '../context/DataContext';
import { darkTheme, fontSize, fontWeight, spacing } from '../constants/theme';

export default function Index() {
    const { session, loading } = useAuthStore();
    const { appMode, isLoadingData } = useData();

    if (loading || isLoadingData) {
        return (
            <View style={styles.container}>
                <Text style={styles.logo}>🕌</Text>
                <Text style={styles.appName}>Nour</Text>
                <ActivityIndicator size="large" color="#10B981" style={styles.spinner} />
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    if (session) {
        if (!appMode) {
            return <Redirect href="/mode-selection" />;
        }
        return <Redirect href="/(tabs)/dashboard" />;
    }

    return <Redirect href="/(auth)/login" />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: darkTheme.background,
    },
    logo: {
        fontSize: 64,
        marginBottom: spacing.lg,
    },
    appName: {
        fontSize: fontSize['3xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.primary,
        marginBottom: spacing['3xl'],
    },
    spinner: {
        marginBottom: spacing.lg,
    },
    loadingText: {
        fontSize: fontSize.md,
        color: darkTheme.textMuted,
    },
});
