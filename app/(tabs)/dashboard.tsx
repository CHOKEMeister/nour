import React, { useState } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';
import { useData } from '../../context/DataContext';
import NextPrayerCard from '../../components/native/NextPrayerCard';
import PrayerTracker from '../../components/native/PrayerTracker';
import HadithOfTheDay from '../../components/native/HadithOfTheDay';
import SidebarMenu from '../../components/navigation/SidebarMenu';
import { Menu, MessageCircle, User, Compass, Hand, BookOpen, Calendar } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { partner, prayerLogs, prayerReadyStates } = useData();
  const [refreshing, setRefreshing] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const quickActions = [
    { id: 'qibla', label: 'Qibla', icon: Compass, color: '#6366F1', route: '/qibla' },
    { id: 'tasbih', label: 'Tasbih', icon: Hand, color: '#10B981', route: '/tasbih' },
    { id: 'duas', label: 'Duas', icon: BookOpen, color: '#F59E0B', route: '/(tabs)/duas' },
    { id: 'calendar', label: 'Agenda', icon: Calendar, color: '#0EA5E9', route: '/calendar' },
  ];

  // Partner Logic
  const partnerLog = partner ? prayerLogs[partner.id]?.find(l => l.date === new Date().toISOString().split('T')[0]) : null;
  const partnerCompletedCount = partnerLog ? Object.values(partnerLog.prayers).filter(Boolean).length : 0;
  const partnerReadyState = partner ? prayerReadyStates[partner.id] : null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SidebarMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.iconButton}>
          <Menu size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => router.push('/(tabs)/messages')} style={styles.iconButton}>
            <MessageCircle size={26} color="#FFFFFF" />
            <View style={styles.badge} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} style={styles.profileButton}>
            <User size={24} color="#10B981" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10B981" />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Card */}
        <LinearGradient
          colors={['#4F46E5', '#3730A3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroHeader}>
            <Text style={styles.heroDate}>🌙 {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
          </View>
          <Text style={styles.heroTitle}>Masa el Kheir,</Text>
          <Text style={styles.heroName}>{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Utilisateur'}</Text>

          {partner ? (
            <View style={styles.partnerStatusContainer}>
              <Text style={styles.heroSubtitle}>
                {partnerReadyState
                  ? `👋 ${partner.fullName} est prêt pour ${partnerReadyState} !`
                  : `${partner.fullName} a prié ${partnerCompletedCount} fois aujourd'hui.`}
              </Text>
              <TouchableOpacity style={[styles.onlineButton, partnerReadyState && styles.onlineButtonActive]}>
                <View style={[styles.onlineDot, partnerReadyState && { backgroundColor: '#FFFFFF' }]} />
                <Text style={[styles.onlineText, partnerReadyState && { color: '#FFFFFF' }]}>
                  {partnerReadyState ? 'PRÊT À PRIER' : 'EN LIGNE'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.heroSubtitle}>Apaisez votre cœur ce soir.</Text>
          )}

        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickCard}
              onPress={() => router.push(action.route as any)}
              activeOpacity={0.8}
            >
              <View style={[styles.quickIconBg, { backgroundColor: action.color }]}>
                <action.icon size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.quickLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Prayer Tracker */}
        <PrayerTracker />

        {/* Partner Prayer Tracker */}
        {partner && (
          <View style={{ marginTop: 20 }}>
            <PrayerTracker userId={partner.id} readOnly />
          </View>
        )}

        <NextPrayerCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark Background
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.1)', // Emerald with opacity
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1,
    borderColor: '#0F172A',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Space for tab bar
    gap: 24,
  },
  heroCard: {
    borderRadius: 24,
    padding: 24,
    minHeight: 180,
    position: 'relative',
    overflow: 'hidden',
  },
  heroHeader: {
    marginBottom: 8,
  },
  heroDate: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'Outfit',
    lineHeight: 34,
  },
  heroName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'Outfit',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
  },
  onlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  onlineText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  patternOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    // Add pattern logic if needed, or use image
  },
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  quickIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  partnerStatusContainer: {
    marginTop: 8,
    marginBottom: 16,
  },
  onlineButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
});