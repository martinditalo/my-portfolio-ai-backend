import { Request, Response } from "express";
import { generateReply } from "../services/gemini.service";

interface ChatRequestBody {
  message: string;
}

export const chatController = async (
  req: Request<{}, {}, ChatRequestBody>,
  res: Response
) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const reply = await generateReply(message);

    return res.json({ reply });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
};