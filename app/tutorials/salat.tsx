import React, { useState, useRef, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Check, Volume2, BookOpen, Info, Play, Image as ImageIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme, spacing, radius, fontSize as fs, fontWeight as fw } from '../../constants/theme';
import { PRAYER_POSITIONS, POST_PRAYER_DHIKR, type PrayerPosition, type Recitation } from '../../constants/prayer-recitations';
import { AnimatedPrayerStep } from '../../components/learn/AnimatedPrayerStep';

const { width } = Dimensions.get('window');

export default function SalatScreen() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [expandedRecitation, setExpandedRecitation] = useState<string | null>(null);
    const [showDhikr, setShowDhikr] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const fadeAnim = useRef(new Animated.Value(1)).current;
    const slideAnim = useRef(new Animated.Value(0)).current;

    const position = PRAYER_POSITIONS[currentStep];

    const animateTransition = (direction: 'next' | 'prev') => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: direction === 'next' ? -30 : 30, duration: 150, useNativeDriver: true }),
        ]).start(() => {
            setCurrentStep(prev => direction === 'next' ? prev + 1 : prev - 1);
            slideAnim.setValue(direction === 'next' ? 30 : -30);
            Animated.parallel([
                Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
                Animated.timing(slideAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
            ]).start();
        });
    };

    const handleNext = () => {
        if (currentStep < PRAYER_POSITIONS.length - 1) {
            animateTransition('next');
        } else {
            setShowDhikr(true);
        }
    };

    const handlePrev = () => {
        if (showDhikr) {
            setShowDhikr(false);
        } else if (currentStep > 0) {
            animateTransition('prev');
        }
    };

    const toggleRecitation = (id: string) => {
        setExpandedRecitation(prev => prev === id ? null : id);
    };

    if (showDhikr) {
        return (
            <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
                <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handlePrev} style={styles.backBtn}>
                            <ChevronLeft size={22} color={darkTheme.text} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Dhikr après la prière</Text>
                        <View style={{ width: 40 }} />
                    </View>
                    <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
                        <Text style={styles.dhikrIntro}>
                            Après le taslim, récitez ces invocations pour compléter votre prière :
                        </Text>
                        {POST_PRAYER_DHIKR.map((dhikr, index) => (
                            <View key={dhikr.id} style={styles.dhikrCard}>
                                <View style={styles.dhikrHeader}>
                                    <View style={styles.dhikrBadge}>
                                        <Text style={styles.dhikrBadgeText}>×{dhikr.repeat}</Text>
                                    </View>
                                    <Text style={styles.dhikrTranslit}>{dhikr.transliteration}</Text>
                                </View>
                                <Text style={styles.dhikrArabic}>{dhikr.arabic}</Text>
                                <Text style={styles.dhikrTranslation}>{dhikr.translation}</Text>
                                {dhikr.merit && (
                                    <View style={styles.meritBanner}>
                                        <Info size={14} color="#F59E0B" />
                                        <Text style={styles.meritText}>{dhikr.merit}</Text>
                                    </View>
                                )}
                            </View>
                        ))}
                    </ScrollView>
                    <View style={styles.navigation}>
                        <TouchableOpacity style={styles.finishBtn} onPress={() => router.back()}>
                            <Text style={styles.finishBtnText}>✅ Terminé</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </LinearGradient>
        );
    }

    return (
        <LinearGradient colors={[darkTheme.background, '#0C1B2A']} style={styles.gradient}>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft size={22} color={darkTheme.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>La Salat — Guide Immersif</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    {PRAYER_POSITIONS.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.progressSegment,
                                index <= currentStep ? styles.progressActive : styles.progressInactive,
                            ]}
                        />
                    ))}
                </View>

                <Animated.ScrollView
                    style={[styles.scrollContent, { opacity: fadeAnim, transform: [{ translateX: slideAnim }] }]}
                    contentContainerStyle={styles.scrollPadding}
                >
                    {/* Position Card */}
                    <View style={styles.positionCard}>
                        {/* Video / Emoji Toggle */}
                        {position.video && (
                            <TouchableOpacity
                                style={styles.videoToggle}
                                onPress={() => setShowVideo(!showVideo)}
                            >
                                {showVideo ? (
                                    <>
                                        <Text style={styles.videoToggleText}>Voir l'illustration</Text>
                                    </>
                                ) : (
                                    <>
                                        <Play size={16} color="#FFF" fill="#FFF" />
                                        <Text style={styles.videoToggleText}>Voir la vidéo</Text>
                                    </>
                                )}
                            </TouchableOpacity>
                        )}

                        import {AnimatedPrayerStep} from '../../components/learn/AnimatedPrayerStep';

                        // ... (inside component)

                        {showVideo && position.video ? (
                            <View style={styles.videoContainer}>
                                <AnimatedPrayerStep source={position.video} style={styles.videoPlayer} />
                            </View>
                        ) : (
                            /* Emoji Hero */
                            <View style={styles.emojiHero}>
                                <Text style={styles.emojiText}>{position.emoji}</Text>
                            </View>
                        )}

                        {/* Step badge */}
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepBadgeText}>
                                ÉTAPE {currentStep + 1}/{PRAYER_POSITIONS.length}
                            </Text>
                        </View>

                        {/* Position name */}
                        <Text style={styles.positionName}>{position.name}</Text>
                        <Text style={styles.positionArabicName}>{position.arabicName}</Text>
                        <Text style={styles.positionDesc}>{position.description}</Text>
                    </View>

                    {/* Recitations */}
                    {position.recitations.length > 0 && (
                        <View style={styles.recitationsSection}>
                            <View style={styles.sectionHeader}>
                                <BookOpen size={18} color={darkTheme.primary} />
                                <Text style={styles.sectionTitle}>Récitations</Text>
                            </View>
                            {position.recitations.map((rec) => (
                                <TouchableOpacity
                                    key={rec.id}
                                    style={[
                                        styles.recitationCard,
                                        expandedRecitation === rec.id && styles.recitationCardExpanded,
                                    ]}
                                    onPress={() => toggleRecitation(rec.id)}
                                    activeOpacity={0.8}
                                >
                                    {rec.context && (
                                        <Text style={styles.recContext}>{rec.context}</Text>
                                    )}
                                    <Text style={styles.recArabic}>{rec.arabic}</Text>

                                    {expandedRecitation === rec.id && (
                                        <View style={styles.recExpanded}>
                                            <Text style={styles.recTranslit}>{rec.transliteration}</Text>
                                            <View style={styles.recDivider} />
                                            <Text style={styles.recTranslation}>{rec.translation}</Text>
                                            {rec.repeat && rec.repeat > 1 && (
                                                <View style={styles.repeatBadge}>
                                                    <Text style={styles.repeatText}>×{rec.repeat} fois</Text>
                                                </View>
                                            )}
                                        </View>
                                    )}

                                    {expandedRecitation !== rec.id && (
                                        <Text style={styles.recTranslitPreview}>{rec.transliteration}</Text>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Tips */}
                    {position.tips && position.tips.length > 0 && (
                        <View style={styles.tipsSection}>
                            <Text style={styles.tipsTitle}>💡 Conseils</Text>
                            {position.tips.map((tip, i) => (
                                <View key={i} style={styles.tipRow}>
                                    <View style={styles.tipDot} />
                                    <Text style={styles.tipText}>{tip}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </Animated.ScrollView>

                {/* Navigation */}
                <View style={styles.navigation}>
                    <TouchableOpacity
                        style={[styles.navBtn, styles.prevBtn, currentStep === 0 && styles.navBtnDisabled]}
                        onPress={handlePrev}
                        disabled={currentStep === 0}
                    >
                        <ChevronLeft size={22} color={currentStep === 0 ? darkTheme.textMuted : darkTheme.text} />
                    </TouchableOpacity>

                    <View style={styles.navCenter}>
                        <Text style={styles.navPosition}>{position.name}</Text>
                    </View>

                    <TouchableOpacity style={[styles.navBtn, styles.nextBtn]} onPress={handleNext}>
                        {currentStep === PRAYER_POSITIONS.length - 1 ? (
                            <View style={styles.finishContent}>
                                <Text style={styles.dhikrBtnText}>Dhikr</Text>
                                <ChevronRight size={18} color="#FFF" />
                            </View>
                        ) : (
                            <ChevronRight size={22} color="#FFF" />
                        )}
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: { flex: 1 },
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text },

    // Progress
    progressContainer: { flexDirection: 'row', gap: 4, paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
    progressSegment: { flex: 1, height: 4, borderRadius: 2 },
    progressActive: { backgroundColor: darkTheme.primary },
    progressInactive: { backgroundColor: darkTheme.glass },

    // Scroll
    scrollContent: { flex: 1 },
    scrollPadding: { paddingHorizontal: spacing.xl, paddingBottom: 120 },

    // Position Card
    positionCard: { alignItems: 'center', marginBottom: spacing.xl },
    emojiHero: { width: 120, height: 120, borderRadius: 60, backgroundColor: darkTheme.glass, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg, borderWidth: 2, borderColor: 'rgba(16,185,129,0.3)' },
    emojiText: { fontSize: 56 },
    stepBadge: { backgroundColor: darkTheme.primaryBg, paddingHorizontal: 16, paddingVertical: 6, borderRadius: 99, marginBottom: spacing.md },
    stepBadgeText: { color: darkTheme.primary, fontWeight: fw.extrabold, fontSize: 11, letterSpacing: 1.5 },
    positionName: { fontSize: 26, fontWeight: fw.bold, color: darkTheme.text, textAlign: 'center', marginBottom: 4 },
    positionArabicName: { fontSize: 22, color: darkTheme.primary, marginBottom: spacing.md, fontFamily: 'System' },
    positionDesc: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', lineHeight: 24, paddingHorizontal: spacing.sm },

    // Video
    videoToggle: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: darkTheme.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: spacing.lg },
    videoToggleText: { color: '#FFF', fontSize: fs.xs, fontWeight: fw.bold },
    videoContainer: { width: '100%', marginBottom: spacing.lg, paddingHorizontal: spacing.md },
    videoPlayer: { width: '100%', borderRadius: radius.xl, borderWidth: 1, borderColor: darkTheme.border },

    // Recitations
    recitationsSection: { marginBottom: spacing.xl },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
    sectionTitle: { fontSize: fs.lg, fontWeight: fw.bold, color: darkTheme.text },
    recitationCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: 'transparent' },
    recitationCardExpanded: { borderColor: 'rgba(16,185,129,0.3)', backgroundColor: 'rgba(16,185,129,0.05)' },
    recContext: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.semibold, marginBottom: spacing.sm, textTransform: 'uppercase', letterSpacing: 0.5 },
    recArabic: { fontSize: 22, color: darkTheme.text, textAlign: 'right', lineHeight: 38, marginBottom: spacing.sm, fontFamily: 'System' },
    recTranslitPreview: { fontSize: fs.sm, color: darkTheme.textMuted, fontStyle: 'italic' },
    recExpanded: { marginTop: spacing.sm },
    recTranslit: { fontSize: fs.base, color: '#A78BFA', fontStyle: 'italic', marginBottom: spacing.sm, lineHeight: 24 },
    recDivider: { height: 1, backgroundColor: darkTheme.glass, marginVertical: spacing.sm },
    recTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 22 },
    repeatBadge: { alignSelf: 'flex-start', backgroundColor: darkTheme.primaryBg, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99, marginTop: spacing.sm },
    repeatText: { fontSize: fs.xs, color: darkTheme.primary, fontWeight: fw.bold },

    // Tips
    tipsSection: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.xl },
    tipsTitle: { fontSize: fs.base, fontWeight: fw.bold, color: darkTheme.text, marginBottom: spacing.md },
    tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginBottom: spacing.sm },
    tipDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: darkTheme.primary, marginTop: 7 },
    tipText: { flex: 1, fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },

    // Navigation
    navigation: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingVertical: spacing.md, gap: spacing.md },
    navBtn: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
    prevBtn: { backgroundColor: darkTheme.glass },
    nextBtn: { backgroundColor: darkTheme.primary },
    navBtnDisabled: { opacity: 0.3 },
    navCenter: { flex: 1, alignItems: 'center' },
    navPosition: { fontSize: fs.sm, color: darkTheme.textMuted, fontWeight: fw.medium },
    finishContent: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8 },
    dhikrBtnText: { color: '#FFF', fontWeight: fw.bold, fontSize: fs.sm },
    finishBtn: { flex: 1, backgroundColor: darkTheme.primary, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center' },
    finishBtnText: { color: '#FFF', fontSize: fs.base, fontWeight: fw.bold },

    // Dhikr
    dhikrIntro: { fontSize: fs.base, color: darkTheme.textSecondary, textAlign: 'center', marginBottom: spacing.xl, lineHeight: 24 },
    dhikrCard: { backgroundColor: darkTheme.glass, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md },
    dhikrHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
    dhikrBadge: { backgroundColor: darkTheme.primaryBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
    dhikrBadgeText: { fontSize: fs.xs, fontWeight: fw.extrabold, color: darkTheme.primary },
    dhikrTranslit: { fontSize: fs.base, fontWeight: fw.semibold, color: darkTheme.text },
    dhikrArabic: { fontSize: 20, color: darkTheme.text, textAlign: 'right', lineHeight: 36, marginBottom: spacing.sm },
    dhikrTranslation: { fontSize: fs.sm, color: darkTheme.textSecondary, lineHeight: 20 },
    meritBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginTop: spacing.md, backgroundColor: 'rgba(245,158,11,0.1)', borderRadius: radius.lg, padding: spacing.md },
    meritText: { flex: 1, fontSize: fs.xs, color: '#F59E0B', lineHeight: 18 },
});
