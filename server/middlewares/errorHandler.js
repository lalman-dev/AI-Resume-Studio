export const notFound = (_req, res) =>
  res.status(404).json({ message: "Route not found" });

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  const status =
    err.status || err.statusCode || (err.name === "MulterError" ? 400 : 500);

  if (status >= 500) console.error(err);

  res.status(status).json({
    message: status >= 500 ? "Internal server error" : err.message,
  });
};
