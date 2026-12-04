import swaggerJSDoc from 'swagger-jsdoc';
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API EloLink',
      version: '1.0.0',
      description: 'Documentação da API REST do EloLink (Porto Digital - PI)',
    },
    servers: [
      {
        url: '/',
        description: 'Servidor Atual',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'EloLink API',
      version: '1.0.0',
      description: 'Documentação da API do EloLink',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js'],
});

export default swaggerSpec;