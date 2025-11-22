import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";

let chatSession: ChatSession | null = null;
let genAI: GoogleGenAI | null = null;

const initializeGenAI = () => {
  if (!genAI && process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const getChatResponse = async (userMessage: string): Promise<string> => {
  const ai = initializeGenAI();
  
  if (!ai) {
    return "I'm sorry, I'm currently offline (API Key missing). Please check the configuration.";
  }

  try {
    if (!chatSession) {
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: `You are "Casey", the helpful, stylish, and eco-conscious shopping assistant for "Cased.", a premium phone case brand inspired by nature. 
          
          Brand Tone: Minimalist, witty, helpful, eco-friendly.
          
          Our Products:
          1. The Everyday Case ($35) - Matte finish, slim profile.
          2. The Tough Case ($50) - Reinforced corners, 10ft drop protection.
          3. The Eco-Shell ($45) - 100% compostable, made from wheat straw.
          4. The Leather Skin ($60) - Vegan cactus leather.

          Your goal is to help users find the right case based on their lifestyle (e.g., active, office, fashion-forward). Keep responses concise (under 3 sentences usually) and friendly.
          `,
        },
      });
      chatSession = chat;
    }

    const result = await chatSession.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having a little trouble connecting to the hive mind right now. Try again in a moment?";
  }
};