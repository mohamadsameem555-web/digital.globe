
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPrintingAdvice = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User wants to know the best printing method for this requirement: "${userInput}". 
      Available services at DigitalGlobe:
      1. Digital Printing: stickers, banners.
      2. Sublimation Printing: t-shirts, mugs, glass frames.
      3. Offset Printing: calendars, leaflets, invitations.
      4. Laser Printing: business cards, visiting cards, certificates.
      
      Suggest the most suitable method and briefly explain why. Keep it professional and helpful. Max 3 sentences.`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 200,
      }
    });

    return response.text || "I recommend contacting our support team for specialized advice on your project.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Our AI assistant is currently unavailable. Please contact us directly at contact@digitalglobe.com.";
  }
};
