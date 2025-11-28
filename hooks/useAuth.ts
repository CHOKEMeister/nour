import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useRouter, useSegments } from 'expo-router';

export function useAuth() {
    const { session, loading, initialized, initialize } = useAuthStore();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (!initialized) {
            initialize();
        }
    }, [initialized, initialize]);

    useEffect(() => {
        if (loading || !initialized) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (!session && !inAuthGroup) {
            // Redirect to login if not authenticated
            router.replace('/(auth)/login');
        } else if (session && inAuthGroup) {
            // Redirect to dashboard if authenticated
            router.replace('/(tabs)/dashboard');
        }
    }, [session, loading, initialized, segments]);

    return { session, loading, initialized };
}
