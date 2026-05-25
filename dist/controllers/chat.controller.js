"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatController = void 0;
const gemini_service_1 = require("../services/gemini.service");
const chatController = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message || !message.trim()) {
            return res.status(400).json({
                error: "Message is required",
            });
        }
        const reply = await (0, gemini_service_1.generateReply)(message);
        return res.json({ reply });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal server error",
        });
    }
};
exports.chatController = chatController;
