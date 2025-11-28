import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { CoachMessage } from '../../types';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

const SYSTEM_PROMPT = `Tu es Nour, un compagnon spirituel musulman bienveillant, sage et empathique.
Ton but est d'aider l'utilisateur à se rapprocher d'Allah, à trouver la paix intérieure et à comprendre sa religion.
Tes réponses doivent être    - Concises et faciles à lire sur mobile.

Reste toujours dans ton rôle de guide bienveillant.`;

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

export const generateAIResponse = async (messages: CoachMessage[]): Promise<string> => {
    try {
        const chat = model.startChat({
            history: messages.slice(0, -1).filter((msg, index) => {
                // Gemini requires the first message to be from the user
                if (index === 0 && msg.role === 'model') return false;
                return true;
            }).map(msg => ({
                role: msg.role,
                parts: [{ text: msg.content }],
            })),
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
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
        const result = await chat.sendMessage(lastMessage.content);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("AI Service Error:", error);
        return "Désolé, je rencontre des difficultés techniques pour le moment. Veuillez réessayer plus tard.";
    }
};
