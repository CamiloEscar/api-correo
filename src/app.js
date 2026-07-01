const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const rateLimitMiddleware = require('./middlewares/rateLimit.middleware');
const errorMiddleware = require('./middlewares/error.middleware');
const trackingRoutes = require('./routes/tracking.routes');
const cpaRoutes = require('./routes/cpa.routes');
const shippingRoutes = require('./routes/shipping.routes');
const logger = require('./utils/logger');

const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Middleware de Rate Limiting
app.use('/api/', rateLimitMiddleware);

// Swagger Options
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Correo Argentino Tracking API',
      version: '1.0.0',
      description: 'API no oficial para consultar el estado de envíos de Correo Argentino.',
      contact: {
        name: 'Proyecto Comunitario'
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de Desarrollo'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


// Rutas de la API
app.get('/', (req, res) => {
  res.send('Correo Argentino API. Visita /api-docs para la documentación.');
});
app.use('/api/tracking', trackingRoutes);
app.use('/api/cpa', cpaRoutes);
app.use('/api/shipping', shippingRoutes);

// Middleware de manejo de errores (debe ir al final)
app.use(errorMiddleware);

// Middleware para rutas no encontradas
app.use((req, res, next) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

module.exports = app;
