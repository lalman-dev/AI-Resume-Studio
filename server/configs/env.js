const REQUIRED = ["JWT_SECRET", "MONGODB_URI", "OPENAI_API_KEY", "OPENAI_MODEL"];

/** Fail fast with a readable message instead of crashing on first request. */
export const assertEnv = () => {
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }
};
