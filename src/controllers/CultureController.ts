import { Request, Response } from "express";
import { cultures } from "../data/cultures";

export function listCultures(req: Request, res: Response) {
  res.json(cultures);
}

export function addCulture(req: Request, res: Response) {
  const { name, idealTemp, idealHumidity, soilTypes } = req.body;

  if (!name || !idealTemp || !idealHumidity || !soilTypes) {
    return res.status(400).json({ error: "Dados incompletos" });
  }

  const exists = cultures.find(c => c.name.toLowerCase() === name.toLowerCase());
  if (exists) {
    return res.status(409).json({ error: "Cultura já existe" });
  }

  cultures.push({ name, idealTemp, idealHumidity, soilTypes });
  res.status(201).json({ message: "Cultura adicionada" });
}

export function deleteCulture(req: Request, res: Response) {
  const { name } = req.params;
  const index = cultures.findIndex(c => c.name.toLowerCase() === name.toLowerCase());

  if (index === -1) {
    return res.status(404).json({ error: "Cultura não encontrada" });
  }

  cultures.splice(index, 1);
  res.json({ message: "Cultura removida" });
}

export function updateCulture(req: Request, res: Response) {
  const { name } = req.params;
  const { idealTemp, idealHumidity, soilTypes } = req.body;

  const culture = cultures.find(c => c.name.toLowerCase() === name.toLowerCase());

  if (!culture) {
    return res.status(404).json({ error: "Cultura não encontrada" });
  }

  if (idealTemp) culture.idealTemp = idealTemp;
  if (idealHumidity) culture.idealHumidity = idealHumidity;
  if (soilTypes) culture.soilTypes = soilTypes;

  res.json({ message: "Cultura atualizada" });
}