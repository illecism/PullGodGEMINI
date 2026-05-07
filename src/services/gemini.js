import { GoogleGenAI } from '@google/genai';

// Grabs key dynamically from Vite's local env or Vercel's hosting settings
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export const analyzeCard = async (frontBase64, backBase64 = null) => {
  const contents = [
    SYSTEM_PROMPT,
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: frontBase64.split(',')[1] // Trims header to pass clean base64 string
      }
    }
  ];

  if (backBase64) {
    contents.push("BACK OF CARD:");
    contents.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: backBase64.split(',')[1]
      }
    });
  }

  // Running the cost-efficient Gemini 3 Flash engine
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash',
    contents: contents,
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text);
};