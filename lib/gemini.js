import { GoogleGenerativeAI } from "@google/generative-ai";

export function getModel(name) {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: name || process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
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
  const models = [process.env.GEMINI_MODEL, process.env.GEMINI_FALLBACK_MODEL].filter(Boolean);
  if (!models.length) models.push("gemini-3.5-flash-lite");

  let lastError;
  for (const name of models) {
    try {
      const result = await getModel(name).generateContent(prompt);
      return result.response.text();
    } catch (error) {
      lastError = error;
      const retryable = /503|429|overloaded|high demand|not found|404/i.test(error.message);
      if (!retryable) throw error;
      await wait(800);
    }
  }
  throw lastError;
}