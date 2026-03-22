import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';
import { useData } from '../../context/DataContext';
import NextPrayerCard from '../../components/native/NextPrayerCard';
import PrayerTracker from '../../components/native/PrayerTracker';
import HadithOfTheDay from '../../components/native/HadithOfTheDay';
import SidebarMenu from '../../components/navigation/SidebarMenu';
import { Menu, MessageCircle, User, Compass, Hand, BookOpen, Calendar, PenLine, Flame } from 'lucide-react-native';
import PrayerTimesDashboard from '../../components/native/PrayerTimesDashboard';
import RamadanBanner from '../../components/RamadanBanner';
import StreakCelebration from '../../components/StreakCelebration';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../../constants/theme';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { partner, prayerLogs, prayerReadyStates, isPartnerOnline, togglePrayerReady, streaks, currentUser } = useData();
  const [refreshing, setRefreshing] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [showStreakCelebration, setShowStreakCelebration] = useState(false);
  const [celebrationShown, setCelebrationShown] = useState(false);

  // Streak logic
  const streak = streaks[currentUser.id] || { currentDays: 0, bestDays: 0 };
  const milestones = [3, 7, 14, 30, 40, 100, 365];
  const isMilestone = milestones.includes(streak.currentDays);

  // Auto-show celebration on milestone (once per session)
  useEffect(() => {
    if (isMilestone && streak.currentDays > 0 && !celebrationShown) {
      const timer = setTimeout(() => {
        setShowStreakCelebration(true);
        setCelebrationShown(true);
      }, 1500); // Delay pour laisser le dashboard charger
      return () => clearTimeout(timer);
    }
  }, [isMilestone, streak.currentDays, celebrationShown]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const quickActions = [
    { id: 'qibla', label: 'Qibla', icon: Compass, color: '#6366F1', route: '/qibla' },
    { id: 'tasbih', label: 'Tasbih', icon: Hand, color: '#10B981', route: '/tasbih' },
    { id: 'duas', label: 'Duas', icon: BookOpen, color: '#F59E0B', route: '/(tabs)/duas' },
    { id: 'journal', label: 'Journal', icon: PenLine, color: '#EC4899', route: '/(tabs)/journal' },
  ];

  const moreActions = [
    { id: 'calendar', label: 'Calendrier', emoji: '📅', color: '#0EA5E9', route: '/(tabs)/calendar' },
    { id: 'mosques', label: 'Mosquées', emoji: '🕌', color: '#10B981', route: '/(tabs)/mosques' },
    { id: 'fasting', label: 'Jeûne', emoji: '🌙', color: '#8B5CF6', route: '/(tabs)/fasting' },
    { id: 'duo', label: 'Mode Duo', emoji: '💑', color: '#EC4899', route: '/(tabs)/duo-dashboard' },
    { id: 'guide', label: 'Guide', emoji: '📚', color: '#F59E0B', route: '/(tabs)/convert-guide' },
    { id: 'progression', label: 'Stats', emoji: '📊', color: '#6366F1', route: '/(tabs)/progression' },
    { id: 'badges', label: 'Badges', emoji: '🏆', color: '#D97706', route: '/learn/badges' },
    { id: 'report', label: 'Bilan', emoji: '📈', color: '#0EA5E9', route: '/insights/weekly-report' },
    { id: 'adhkar', label: 'Adhkar', emoji: '☀️', color: '#F97316', route: '/learn/adhkar' },
    { id: 'duas-occ', label: 'Duas', emoji: '🤲', color: '#EC4899', route: '/learn/duas-occasions' },
    { id: 'calendar', label: 'Calendrier', emoji: '📅', color: '#6366F1', route: '/learn/islamic-calendar' },
    { id: 'seerah', label: 'Seerah', emoji: '📜', color: '#D97706', route: '/learn/seerah' },
    { id: 'wisdom', label: 'Sagesse', emoji: '☀️', color: '#F97316', route: '/learn/daily-wisdom' },
  ];

  // Partner Logic
  const today = new Date().toISOString().split('T')[0];
  const partnerLog = partner ? prayerLogs[partner.id]?.find(l => l.date === today) : null;
  const partnerCompletedCount = partnerLog ? Object.values(partnerLog.prayers).filter(Boolean).length : 0;
  const partnerReadyState = partner ? prayerReadyStates[partner.id] : null;

  // User prayer completion
  const userLog = prayerLogs[currentUser.id]?.find(l => l.date === today);
  const userPrayersCompleted = userLog ? Object.values(userLog.prayers).filter(Boolean).length : 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SidebarMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.iconButton}>
          <Menu size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Nour</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => router.push('/(tabs)/messages')} style={styles.iconButton}>
            <MessageCircle size={24} color="#FFFFFF" />
            <View style={styles.badge} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} style={styles.profileButton}>
            <User size={22} color="#10B981" />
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
        {/* Salutation */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>
            As-salamu alaykum{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ''} 👋
          </Text>
          <Text style={styles.greetingSub}>
            {userPrayersCompleted === 5
              ? 'MashaAllah, toutes les prières sont faites ! ✨'
              : `${userPrayersCompleted}/5 prières aujourd'hui`}
          </Text>
        </View>

        {/* Streak Badge */}
        {streak.currentDays > 0 && (
          <TouchableOpacity
            style={styles.streakBadge}
            onPress={() => setShowStreakCelebration(true)}
            activeOpacity={0.8}
          >
            <Flame size={20} color="#F59E0B" />
            <Text style={styles.streakText}>
              {streak.currentDays} jour{streak.currentDays > 1 ? 's' : ''} de suite
            </Text>
            {isMilestone && <Text style={styles.streakMilestone}>🎉</Text>}
          </TouchableOpacity>
        )}

        {/* Ramadan Banner */}
        <RamadanBanner />

        {/* Prayer Times Dashboard */}
        <PrayerTimesDashboard />

        {/* Partner Status Card */}
        {partner && (
          <View style={styles.partnerCard}>
            <View style={styles.partnerHeader}>
              <View style={styles.partnerInfo}>
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{partner.fullName?.charAt(0) || 'P'}</Text>
                </View>
                <View>
                  <Text style={styles.partnerName}>{partner.fullName}</Text>
                  <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: isPartnerOnline ? '#10B981' : '#64748B' }]} />
                    <Text style={styles.statusText}>{isPartnerOnline ? 'En ligne' : 'Hors ligne'}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.readyButton,
                  prayerReadyStates[user?.id || ''] ? styles.readyButtonActive : {}
                ]}
                onPress={() => togglePrayerReady('Fajr')}
              >
                <Hand size={18} color="#FFFFFF" />
                <Text style={styles.readyButtonText}>
                  {prayerReadyStates[user?.id || ''] ? 'Prêt !' : 'Prier ?'}
                </Text>
              </TouchableOpacity>
            </View>

            {partnerReadyState && (
              <View style={styles.partnerReadyBadge}>
                <Text style={styles.partnerReadyText}>
                  👋 {partner.fullName} est prêt(e) pour {partnerReadyState} !
                </Text>
              </View>
            )}
          </View>
        )}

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
                <action.icon size={22} color="#FFFFFF" />
              </View>
              <Text style={styles.quickLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Prayer Tracker */}
        <PrayerTracker />

        {/* Partner Prayer Tracker */}
        {partner && (
          <View style={{ marginTop: spacing.xl }}>
            <PrayerTracker userId={partner.id} readOnly />
          </View>
        )}

        {/* Découvrir Plus */}
        <View style={styles.discoverSection}>
          <Text style={styles.sectionTitle}>🌟 Découvrir Plus</Text>
          <View style={styles.discoverGrid}>
            {moreActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.discoverCard}
                onPress={() => router.push(action.route as any)}
                activeOpacity={0.8}
              >
                <View style={[styles.discoverIconBg, { backgroundColor: action.color }]}>
                  <Text style={styles.discoverEmoji}>{action.emoji}</Text>
                </View>
                <Text style={styles.discoverLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Hadith du jour */}
        <HadithOfTheDay />

        {/* Bottom spacing for tab bar */}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Streak Celebration Modal */}
      <StreakCelebration
        visible={showStreakCelebration}
        streakCount={streak.currentDays}
        onClose={() => setShowStreakCelebration(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: darkTheme.primary,
    letterSpacing: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconButton: {
    padding: spacing.xs,
  },
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: darkTheme.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: darkTheme.primaryBorder,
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
    borderColor: darkTheme.background,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: 100,
    gap: spacing.lg,
  },

  // Greeting
  greetingSection: {
    marginBottom: spacing.xs,
  },
  greeting: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: darkTheme.text,
    marginBottom: spacing.xs,
  },
  greetingSub: {
    fontSize: fontSize.md,
    color: darkTheme.textMuted,
  },

  // Streak
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
  },
  streakText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: '#F59E0B',
  },
  streakMilestone: {
    fontSize: 16,
  },

  // Quick actions
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  quickCard: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    padding: spacing.lg,
    borderRadius: radius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  quickIconBg: {
    width: 46,
    height: 46,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quickLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: darkTheme.textSecondary,
  },

  // Partner
  partnerCard: {
    backgroundColor: darkTheme.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  partnerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  partnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  partnerName: {
    color: darkTheme.text,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    marginBottom: 2,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    color: darkTheme.textMuted,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  readyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  readyButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  readyButtonText: {
    color: '#FFFFFF',
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
  partnerReadyBadge: {
    backgroundColor: darkTheme.primaryBg,
    padding: spacing.md,
    borderRadius: radius.lg,
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: darkTheme.primaryBorder,
  },
  partnerReadyText: {
    color: darkTheme.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    textAlign: 'center',
  },

  // Discover
  discoverSection: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: darkTheme.text,
    marginBottom: spacing.lg,
  },
  discoverGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  discoverCard: {
    width: '47%',
    backgroundColor: darkTheme.surface,
    padding: spacing.lg,
    borderRadius: radius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  discoverIconBg: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  discoverEmoji: {
    fontSize: 26,
  },
  discoverLabel: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: darkTheme.textSecondary,
  },
});