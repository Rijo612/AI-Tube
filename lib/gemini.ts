import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function summarizeVideo(title: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "deepseek/deepseek-chat-v3-0324:free",
      contents: `Summarize this YouTube video in 5 concise bullet points:

${title}`,
    });

    return response.text ?? "Unable to generate AI summary.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate AI summary.";
  }
}