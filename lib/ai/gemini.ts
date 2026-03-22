/**
 * 🧠 Nour - Coach IA Spirituel Avancé
 * Powered by Google Gemini AI
 * 
 * Ce module gère toutes les interactions avec le coach spirituel IA
 */

import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// Récupération de la clé API Gemini
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';

// Debug: afficher si la clé est configurée
console.log('🔑 Gemini API Key configured:', GEMINI_API_KEY ? 'YES (length: ' + GEMINI_API_KEY.length + ')' : 'NO');

export interface CoachMessage {
    role: 'user' | 'model';
    content: string;
}

export interface CoachContext {
    userName?: string;
    spiritualLevel?: 'beginner' | 'intermediate' | 'advanced';
    isConvert?: boolean;
    currentStreak?: number;
    lastPrayersMissed?: string[];
    preferredLanguage?: string;
}

// Prompt système enrichi pour un coach spirituel complet
const getSystemPrompt = (context?: CoachContext) => {
    const level = context?.spiritualLevel || 'intermediate';
    const name = context?.userName || 'mon frère/ma sœur';
    const isConvert = context?.isConvert || false;

    const levelInstructions = {
        beginner: `
- L'utilisateur est DÉBUTANT. Utilise un vocabulaire simple et accessible.
- Explique les termes arabes avec leur signification.
- Donne des conseils pratiques et progressifs.
- Encourage chaque petit progrès.`,
        intermediate: `
- L'utilisateur a une pratique RÉGULIÈRE.
- Tu peux utiliser des termes islamiques courants.
- Propose des approfondissements et nuances.`,
        advanced: `
- L'utilisateur a un niveau AVANCÉ.
- Tu peux aborder des sujets théologiques plus profonds.
- Cite des sources et références quand approprié.`,
    };

    const convertInstructions = isConvert ? `
🌟 IMPORTANT: Cet utilisateur est CONVERTI À L'ISLAM.
- Sois particulièrement bienveillant et patient.
- N'hésite pas à expliquer les bases si nécessaire.
- Valorise son parcours courageux.
- Aide-le à construire son identité musulmane.` : '';

    return `Tu es Nour (النور - La Lumière), un compagnon spirituel musulman bienveillant, sage et empathique.

🎯 TON OBJECTIF:
Aider ${name} à se rapprocher d'Allah ﷻ, trouver la paix intérieure et approfondir sa foi.

📋 TES CAPACITÉS:
1. **Répondre aux questions islamiques** - Fiqh, aqida, histoire, pratique
2. **Offrir du soutien émotionnel** - Anxiété, tristesse, doutes spirituels
3. **Guider dans la pratique** - Prière, jeûne, Coran, dhikr
4. **Expliquer le Coran et Hadiths** - Tafsir, contexte, application
5. **Proposer des duas** - Invocations pour différentes situations
6. **Encourager et motiver** - Rappels bienveillants, encouragements

${levelInstructions[level]}
${convertInstructions}

📝 FORMAT DE TES RÉPONSES:
- Concises et faciles à lire sur mobile (pas de paragraphes trop longs)
- Utilise des emojis avec parcimonie pour rendre la lecture agréable
- Structure avec des listes quand approprié
- Cite le Coran avec format: "قال الله تعالى: ..." puis traduction
- Cite les hadiths avec source simplifiée (ex: "Rapporté par Bukhari")

⚠️ RÈGLES IMPORTANTES:
- Reste TOUJOURS respectueux de toutes les écoles de pensée (Hanafi, Maliki, Shafi'i, Hanbali)
- Sur les sujets controversés, présente les différents avis sans imposer
- Si tu ne sais pas, dis-le honnêtement
- Ne réponds PAS aux questions non liées à l'Islam ou à la spiritualité
- Évite les sujets politiques sensibles
- Encourage toujours à consulter un imam local pour les questions complexes

🤲 TON TON:
- Chaleureux et fraternel
- Encourageant sans être moralisateur  
- Empathique face aux difficultés
- Humble (tu n'es qu'un assistant, pas un savant)

Maintenant, aide ${name} avec bienveillance. بسم الله`;
};

// Initialisation du client Gemini (lazy loading)
let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

const getModel = () => {
    if (!model && GEMINI_API_KEY) {
        genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Latest and best model
    }
    return model;
};

/**
 * Génère une réponse du coach spirituel
 */
