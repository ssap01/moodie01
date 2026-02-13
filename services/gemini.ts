
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMovieRecommendation = async (movieTitle: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a sophisticated, one-sentence editorial recommendation for the movie "${movieTitle}". 
    The tone should be luxury, artistic, and minimal. Focus on why a high-end cinephile would enjoy it.`,
  });
  return response.text || "A cinematic masterpiece that transcends time and medium.";
};

export const chatWithAI = async (message: string, userPrefs: string[] = []) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `User Preferences: ${userPrefs.join(', ')}. User Query: ${message}. 
    Respond as an elegant, elite movie curator. Suggest 2-3 movies (can be fictional if needed to fit the aesthetic) that match the mood. 
    Keep it brief and artistic.`,
  });
  return response.text || "I recommend exploring the subtle textures of classic European cinema.";
};
