import swaggerJsdoc from "swagger-jsdoc";
import { config } from "./env.config";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "MA News Backend API",
      version: "1.0.0",
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
      },
    ],
  },

  apis: ["src/modules/**/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
