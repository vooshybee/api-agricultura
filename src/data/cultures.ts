import { Culture } from "../models/CultureModel";

export const cultures: Culture[] = [
  {
    name: "Milho",
    idealTemp: [20, 30],
    idealHumidity: [60, 80],
    soilTypes: ["argiloso", "arenoso"]
  },
  {
    name: "Soja",
    idealTemp: [22, 28],
    idealHumidity: [55, 75],
    soilTypes: ["argiloso"]
  },
  {
    name: "Arroz",
    idealTemp: [24, 32],
    idealHumidity: [70, 90],
    soilTypes: ["hidromórfico"]
  }
];