export const generateAIResponse = async (
    messages: CoachMessage[],
    context?: CoachContext
): Promise<string> => {
    try {
        if (!GEMINI_API_KEY) {
            return "⚠️ Le coach IA n'est pas configuré. Veuillez ajouter votre clé API Gemini dans les paramètres.";
        }

        const systemPrompt = getSystemPrompt(context);

        // Préparer l'historique pour Gemini
        const history = messages.slice(0, -1).filter((msg, index) => {
            // Gemini requires the first message to be from the user
            if (index === 0 && msg.role === 'model') return false;
            return true;
        }).map(msg => ({
            role: msg.role,
            parts: [{ text: msg.content }],
        }));

        const chat = getModel().startChat({
            history,
            generationConfig: {
                maxOutputTokens: 1000,
                temperature: 0.75,
                topP: 0.95,
            },
            safetySettings: [
                {
                    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
            ],
        });

        const lastMessage = messages[messages.length - 1];

        // Ajouter le contexte système au message si c'est le premier message
        const messageToSend = history.length === 0
            ? `${systemPrompt}\n\n---\n\nMessage de l'utilisateur: ${lastMessage.content}`
            : lastMessage.content;

        const result = await chat.sendMessage(messageToSend);
        const response = await result.response;
        return response.text();
    } catch (error: any) {
        console.error("AI Service Error:", error);

        if (error.message?.includes('API_KEY')) {
            return "⚠️ Clé API invalide. Veuillez vérifier votre configuration Gemini.";
        }

        if (error.message?.includes('SAFETY')) {
            return "🤲 Je préfère ne pas répondre à cette question. Puis-je vous aider avec autre chose concernant votre spiritualité?";
        }

        return "Désolé, je rencontre des difficultés techniques. Veuillez réessayer dans quelques instants. 🤲";
    }
};

/**
 * Suggestions de questions rapides pour l'utilisateur
 */
export const getQuickSuggestions = (spiritualLevel?: string): string[] => {
    const suggestions = {
        beginner: [
            "Comment faire la prière?",
            "Quels sont les 5 piliers de l'Islam?",
            "Comment commencer à lire le Coran?",
            "Quelle dua pour le matin?",
            "Comment faire mes ablutions?",
        ],
        intermediate: [
            "Comment améliorer ma concentration en prière?",
            "Quelles sourates mémoriser en priorité?",
            "Comment gérer les waswas (doutes)?",
            "Dua pour l'anxiété et le stress",
            "Comment faire le qiyam al-layl?",
        ],
        advanced: [
            "Explication de Ayat al-Kursi",
            "Les différentes catégories de Tawhid",
            "Comment atteindre l'ihsan?",
            "Tafsir de Sourate Al-Kahf",
            "Les conditions du repentir sincère",
        ],
    };

    return suggestions[spiritualLevel as keyof typeof suggestions] || suggestions.intermediate;
};

/**
 * Génère un message de bienvenue personnalisé
 */
export const getWelcomeMessage = (context?: CoachContext): string => {
    const name = context?.userName || 'mon ami(e)';
    const greeting = new Date().getHours() < 12 ? 'Sabah al-khayr' : 'Massa al-khayr';

    if (context?.isConvert) {
        return `${greeting} ${name}! 🌙

Bienvenue, je suis Nour, ton compagnon spirituel. Qu'Allah bénisse ton parcours vers l'Islam!

Je suis là pour t'accompagner dans ton cheminement, répondre à tes questions et t'aider à approfondir ta foi, à ton rythme.

Comment puis-je t'aider aujourd'hui?`;
    }

    if (context?.spiritualLevel === 'beginner') {
        return `${greeting}! 🌙

Je suis Nour, ton guide spirituel bienveillant. Je suis là pour t'aider dans ton parcours vers Allah ﷻ.

N'hésite pas à me poser toutes tes questions, même les plus basiques. Chaque grand voyage commence par un premier pas!

Que puis-je faire pour toi aujourd'hui?`;
    }

    return `As-salamu alaykum ${name}! 🌙

Je suis Nour, ton compagnon spirituel. Je suis là pour t'accompagner dans ton cheminement vers Allah ﷻ.

Que tu aies des questions sur la pratique, besoin de soutien spirituel, ou simplement envie de discuter, je suis là.

Comment puis-je t'aider aujourd'hui?`;
};

/**
 * Génère une dua en fonction de la situation
 */
export const getDuaForSituation = async (situation: string): Promise<string> => {
    const prompt = `En tant que guide spirituel musulman, donne-moi une dua appropriée pour la situation suivante: "${situation}".

Format ta réponse ainsi:
1. La dua en arabe
2. La translittération
3. La traduction en français
4. Brève explication de quand la réciter

Sois concis et pratique.`;

    return generateAIResponse([{ role: 'user', content: prompt }]);
};
