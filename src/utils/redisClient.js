const redis = require('redis');
const logger = require('./logger');

const redisUrl = process.env.REDIS_URL;
let redisClient = {};

if (redisUrl) {
  redisClient = redis.createClient({
    url: redisUrl,
  });

  redisClient.on('error', (err) => logger.error('Error en el cliente de Redis', err));
  redisClient.on('connect', () => logger.info('Cliente de Redis conectado'));
  redisClient.on('ready', () => logger.info('Cliente de Redis listo para usar'));
  redisClient.on('end', () => logger.info('Cliente de Redis desconectado'));

  // Conectar al cliente
  (async () => {
    try {
      await redisClient.connect();
    } catch (err) {
      logger.error('No se pudo conectar a Redis:', err);
    }
  })();

} else {
  // Mockear el cliente si no hay URL para que la app no falle
  redisClient = {
    isReady: false,
    get: async () => null,
    set: async () => {},
    on: () => {},
    connect: async () => {},
    quit: () => {}
  };
}

module.exports = redisClient;
