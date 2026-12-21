import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./configs/db.js";
import { assertEnv } from "./configs/env.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import { aiLimiter } from "./middlewares/rateLimit.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
// Set TRUST_PROXY=1 behind a single reverse proxy so rate limits use real IPs.
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY));

app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);

app.get("/", (_req, res) => res.send("Server is live..."));
app.get("/health", (_req, res) =>
  res.json({ status: "ok", db: mongoose.connection.readyState === 1 }),
);

app.use("/api/users", userRouter);
app.use("/api/ai", aiLimiter, aiRouter);
app.use("/api/resumes", resumeRouter);

app.use(notFound);
app.use(errorHandler);

// Start server only after env and DB are ready
const start = async () => {
  try {
    assertEnv();
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received, shutting down`);
      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
    };
    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

start();
