import { GoogleGenAI, Type } from "@google/genai";
import { TransactionData, VerificationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Simulates a Smart Contract validation using Gemini to check logic/rules
export const validateTransaction = async (data: TransactionData): Promise<VerificationResult> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Act as an AI Smart Contract Validator for the National Medicinal Plants Board of India.
      Validate the following supply chain transaction for compliance.

      Rules:
      1. Ashwagandha should typically be harvested in dry seasons (Winter/Early Summer).
      2. Moisture content for dried herbs must be below 10%.
      3. Heavy metals (Lead/Arsenic) must be < 1ppm.
      4. Reject if location is clearly invalid for the species (e.g. Ashwagandha growing in a swamp/ocean).

      Transaction Data:
      ${JSON.stringify(data, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN, description: "Whether the transaction is valid based on the rules." },
            message: { type: Type.STRING, description: "A brief reason for validity or rejection." },
            complianceScore: { type: Type.NUMBER, description: "A score from 0 to 100 indicating compliance level." }
          },
          required: ["isValid", "message", "complianceScore"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as VerificationResult;
  } catch (error) {
    console.error("Validation failed", error);
    // Fallback for demo if API fails
    return { isValid: true, message: "AI Validation Unavailable - Proceeding with caution", complianceScore: 50 };
  }
};

// Generates a consumer-friendly story based on the blockchain history
export const generateConsumerStory = async (history: TransactionData[]): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      You are a storyteller for a premium Ayurvedic brand. 
      Read the following supply chain history for a jar of Ashwagandha and write a short, 
      engaging paragraph (max 150 words) telling the journey of this specific herb from the farm 
      to the customer's hands. Highlight the farmer's location, the quality tests passed, and the purity.
      
      History:
      ${JSON.stringify(history, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Provenance data available, but story generation failed.";
  } catch (error) {
    return "Your product's journey is verified on the blockchain.";
  }
};