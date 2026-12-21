/** Parse the first JSON object in an LLM reply, tolerating ```json fences. */
export const extractJson = (text) => {
  if (typeof text !== "string") throw new Error("Empty model response");
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) {
    throw new Error("No JSON object in model response");
  }
  return JSON.parse(text.slice(start, end + 1));
};
