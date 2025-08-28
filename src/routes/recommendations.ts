import { Router } from "express";
import { getRecommendation } from "../controllers/RecommendationController";

const router = Router();

/**
 * @openapi
 * /api/recommendation:
 *   get:
 *     summary: Retorna recomendação de cultura
 *     parameters:
 *       - in: query
 *         name: temp
 *         schema:
 *           type: number
 *         required: true
 *       - in: query
 *         name: humidity
 *         schema:
 *           type: number
 *         required: true
 *       - in: query
 *         name: soil
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Cultura recomendada
 */
router.get("/recommendation", getRecommendation);

export default router;
