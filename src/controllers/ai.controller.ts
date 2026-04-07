
import { Request, Response, NextFunction } from "express";
import { DeepSeekService } from "../ai/ai.service.js";

export class AiController {
  /**
   * @swagger
   * /api/ai/promote:
   *   post:
   *     summary: Send a prompt to DeepSeek and get processed output
   *     tags: [AI]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               prompt:
   *                 type: string
   *                 example: Explain quantum computing in one sentence
   *     responses:
   *       200:
   *         description: AI Response
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 result:
   *                   type: string
   */
  static async processPromote(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        res.status(400).json({ message: "Prompt is required" });
        return;
      }

      const result = await DeepSeekService.generateAiOutput(prompt);
      res.status(200).json({ result });
    } catch (error) {
      next(error);
    }
  }
}
