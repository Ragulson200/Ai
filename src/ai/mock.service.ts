
import { AiPreprocessor } from "./preprocessing.js";

export class MockAiService {
  /**
   * Mock AI response generation for testing without a real LLM API Key.
   */
  static async generateAiOutput(prompt: string): Promise<string> {
    // 1. Data Preprocessing
    const cleanedPrompt = await AiPreprocessor.preprocessText(prompt);
    
    // 2. Simple Mock logic
    console.log(`[MockAI] Processing prompt: "${cleanedPrompt}"`);
    
    // Simulate some standard dynamic responses
    if (cleanedPrompt.toLowerCase().includes("hello")) {
      return "Hello! I am your AI assistant (Mock Mode). How can I help you today?";
    }
    
    if (cleanedPrompt.toLowerCase().includes("joke")) {
      return "Why do programmers always mix up Christmas and Halloween? Because Oct 31 == Dec 25!";
    }

    return `This is a mock response to your prompt: "${cleanedPrompt}". To get real AI output, set USE_MOCK_AI=false in your .env file and provide a valid DeepSeek API Key.`;
  }
}
