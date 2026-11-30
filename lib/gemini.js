import { GoogleGenerativeAI } from "@google/generative-ai";

export function getModel() {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  });
}

export function parseJSON(text) {
  const cleaned = text.replace(/```(?:json)?\n?/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error("AI returned invalid data. Please try again.");
  }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function generate(prompt) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const result = await getModel().generateContent(prompt);
      return result.response.text();
    } catch (error) {
      lastError = error;
      const busy = /503|429|overloaded|high demand/i.test(error.message);
      if (!busy) throw error;
      await wait(1500 * (attempt + 1));
    }
  }
  throw lastError;
}