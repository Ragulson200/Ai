
export class AiPreprocessor {
  /**
   * Preprocess text to clean and normalize before sending to the LLM.
   */
  static async preprocessText(inputText: string): Promise<string> {
    if (!inputText) return "";
    
    // Simple preprocessing logic (clean extra spaces, normalize case, etc.)
    let cleaned = inputText.trim();
    cleaned = cleaned.replace(/\s+/g, " "); // Replace multiple spaces with one
    
    // Add any specific data normalization here (e.g. date formats, sensitive info removal)
    return cleaned;
  }
}
