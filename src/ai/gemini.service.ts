
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AiPreprocessor } from "./preprocessing.js";
import { HumanMessage } from "@langchain/core/messages";

export class GeminiService {
  private static model: ChatGoogleGenerativeAI;

  private static getModel(): ChatGoogleGenerativeAI {
    if (!this.model) {
      this.model = new ChatGoogleGenerativeAI({
        apiKey: process.env.GOOGLE_API_KEY || "",
        model: "gemini-2.0-flash",
        maxOutputTokens: 2048,
        temperature: 0.7,
      });
    }
    return this.model;
  }

  /**
   * Process prompt using Gemini LLM
   */
  static async generateAiOutput(prompt: string): Promise<string | null> {
    try {
      const cleanedPrompt = await AiPreprocessor.preprocessText(prompt);
      const model = this.getModel();
      const response = await model.invoke([new HumanMessage(cleanedPrompt)]);
      return response.content as string;
    } catch (error) {
      console.error("Full Gemini Error Log:", error);
      const errorMessage = error instanceof Error ? error.message : "Internal Gemini Error";
      throw new Error(`Gemini Error Details: ${errorMessage}`);
    }
  }
}
