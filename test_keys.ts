
import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage } from "@langchain/core/messages";

dotenv.config();

async function testGemini() {
  console.log("Testing Gemini Key...");
  try {
    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: "gemini-1.5-flash",
    });
    const res = await model.invoke([new HumanMessage("hi")]);
    console.log("✅ Gemini Key is VALID. Response received.");
  } catch (error: any) {
    console.error("❌ Gemini Key is INVALID or restricted:");
    console.error(error.message);
  }
}

async function testDeepSeek() {
  console.log("\nTesting DeepSeek Key...");
  try {
    const model = new ChatOpenAI({
      openAIApiKey: process.env.DEEPSEEK_API_KEY,
      configuration: {
        baseURL: "https://api.deepseek.com",
      },
      modelName: "deepseek-chat",
    });
    const res = await model.invoke([new HumanMessage("hi")]);
    console.log("✅ DeepSeek Key is VALID. Response received.");
  } catch (error: any) {
    console.error("❌ DeepSeek Key is INVALID or restricted:");
    console.error(error.message);
  }
}

async function runTests() {
  await testGemini();
  await testDeepSeek();
}

runTests();
