import React, { useEffect, useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Star, Trophy, Target, Lock } from 'lucide-react-native';
import { useData } from '../../context/DataContext';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw, shadows } from '../../constants/theme';
import { useAnimatedMount } from '../../lib/utils/animations';

const { width } = Dimensions.get('window');

export default function ProgressionScreen() {
  const router = useRouter();
  const { currentUser, getStreak, quranCompletion, journalEntries } = useData();
  const streak = getStreak(currentUser.id);
  const quranPercent = Math.round(quranCompletion(currentUser.id));

  const headerAnim = useAnimatedMount(500, 0, 20);

  // Dynamic XP based on real data
  const baseXp = streak.currentDays * 50 + quranPercent * 20 + journalEntries.length * 30;
  const level = Math.floor(baseXp / 500) + 1;
  const xpInLevel = baseXp % 500;
  const xpProgress = Math.min(100, (xpInLevel / 500) * 100);

  // Mandala animation
  const spinValue = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const quests = [
    { id: 1, title: "Vallée de l'Intention", status: streak.currentDays >= 1 ? "completed" : "current", icon: "🌱" },
    { id: 2, title: "Montagne de la Foi", status: streak.currentDays >= 7 ? "completed" : streak.currentDays >= 1 ? "current" : "locked", icon: "⛰️" },
    { id: 3, title: "Océan du Savoir", status: streak.currentDays >= 30 ? "completed" : streak.currentDays >= 7 ? "current" : "locked", icon: "🌊" },
    { id: 4, title: "Ciel de la Sagesse", status: streak.currentDays >= 100 ? "completed" : streak.currentDays >= 30 ? "current" : "locked", icon: "✨" },
  ];

  const stats = [
    { value: level, label: 'Niveau', icon: Trophy, colors: ['#F59E0B', '#D97706'] as const },
    { value: streak.currentDays, label: 'Jours', icon: Target, colors: ['#10B981', '#059669'] as const },
    { value: `${quranPercent}%`, label: 'Quran', icon: Star, colors: ['#6366F1', '#4F46E5'] as const },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={darkTheme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🏯 Dojo Spirituel</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Avatar Mandala */}
        <Animated.View style={[styles.avatarSection, headerAnim.style]}>
          <View style={styles.mandalaContainer}>
            <Animated.View style={[styles.mandalaRing, { transform: [{ rotate: spin }] }]}>
              <View style={styles.mandalaInner} />
            </Animated.View>
            <View style={styles.avatarCenter}>
              <Text style={styles.avatarLevel}>{level}</Text>
              <Text style={styles.avatarLabel}>NIVEAU</Text>
            </View>
          </View>
          <Text style={styles.xpText}>{xpInLevel} XP / 500 XP</Text>
          <View style={styles.xpBar}>
            <View style={[styles.xpFill, { width: `${xpProgress}%` }]} />
          </View>
        </Animated.View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIconBg, { backgroundColor: `${stat.colors[0]}15` }]}>
                <stat.icon size={20} color={stat.colors[0]} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quest Map */}
        <Text style={styles.sectionTitle}>🗺️ Votre Voyage</Text>
        <View style={styles.questMap}>
          <View style={styles.mapLine} />
          {quests.map((quest) => (
            <View key={quest.id} style={styles.questItem}>
              <View style={[
                styles.questNode,
                quest.status === 'completed' && styles.nodeCompleted,
                quest.status === 'current' && styles.nodeCurrent,
                quest.status === 'locked' && styles.nodeLocked
              ]}>
                {quest.status === 'locked' ? (
                  <Lock size={16} color={darkTheme.textDim} />
                ) : (
                  <Text style={styles.questIcon}>{quest.icon}</Text>
                )}
              </View>
              <View style={styles.questInfo}>
                <Text style={[
                  styles.questTitle,
                  quest.status === 'locked' && styles.textLocked
                ]}>{quest.title}</Text>
                <Text style={styles.questStatus}>
                  {quest.status === 'completed' ? '✅ Complété' :
                    quest.status === 'current' ? '🔥 En cours' : '🔒 Verrouillé'}
                </Text>
              </View>
              {quest.status === 'current' && (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentBadgeText}>Continuer</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: darkTheme.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  headerTitle: {
    fontSize: fs.xl,
    fontWeight: fw.bold,
    color: darkTheme.text,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  mandalaContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  mandalaRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: darkTheme.primary,
    borderStyle: 'dashed',
    position: 'absolute',
  },
  mandalaInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: darkTheme.primaryBg,
    borderWidth: 1,
    borderColor: darkTheme.primaryBorder,
    position: 'absolute',
    top: 18,
    left: 18,
  },
  avatarCenter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: darkTheme.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: darkTheme.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  avatarLevel: {
    fontSize: 48,
    fontWeight: fw.extrabold,
    color: darkTheme.primary,
  },
  avatarLabel: {
    fontSize: fs.xs,
    fontWeight: fw.bold,
    color: darkTheme.textMuted,
    letterSpacing: 1,
  },
  xpText: {
    fontSize: fs.sm,
    fontWeight: fw.semibold,
    color: darkTheme.textMuted,
    marginBottom: spacing.sm,
  },
  xpBar: {
    width: '80%',
    height: 8,
    backgroundColor: darkTheme.glass,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    backgroundColor: darkTheme.primary,
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing['3xl'],
  },
  statCard: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    padding: spacing.lg,
    borderRadius: radius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  statIconBg: {
    width: 40,
    height: 40,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fs.xl,
    fontWeight: fw.bold,
    color: darkTheme.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: fs.xs,
    color: darkTheme.textMuted,
  },
  sectionTitle: {
    fontSize: fs.xl,
    fontWeight: fw.bold,
    color: darkTheme.text,
    marginBottom: spacing.xl,
  },
  questMap: {
    position: 'relative',
    paddingLeft: spacing.xl,
  },
  mapLine: {
    position: 'absolute',
    left: 44,
    top: 24,
    bottom: 24,
    width: 2,
    backgroundColor: darkTheme.border,
  },
  questItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing['2xl'],
    gap: spacing.lg,
  },
  questNode: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: darkTheme.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: darkTheme.border,
    zIndex: 1,
  },
  nodeCompleted: {
    backgroundColor: darkTheme.primary,
    borderColor: darkTheme.primary,
  },
  nodeCurrent: {
    backgroundColor: darkTheme.surface,
    borderColor: '#F59E0B',
    borderWidth: 3,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  nodeLocked: {
    backgroundColor: darkTheme.glass,
    borderColor: darkTheme.border,
  },
  questIcon: {
    fontSize: 20,
  },
  questInfo: {
    flex: 1,
  },
  questTitle: {
    fontSize: fs.base,
    fontWeight: fw.bold,
    color: darkTheme.text,
    marginBottom: 2,
  },
  textLocked: {
    color: darkTheme.textDim,
  },
  questStatus: {
    fontSize: fs.xs,
    color: darkTheme.textMuted,
  },
  currentBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  currentBadgeText: {
    color: '#FFFFFF',
    fontWeight: fw.bold,
    fontSize: fs.xs,
  },
});
