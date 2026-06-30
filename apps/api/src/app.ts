import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./env.js";
import { fail } from "./lib/responses.js";
import { chatRouter } from "./routes/chat.js";
import { healthRouter } from "./routes/health.js";
import { leadsRouter } from "./routes/leads.js";
import { portfolioRouter } from "./routes/portfolio.js";
import { voiceRouter } from "./routes/voice.js";
import { adminRouter } from "./routes/admin.js";

const allowedOrigins = new Set([
  env.WEB_ORIGIN,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
]);

export function createApp() {
  const app = express();
  app.set("trust proxy", true);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error(`Origin ${origin} is not allowed by CORS.`));
      },
      credentials: true
    })
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

  app.use("/health", healthRouter);
  app.use("/api/portfolio", portfolioRouter);
  app.use("/api/leads", leadsRouter);
  app.use("/api/chat", chatRouter);
  app.use("/api/voice", voiceRouter);
  app.use("/api/admin", adminRouter);

  app.use((_req, res) => fail(res, 404, "Route not found.", "NOT_FOUND"));

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(error);
    fail(res, 500, "Unexpected server error.", "SERVER_ERROR");
  });

  return app;
}
