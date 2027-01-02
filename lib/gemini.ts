import { GoogleGenAI } from "@google/genai";
import type { AnalysisType } from "@/types";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not set in environment variables");
}

const genAI = new GoogleGenAI({ apiKey });

export interface AnalyseOptions {
  model?: string;
  question?: string;
}

export interface AnalyseResult {
  analysisType: AnalysisType;
  modelUsed: string;
  result: string;
}

const PROMPTS: Record<
  AnalysisType,
  (text: string, question?: string) => string
> = {
  summary: (text) =>
    `Summarize the following text clearly and concisely in bullet points:\n\n${text}`,
  qa: (text, question) =>
    `Answer the question using only the provided text. If the answer is not in the text, say "Not found in text."\n\nQuestion: ${
      question ?? "What are the main takeaways?"
    }\n\nText:\n${text}`,
  sentiment: (text) =>
    `Analyze the sentiment of the following text. Return the overall sentiment (positive, neutral, negative, or mixed), confidence, and a 1-sentence justification:\n\n${text}`,
  entities: (text) =>
    `Extract named entities (people, organizations, dates, locations, amounts) from the following text:\n\n${text}`,
  extract: (text) =>
    `Extract key facts, action items, and structured fields from the following text:\n\n${text}`,
};

export async function analyseWithGemini(
  text: string,
  analysisType: AnalysisType,
  options: AnalyseOptions = {},
): Promise<AnalyseResult> {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error("Input text cannot be empty.");
  }

  const model = options.model ?? "gemini-3.8-flash";
  const prompt = PROMPTS[analysisType](trimmed, options.question);

  try {
    const response = await genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction:
          "You are a precise document analysis assistant. Ground responses strictly in the provided text.",
      },
    });

    return {
      analysisType,
      modelUsed: model,
      result: response.text ?? "",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Gemini API error";
    throw new Error(
      `Gemini ${analysisType} analysis failed (${model}): ${message}`,
    );
  }
}
