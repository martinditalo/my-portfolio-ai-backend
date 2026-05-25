import express from "express";
import { corsMiddleware } from "./config/cors";
import chatRoutes from "./routes/chat.routes";

const app = express();

app.use(corsMiddleware);
app.use(express.json());

app.use("/chat", chatRoutes);

export default app;