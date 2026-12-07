
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Write a function to add two numbers.",
    config: {
      systemInstruction:
        "You are a helpful assistant that writes JavaScript code.",
    },
  });

  console.log(response.text);
}

main().catch(console.error);
