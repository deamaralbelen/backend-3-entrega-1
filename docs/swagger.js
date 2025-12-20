import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mi API Backend III",
      version: "1.0.0",
      description: "Documentación de la API para la entrega final",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routers/*.router.js"],
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };