
import { Router } from "express";
import { AiController } from "../controllers/ai.controller.js";

const aiRouter = Router();

// Endpoint as requested: /api/ai/promote
aiRouter.post("/promote", AiController.processPromote);

export default aiRouter;
