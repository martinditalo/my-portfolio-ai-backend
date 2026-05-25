import cors from "cors";
import { env } from "./env";

const allowedOrigins =
  env.FRONTEND_ORIGINS.split(",").map((o) =>
    o.trim()
  );

export const corsMiddleware = cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error("Not allowed by CORS")
    );
  },
});