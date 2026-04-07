
import { ChatOpenAI } from "@langchain/openai";
import { AiPreprocessor } from "./preprocessing.js";
import { HumanMessage } from "@langchain/core/messages";

export class DeepSeekService {
  private static model: ChatOpenAI;

  private static getModel(): ChatOpenAI {
    if (!this.model) {
      this.model = new ChatOpenAI({
        openAIApiKey: process.env.DEEPSEEK_API_KEY, 
        configuration: {
          baseURL: "https://api.deepseek.com", // DeepSeek endpoint
        },
        modelName: "deepseek-chat", // Default model
        temperature: 0.7,
      });
    }
    return this.model;
  }

  /**
   * Process a prompt: Preprocess -> Call DeepSeek -> Return Output
   */
  static async generateAiOutput(prompt: string): Promise<string | null> {
    try {
      // 1. Data Preprocessing
      const cleanedPrompt = await AiPreprocessor.preprocessText(prompt);
      
      // 2. Call LLM (DeepSeek)
      const model = this.getModel();
      const response = await model.invoke([
        new HumanMessage(cleanedPrompt)
      ]);

      // 3. Get output
      return response.content as string;
    } catch (error) {
      console.error("DeepSeek Error:", error);
      throw new Error("Failed to get response from Deepseek Model");
    }
  }
}
