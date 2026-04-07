
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options: swaggerJsDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Express TypeScript Layered API Documentation",
      version: "1.0.0",
      description: "Swagger documentation for my Layered Microservice API",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  // Support for both source and compiled files
  apis: ["./src/controllers/*.ts", "./src/routes/*.ts", "./dist/controllers/*.js"],
};

const swaggerSpec = swaggerJsDoc(options);

export const setupSwagger = (app: Express): void => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("Swagger UI available at http://localhost:3000/api-docs");
};
