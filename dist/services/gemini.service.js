"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateReply = void 0;
const generative_ai_1 = require("@google/generative-ai");
const env_1 = require("../config/env");
const portfolio_prompt_1 = require("../prompts/portfolio.prompt");
const genAI = new generative_ai_1.GoogleGenerativeAI(env_1.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});
const generateReply = async (message) => {
    const prompt = (0, portfolio_prompt_1.portfolioPrompt)(message);
    const result = await model.generateContent(prompt);
    return result.response.text();
};
exports.generateReply = generateReply;
