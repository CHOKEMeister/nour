import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react-native';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

export default function FAQScreen() {
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const faqs = [
        {
            id: 1,
            question: "Puis-je prier au travail assis ?",
            answer: "La prière obligatoire (Fard) doit être accomplie debout si vous en avez la capacité. Si vous ne pouvez pas (maladie, impossibilité physique), vous pouvez prier assis. Pour les prières surérogatoires (Sunnah), il est permis de prier assis même sans excuse, mais la récompense est moindre."
        },
        {
            id: 2,
            question: "Comment prier en voyage ?",
            answer: "En voyage (plus de 80km), vous pouvez raccourcir (Qasr) les prières de 4 unités (Dhuhr, Asr, Isha) à 2 unités. Vous pouvez aussi regrouper (Jam') Dhuhr avec Asr, et Maghrib avec Isha."
        },
        {
            id: 3,
            question: "Que faire si j'ai oublié une prière ?",
            answer: "Dès que vous vous en souvenez, vous devez l'accomplir immédiatement. Il n'y a pas d'expiation autre que de la prier. Le Prophète ﷺ a dit : 'Celui qui oublie une prière, qu'il la prie lorsqu'il s'en souvient'."
        },
        {
            id: 4,
            question: "Les femmes peuvent-elles prier avec du vernis ?",
            answer: "Pour que les ablutions soient valides, l'eau doit toucher les ongles. Le vernis classique empêche l'eau de passer, donc les ablutions ne sont pas valides. Il faut l'enlever avant. Certains vernis 'halal' perméables existent mais font débat."
        },
        {
            id: 5,
            question: "Comment faire le Tayammum ?",
            answer: "Si vous ne trouvez pas d'eau ou ne pouvez pas l'utiliser (maladie), frappez vos mains sur de la terre propre (ou pierre/sable), essuyez-vous le visage, puis les mains jusqu'aux poignets."
        }
    ];

    const toggleExpand = (id: number) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#1E293B" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Questions Fréquentes</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Intro */}
                <View style={styles.introCard}>
                    <HelpCircle size={32} color="#F59E0B" style={{ marginBottom: 12 }} />
                    <Text style={styles.introTitle}>Besoin d'aide ?</Text>
                    <Text style={styles.introText}>
                        Retrouvez ici les réponses aux questions les plus courantes concernant la prière et la pratique quotidienne.
                    </Text>
                </View>

                {/* FAQ List */}
                <View style={styles.faqList}>
                    {faqs.map((faq) => (
                        <TouchableOpacity
                            key={faq.id}
                            style={[styles.faqCard, expandedId === faq.id && styles.faqCardExpanded]}
                            onPress={() => toggleExpand(faq.id)}
                            activeOpacity={0.9}
                        >
                            <View style={styles.questionRow}>
                                <Text style={[styles.questionText, expandedId === faq.id && styles.questionTextActive]}>
                                    {faq.question}
                                </Text>
                                {expandedId === faq.id ? (
                                    <ChevronUp size={20} color={expandedId === faq.id ? "#F59E0B" : "#94A3B8"} />
                                ) : (
                                    <ChevronDown size={20} color="#94A3B8" />
                                )}
                            </View>

                            {expandedId === faq.id && (
                                <View style={styles.answerContainer}>
                                    <Text style={styles.answerText}>{faq.answer}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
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
    introCard: {
        backgroundColor: '#FFFBEB',
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#FEF3C7',
    },
    introTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#B45309',
        marginBottom: 8,
        fontFamily: 'Outfit',
    },
    introText: {
        fontSize: 14,
        color: '#92400E',
        textAlign: 'center',
        lineHeight: 22,
    },
    faqList: {
        gap: 16,
    },
    faqCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        overflow: 'hidden',
    },
    faqCardExpanded: {
        borderColor: '#F59E0B',
        backgroundColor: '#FFFFFF',
        shadowColor: "#F59E0B",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
    },
    questionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    questionText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
        flex: 1,
        marginRight: 16,
        fontFamily: 'Plus Jakarta Sans',
    },
    questionTextActive: {
        color: '#B45309',
    },
    answerContainer: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    answerText: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 24,
    },
});
