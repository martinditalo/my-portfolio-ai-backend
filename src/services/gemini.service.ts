import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env";
import { portfolioPrompt } from "../prompts/portfolio.prompt";

const genAI = new GoogleGenerativeAI(
  env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const generateReply = async (
  message: string
) => {
  const prompt = portfolioPrompt(message);

  const result =
    await model.generateContent(prompt);

  return result.response.text();
};