/**
 * 📊 Nour - AI Journal Analysis
 * Uses Gemini to provide spiritual insights from journal entries
 */

import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';

interface JournalEntryForAnalysis {
    date: string;
    mood: string;
    text: string;
    tags: string[];
}

interface JournalInsight {
    summary: string;
    spiritualAdvice: string;
    suggestedDua: string;
    moodTrend: 'improving' | 'stable' | 'declining';
    encouragement: string;
}

/**
 * Analyze a week of journal entries and provide spiritual insights
 */
export async function analyzeJournalWeek(entries: JournalEntryForAnalysis[]): Promise<JournalInsight> {
    if (!GEMINI_API_KEY) {
        return getOfflineInsight(entries);
    }

    try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `Tu es Nour, un coach spirituel islamique bienveillant. Analyse ces entrées de journal spirituel d'un(e) musulman(e) et fournis des conseils personnalisés.

Entrées de journal (derniers 7 jours) :
${entries.map(e => `- ${e.date} | Humeur: ${e.mood} | Tags: ${e.tags.join(', ')} | "${e.text}"`).join('\n')}

Réponds UNIQUEMENT en JSON valide avec cette structure exacte :
{
  "summary": "Résumé bref de la semaine spirituelle (2 phrases max)",
  "spiritualAdvice": "Un conseil spirituel personnalisé basé sur les patterns observés (2-3 phrases)",
  "suggestedDua": "Une dua appropriée en arabe avec la traduction en français",
  "moodTrend": "improving" ou "stable" ou "declining",
  "encouragement": "Un message d'encouragement islamique positif (1-2 phrases)"
}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Extract JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                summary: parsed.summary || 'Analyse en cours...',
                spiritualAdvice: parsed.spiritualAdvice || 'Continuez vos bonnes habitudes.',
                suggestedDua: parsed.suggestedDua || 'رَبّ اشْرَحْ لِي صَدْرِي — Seigneur, ouvre-moi ma poitrine',
                moodTrend: parsed.moodTrend || 'stable',
                encouragement: parsed.encouragement || 'MashaAllah, continuez ainsi !',
            };
        }

        return getOfflineInsight(entries);
    } catch (e) {
        console.error('[AI Journal] Analysis failed:', e);
        return getOfflineInsight(entries);
    }
}

/**
 * Generate a single-entry reflection prompt
 */
export async function generateReflectionPrompt(mood: string, tags: string[]): Promise<string> {
    if (!GEMINI_API_KEY) {
        return getOfflineReflectionPrompt(mood);
    }

    try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `Tu es un coach spirituel islamique. L'utilisateur se sent "${mood}" et a sélectionné les tags : ${tags.join(', ')}. 
    
Génère UNE SEULE question de réflexion spirituelle profonde et bienveillante en français (max 2 phrases). Ne mets pas de guillemets.`;

        const result = await model.generateContent(prompt);
        return result.response.text().trim();
    } catch {
        return getOfflineReflectionPrompt(mood);
    }
}

// ─── Offline Fallbacks ────────────────────────────────────

function getOfflineInsight(entries: JournalEntryForAnalysis[]): JournalInsight {
    const moods = entries.map(e => e.mood);
    const positiveMoods = ['Heureux', 'Reconnaissant', 'Serein', 'Motivé', 'Inspiré'];
    const positiveCount = moods.filter(m => positiveMoods.includes(m)).length;
    const ratio = positiveCount / Math.max(moods.length, 1);

    let moodTrend: JournalInsight['moodTrend'] = 'stable';
    if (entries.length >= 3) {
        const firstHalf = entries.slice(0, Math.floor(entries.length / 2));
        const secondHalf = entries.slice(Math.floor(entries.length / 2));
        const firstPositive = firstHalf.filter(e => positiveMoods.includes(e.mood)).length / firstHalf.length;
        const secondPositive = secondHalf.filter(e => positiveMoods.includes(e.mood)).length / secondHalf.length;
        moodTrend = secondPositive > firstPositive + 0.1 ? 'improving' : secondPositive < firstPositive - 0.1 ? 'declining' : 'stable';
    }

    const advice = ratio > 0.6
        ? 'Votre semaine a été riche en émotions positives. Continuez à cultiver la gratitude et le dhikr.'
        : ratio > 0.3
            ? 'Votre semaine a été équilibrée. Les moments difficiles font partie du parcours spirituel.'
            : 'Notre Seigneur sait que vous traversez un moment difficile. La patience est une vertu bénie.';

    return {
        summary: `${entries.length} entrées cette semaine. ${ratio > 0.5 ? 'Tendance positive.' : 'Mélange d\'émotions.'}`,
        spiritualAdvice: advice,
        suggestedDua: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ\n— Seigneur, accorde-nous le bien ici-bas et dans l\'au-delà',
        moodTrend,
        encouragement: ratio > 0.5
            ? 'MashaAllah ! Votre état spirituel est en bonne voie. Continuez ainsi !'
            : 'Souvenez-vous : après la difficulté vient la facilité. إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    };
}

function getOfflineReflectionPrompt(mood: string): string {
    const prompts: Record<string, string> = {
        'Heureux': 'Qu\'est-ce qui a rendu votre cœur le plus reconnaissant envers Allah aujourd\'hui ?',
        'Reconnaissant': 'Quels sont les 3 bienfaits d\'Allah que vous avez remarqués aujourd\'hui ?',
        'Serein': 'Quel moment de tranquillité vous a le plus rapproché d\'Allah ?',
        'Motivé': 'Quel objectif spirituel aimeriez-vous atteindre cette semaine ?',
        'Anxieux': 'Qu\'est-ce qui allègerait votre cœur si vous le confiez à Allah maintenant ?',
        'Triste': 'Quelle sourate ou quel verset vous apporterait du réconfort en ce moment ?',
        'Fatigué': 'Comment pourriez-vous mieux équilibrer vos obligations et votre repos ?',
        'Inspiré': 'Quelle action concrète cette inspiration vous pousse-t-elle à entreprendre ?',
    };
    return prompts[mood] || 'Prenez un moment pour vous connecter avec Allah. Que ressentez-vous ?';
}
