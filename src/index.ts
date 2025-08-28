import express from "express";
import cors from "cors";
import recommendationRoutes from "./routes/recommendations";
import cultureRoutes from "./routes/cultures";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger/swaggerConfig";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use("/api", recommendationRoutes);
app.use("/api", cultureRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
