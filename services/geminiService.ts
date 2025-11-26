import { GoogleGenAI } from "@google/genai";
import { AIActionType } from "../types";

export class GeminiService {
  private client: GoogleGenAI;

  constructor(apiKey: string) {
    this.client = new GoogleGenAI({ apiKey });
  }

  async performActionOnCode(
    code: string,
    action: AIActionType
  ): Promise<string> {
    const prompts: Record<AIActionType, string> = {
      [AIActionType.REFACTOR]: `Refactor this code to improve readability, maintainability, and follow best practices. Return ONLY the refactored code without explanations or markdown code blocks:\n\n${code}`,
      [AIActionType.ADD_TYPES]: `Add proper TypeScript type annotations to this code. Return ONLY the code with types added, without explanations or markdown code blocks:\n\n${code}`,
      [AIActionType.FIX_BUGS]: `Analyze this code for potential bugs, errors, or issues and fix them. Return ONLY the fixed code without explanations or markdown code blocks:\n\n${code}`,
      [AIActionType.EXPLAIN]: `Explain what this code does in a clear, concise way. Focus on the main purpose and key functionality:\n\n${code}`,
      [AIActionType.SUGGEST]: `Analyze this code and provide 3-5 intelligent suggestions for improvement. Focus on performance, security, and best practices. Keep it concise:\n\n${code}`,
    };

    const prompt = prompts[action];

    try {
      const response = await this.client.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
      });
      
      const text = response.text;

      if (!text) {
        throw new Error("No response text received from Gemini");
      }

      return text;
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw new Error(error instanceof Error ? error.message : String(error));
    }
  }
}
