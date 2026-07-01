const winston = require('winston');

const { combine, timestamp, json, colorize, align, printf } = winston.format;

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    json()
  ),
  transports: [
    // En un entorno real, aquí se podrían añadir transportes para archivos o servicios de logging
    // new winston.transports.File({ filename: 'error.log', level: 'error' }),
    // new winston.transports.File({ filename: 'combined.log' }),
  ],
});

// Si no estamos en producción, loguear a la consola con un formato más amigable
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: combine(
      colorize({ all: true }),
      align(),
      printf((info) => `[${info.timestamp}] ${info.level}: ${info.message}`)
    ),
  }));
} else {
    // En producción, usar el formato JSON en la consola
    logger.add(new winston.transports.Console());
}

module.exports = logger;
