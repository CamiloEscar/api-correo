const correoService = require('../services/correo.service');
const redisClient = require('../utils/redisClient');
const logger = require('../utils/logger');

const CACHE_EXPIRATION_SECONDS = 3600; // 1 hora

const getTrackingStatus = async (req, res, next) => {
  const { codigo } = req.params;

  // Validación de entrada
  if (!codigo) {
    // Este caso es manejado por la ruta de Express, pero es una buena práctica tenerlo.
    return res.status(400).json({ message: 'El código de seguimiento es requerido.' });
  }

  try {
    // 1. Intentar obtener desde la cache
    if (redisClient.isReady) {
      const cachedData = await redisClient.get(codigo);
      if (cachedData) {
        logger.info(`Cache HIT para el código: ${codigo}`);
        return res.json(JSON.parse(cachedData));
      }
      logger.info(`Cache MISS para el código: ${codigo}`);
    }

    // 2. Si no está en cache, hacer scraping
    const trackingInfo = await correoService.getTrackingInfo(codigo);

    // 3. Guardar en cache si Redis está disponible
    if (redisClient.isReady) {
      await redisClient.set(codigo, JSON.stringify(trackingInfo), {
        EX: CACHE_EXPIRATION_SECONDS,
      });
      logger.info(`Resultado para ${codigo} guardado en cache.`);
    }

    // 4. Enviar respuesta
    res.json(trackingInfo);
  } catch (error) {
    // Pasar el error al middleware de errores centralizado
    next(error);
  }
};

module.exports = {
  getTrackingStatus,
};
