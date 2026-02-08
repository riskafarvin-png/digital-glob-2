
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationRequest, AIRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPrintRecommendation = async (req: RecommendationRequest): Promise<AIRecommendation> => {
  const prompt = `You are a professional print consultant for "Digital Globe". 
  User Case: ${req.useCase}
  Quantity: ${req.quantity}
  Budget: ${req.budget}

  Based on our services (Digital, Sublimation, Offset, Laser, Certificate), provide a recommendation.
  - Digital: Good for small runs/fast banners.
  - Sublimation: Best for mugs/shirts/glass.
  - Offset: Best for high volume (1000+) calendars/leaflets.
  - Laser: Fast business cards.
  - Certificate: Specialized secure docs.

  Return a JSON recommendation.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedService: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["recommendedService", "reasoning", "tips"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as AIRecommendation;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return {
      recommendedService: "Digital Printing",
      reasoning: "We encountered an issue with the AI advisor, but Digital Printing is our most versatile option for general needs.",
      tips: ["Contact our staff for a detailed quote", "Check our gallery for samples"]
    };
  }
};
