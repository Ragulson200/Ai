
import express, { Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user.routes.js";
import aiRouter from "./routes/ai.routes.js";
import { setupSwagger } from "./config/swagger.js";
import { loggerMiddleware, errorMiddleware } from "./middlewares/common.middleware.js";

dotenv.config();

const app: Express = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

// Routes
app.use("/api/users", userRouter);
app.use("/api/ai", aiRouter);

// Swagger
setupSwagger(app);

// Error Middleware (should be last)
app.use(errorMiddleware);

export default app;
