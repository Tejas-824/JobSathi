import { GoogleGenerativeAI } from "@google/generative-ai";

export function getModel() {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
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