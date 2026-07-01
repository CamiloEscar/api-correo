const rateLimit = require('express-rate-limit');
const logger = require('../utils/logger');

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000; // 15 minutos
const max = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100; // 100 requests por ventana

const limiter = rateLimit({
  windowMs,
  max,
  standardHeaders: true, // Retorna la información del rate limit en los headers `RateLimit-*`
  legacyHeaders: false, // Deshabilita los headers `X-RateLimit-*`
  message: 'Demasiadas peticiones desde esta IP, por favor intente de nuevo más tarde.',
  handler: (req, res, next, options) => {
    logger.warn(`Rate limit excedido para la IP: ${req.ip}`);
    res.status(options.statusCode).send(options.message);
  },
});

module.exports = limiter;
