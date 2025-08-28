import { Router } from "express";
import {
  listCultures,
  addCulture,
  deleteCulture,
  updateCulture,
} from "../controllers/CultureController";

const router = Router();

/**
 * @openapi
 * /api/cultures:
 *   get:
 *     summary: Lista todas as culturas cadastradas
 *     responses:
 *       200:
 *         description: Lista de culturas
 */
router.get("/cultures", listCultures);

/**
 * @openapi
 * /api/cultures:
 *   post:
 *     summary: Adiciona uma nova cultura
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               idealTemp:
 *                 type: array
 *                 items:
 *                   type: number
 *               idealHumidity:
 *                 type: array
 *                 items:
 *                   type: number
 *               soilTypes:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Cultura adicionada com sucesso
 */
router.post("/cultures", addCulture);

/**
 * @openapi
 * /api/cultures/{name}:
 *   delete:
 *     summary: Remove uma cultura pelo nome
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cultura removida
 */
router.delete("/cultures/:name", deleteCulture);

/**
 * @openapi
 * /api/cultures/{name}:
 *   put:
 *     summary: Atualiza uma cultura existente
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idealTemp:
 *                 type: array
 *                 items:
 *                   type: number
 *               idealHumidity:
 *                 type: array
 *                 items:
 *                   type: number
 *               soilTypes:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Cultura atualizada
 */
router.put("/cultures/:name", updateCulture);

export default router;
