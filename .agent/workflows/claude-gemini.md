---
description: Google Gemini AI integration for spiritual coach
---

# Gemini AI Integration Workflow

## Setup

### 1. Install Dependencies
```bash
npm install @google/generative-ai
```

### 2. Environment Variables
Add to `.env.local`:
```
EXPO_PUBLIC_GEMINI_API_KEY=your-gemini-api-key-here
```

Get API key from: https://makersuite.google.com/app/apikey

## Implementation

### 3. Create Gemini Client (`lib/gemini/client.ts`)
```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.EXPO_PUBLIC_GEMINI_API_KEY!);

export const model = genAI.getGenerativeModel({ 
  model: 'gemini-pro'
});

export async function chat(message: string, history: any[]) {
  const chat = model.startChat({ history });
  const result = await chat.sendMessage(message);
  return result.response.text();
}
```

### 4. System Prompts (`lib/gemini/prompts.ts`)
```typescript
export const ISLAMIC_COACH_PROMPT = `
Tu es Nour, un coach spirituel musulman bienveillant.
- Réponds en français
- Cite le Coran et les Hadiths authentiques
- Sois encourageant et positif
- Respecte la diversité des écoles juridiques
- Ne donne pas de fatwa, réfère à un savant pour questions complexes
`;
```

### 5. Usage in Coach Screen
```typescript
import { chat } from '../lib/gemini/client';
import { ISLAMIC_COACH_PROMPT } from '../lib/gemini/prompts';

const response = await chat(userMessage, conversationHistory);
```

## Features

- ✅ Questions/réponses Islam
- ✅ Conseils personnalisés
- ✅ Historique conversations
- ✅ Suggestions challenges
- ✅ Citations Coran/Hadiths

## Safety

- Always validate responses
- Rate limiting (user side)
- Content moderation
- Privacy: conversations not stored externally
