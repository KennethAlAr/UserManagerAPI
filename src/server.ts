import express, { Request, Response, NextFunction } from "express";
import { healthRouter } from "./routes/health.routes";
import { authRouter } from "./routes/auth.routes";
import { userRouter } from "./routes/user.routes"
import { AppError } from "./errors/AppError";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: "http://localhost:3001"
  })
);

app.use(express.json());
app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

function notFoundMiddleware(req: Request, res: Response, next: NextFunction) {
  next(
    new AppError(`No existe la ruta ${req.method} ${req.originalUrl}`, 404, {
      method: req.method,
      path: req.originalUrl
    })
  );
}

function errorMiddleware(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const details = isAppError ? err.details : undefined;

  return res.status(statusCode).json({
    error: isAppError ? err.message : "Error interno del servidor",
    statusCode,
    details,
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString()
  });
}

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});