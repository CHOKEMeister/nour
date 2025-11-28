import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Star, Trophy, Target, Map, Lock } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ProgressionScreen() {
  const router = useRouter();
  const [xp, setXp] = useState(1250);
  const [level, setLevel] = useState(5);

  // Mock Mandala animation
  const spinValue = new Animated.Value(0);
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
    { id: 1, title: "Vallée de l'Intention", status: "completed", icon: "🌱" },
    { id: 2, title: "Montagne de la Foi", status: "current", icon: "⛰️" },
    { id: 3, title: "Océan du Savoir", status: "locked", icon: "🌊" },
    { id: 4, title: "Ciel de la Sagesse", status: "locked", icon: "✨" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dojo Spirituel</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Avatar Mandala Section */}
        <View style={styles.avatarSection}>
          <View style={styles.mandalaContainer}>
            <Animated.View style={[styles.mandalaRing, { transform: [{ rotate: spin }] }]}>
              <View style={styles.mandalaInner} />
            </Animated.View>
            <View style={styles.avatarCenter}>
              <Text style={styles.avatarLevel}>{level}</Text>
              <Text style={styles.avatarLabel}>NIVEAU</Text>
            </View>
          </View>
          <Text style={styles.xpText}>{xp} XP / 2000 XP</Text>
          <View style={styles.xpBar}>
            <View style={[styles.xpFill, { width: '62%' }]} />
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FEF3C7' }]}>
              <Trophy size={20} color="#D97706" />
            </View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#DCFCE7' }]}>
              <Target size={20} color="#166534" />
            </View>
            <Text style={styles.statValue}>45</Text>
            <Text style={styles.statLabel}>Jours</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#DBEAFE' }]}>
              <Star size={20} color="#1E40AF" />
            </View>
            <Text style={styles.statValue}>Top 5%</Text>
            <Text style={styles.statLabel}>Rang</Text>
          </View>
        </View>

        {/* Quest Map */}
        <Text style={styles.sectionTitle}>Votre Voyage</Text>
        <View style={styles.questMap}>
          <View style={styles.mapLine} />
          {quests.map((quest, index) => (
            <View key={quest.id} style={styles.questItem}>
              <View style={[
                styles.questNode,
                quest.status === 'completed' && styles.nodeCompleted,
                quest.status === 'current' && styles.nodeCurrent,
                quest.status === 'locked' && styles.nodeLocked
              ]}>
                {quest.status === 'locked' ? (
                  <Lock size={16} color="#94A3B8" />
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
                  {quest.status === 'completed' ? 'Complété' :
                    quest.status === 'current' ? 'En cours' : 'Verrouillé'}
                </Text>
              </View>
              {quest.status === 'current' && (
                <TouchableOpacity style={styles.playButton}>
                  <Text style={styles.playButtonText}>Continuer</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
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
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    fontFamily: 'Outfit',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mandalaContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  mandalaRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#10B981',
    borderStyle: 'dashed',
    position: 'absolute',
  },
  mandalaInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#DCFCE7',
    position: 'absolute',
    top: 18,
    left: 18,
  },
  avatarCenter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  avatarLevel: {
    fontSize: 48,
    fontWeight: '800',
    color: '#10B981',
    fontFamily: 'Outfit',
  },
  avatarLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
  },
  xpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 8,
  },
  xpBar: {
    width: '80%',
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
    fontFamily: 'Outfit',
  },
  questMap: {
    position: 'relative',
    paddingLeft: 20,
  },
  mapLine: {
    position: 'absolute',
    left: 44,
    top: 24,
    bottom: 24,
    width: 2,
    backgroundColor: '#E2E8F0',
  },
  questItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    gap: 16,
  },
  questNode: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    zIndex: 1,
  },
  nodeCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  nodeCurrent: {
    backgroundColor: '#FFFFFF',
    borderColor: '#F59E0B',
    borderWidth: 3,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  nodeLocked: {
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  questIcon: {
    fontSize: 20,
  },
  questInfo: {
    flex: 1,
  },
  questTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  textLocked: {
    color: '#94A3B8',
  },
  questStatus: {
    fontSize: 12,
    color: '#64748B',
  },
  playButton: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
});
