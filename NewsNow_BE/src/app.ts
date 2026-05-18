import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.config";
import { errorMiddleware } from "./middleware/error.middleware";
import newsRoutes from "./modules/news/news.routes";
import adsRoutes from "./modules/ads/ads.routes";

const app = express();
// Middleware
app.use(cors());
app.use(express.json());

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/news", newsRoutes);
app.use("/api/ads", adsRoutes);

app.use(errorMiddleware);

export default app;
