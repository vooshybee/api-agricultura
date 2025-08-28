import { Request, Response } from "express";
import { recommendCulture } from "../services/RecommendationService";

export function getRecommendation(req: Request, res: Response) {
  const { temp, humidity, soil } = req.query;

  if (!temp || !humidity || !soil) {
    return res.status(400).json({ error: "Parâmetros faltando" });
  }

  const result = recommendCulture(Number(temp), Number(humidity), String(soil));

  if (!result) {
    return res.status(404).json({ message: "Nenhuma cultura recomendada" });
  }

  return res.json({ recommended: result.name });
}
