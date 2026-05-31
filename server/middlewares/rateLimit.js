import rateLimit from "express-rate-limit";

export const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    message: "Too many AI requests, please wait a moment and try again",
  },
  standardHeaders: true,
  legacyHeaders: false,
});