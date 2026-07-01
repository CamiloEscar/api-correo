require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');
const redisClient = require('./utils/redisClient');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`Servidor corriendo en el puerto ${PORT}`);
  logger.info(`Documentación de la API disponible en http://localhost:${PORT}/api-docs`);
  if (redisClient.isReady) {
    logger.info('Conectado a Redis y cache habilitada.');
  } else {
    logger.warn('Redis no está conectado, la cache está deshabilitada.');
  }
});

// Manejo de cierre gracefully
process.on('SIGTERM', () => {
  logger.info('Cerrando servidor (SIGTERM)...');
  server.close(() => {
    if (redisClient.isReady) {
      redisClient.quit();
    }
    process.exit(0);
  });
});
