import { cultures } from "../data/cultures";
import { Culture } from "../models/CultureModel";

export function recommendCulture(temp: number, humidity: number, soil: string): Culture | undefined {
  return cultures.find((culture: Culture) =>
    temp >= culture.idealTemp[0] &&
    temp <= culture.idealTemp[1] &&
    humidity >= culture.idealHumidity[0] &&
    humidity <= culture.idealHumidity[1] &&
    culture.soilTypes.includes(soil.toLowerCase())
  );
}