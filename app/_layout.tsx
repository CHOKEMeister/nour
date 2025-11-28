import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { DataProvider, useData } from '../context/DataContext';
import { useAuthStore } from '../stores/authStore';
import { useEffect, useState } from 'react';
import NotificationToast from '../components/native/NotificationToast';

function AppContent() {
  const { notificationsEnabled, prayerReadyStates, currentUser } = useData();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Listen for partner ready state changes (which are updated via Realtime)
  useEffect(() => {
    if (currentUser.partnerId && prayerReadyStates[currentUser.partnerId]) {
      const prayer = prayerReadyStates[currentUser.partnerId];
      setToastMessage(`👋 Votre partenaire est prêt pour ${prayer} !`);
      setToastVisible(true);
    }
  }, [prayerReadyStates, currentUser.partnerId]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
      <NotificationToast
        visible={toastVisible}
        message={toastMessage}
        onDismiss={() => setToastVisible(false)}
        actionText="Rejoindre"
        onAction={() => setToastVisible(false)}
      />
    </>
  );
}

export default function RootLayout() {
  const initialize = useAuthStore(state => state.initialize);

  useEffect(() => {
    initialize();
  }, []);

  return (
    <ErrorBoundary>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </ErrorBoundary>
  );
}