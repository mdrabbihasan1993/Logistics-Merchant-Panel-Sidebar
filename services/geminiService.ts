
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFraudPotential = async (phoneNumber: string, history: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this delivery history for potential fraud or high return risk for phone number: ${phoneNumber}. 
      History: ${history}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, description: "Low, Medium, or High" },
            reasoning: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            trustScore: { type: Type.NUMBER, description: "Score from 0 to 100" }
          },
          required: ["riskLevel", "reasoning", "recommendation", "trustScore"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Fraud analysis failed", error);
    return null;
  }
};

export const generateSupportSummary = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a quick, professional support response for a merchant asking about: ${query}`,
    });
    return response.text;
  } catch (error) {
    return "Unable to generate response at this time.";
  }
};
