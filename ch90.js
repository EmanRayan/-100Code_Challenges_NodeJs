import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const app = express();

const specs = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API",
      version: "1.0.0"
    }
  },
  apis: []
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(specs));

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
  console.log("Swagger docs available at http://localhost:3001/docs");
});
