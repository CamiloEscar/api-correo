const logger = require('../utils/logger');

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Ha ocurrido un error inesperado en el servidor.';

  logger.error(`[${statusCode}] ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  
  // No exponer detalles del error en producción
  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
      return res.status(500).json({ message: 'Error interno del servidor.' });
  }

  res.status(statusCode).json({ message });
};

module.exports = errorMiddleware;
