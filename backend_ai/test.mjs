import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyChLLCQezwGMSj0r9c5obxCNao8MdhcRcA" });

async function run() {
  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: "Hello bhai"
  });

  console.log(response.text);
}

run();