
import { GoogleGenAI, Type } from "@google/genai";

/**
 * GEMINI SERVICE (Backend Service)
 * Utilise l'IA pour extraire les données des contrats d'hôtels.
 */
export const geminiService = {
  async analyzeContract(base64Image: string, mimeType: string) {
    // Initialisation correcte selon les instructions
    const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
    
    const prompt = `Extrais les détails professionnels de ce contrat d'hôtel. 
    Inclus le nom, l'adresse, la catégorie (étoiles), les types de chambres et les tarifs de base.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { inlineData: { data: base64Image, mimeType: mimeType } },
            { text: prompt }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hotelName: { type: Type.STRING },
            address: { type: Type.STRING },
            phone: { type: Type.STRING },
            category: { type: Type.INTEGER },
            currency: { type: Type.STRING, description: "ISO code (e.g. MAD, USD, EUR)" },
            market: { type: Type.STRING },
            mealPlan: { type: Type.STRING },
            rooms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  description: { type: Type.STRING },
                  basicRate: { type: Type.NUMBER },
                },
                required: ["type", "basicRate"]
              }
            }
          },
          required: ["hotelName", "rooms"]
        }
      }
    });

    try {
      const jsonStr = response.text || '{}';
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error("Erreur parsing JSON IA:", e);
      return {};
    }
  }
};
