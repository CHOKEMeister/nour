import React from 'react';
import { Redirect } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { useData } from '../context/DataContext';

export default function Index() {
    const { session, loading } = useAuthStore();
    const { appMode, isLoadingData } = useData();

    if (loading || isLoadingData) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#10B981" />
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
        backgroundColor: '#F8FAFC',
    },
});
