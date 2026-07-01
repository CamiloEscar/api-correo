const axios = require('axios');
const cheerio = require('cheerio');
const logger = require('../utils/logger');

// URL base del sistema de tracking de Correo Argentino.
// NOTA: Esta URL puede cambiar y necesitará ser actualizada.
const TRACKING_URL = 'https://www.correoargentino.com.ar/formularios/e-commerce';

/**
 * Parsea una fecha en formato 'DD-MM-YYYY HH:MM' a un objeto Date de JS.
 * @param {string} dateString - La fecha en formato string.
 * @returns {Date | null} - El objeto Date o null si el formato es inválido.
 */
const parseDate = (dateString) => {
    const parts = dateString.match(/(\d{2})-(\d{2})-(\d{4}) (\d{2}):(\d{2})/);
    if (!parts) return null;
    // Formato de entrada: DD-MM-YYYY HH:MM -> YYYY-MM-DDTHH:MM:SS
    return new Date(`${parts[3]}-${parts[2]}-${parts[1]}T${parts[4]}:${parts[5]}:00`);
};


const getTrackingInfo = async (codigo) => {
  logger.info(`Iniciando scraping para el código: ${codigo}`);
  try {
    const response = await axios.post(TRACKING_URL, `obj_id=${codigo}`, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    const historial = [];
    const tableRows = $('#tabla_filtro tr.ng-scope');

    if (tableRows.length === 0) {
      logger.warn(`No se encontraron eventos para el código: ${codigo}. Puede ser inválido.`);
      throw { status: 404, message: 'El código de seguimiento no fue encontrado o es inválido.' };
    }

    tableRows.each((i, row) => {
      const fecha = $(row).find('td').eq(0).text().trim();
      const evento = $(row).find('td').eq(2).text().trim();
      if (fecha && evento) {
        historial.push({ fecha, evento });
      }
    });

    if (historial.length === 0) {
        throw { status: 404, message: 'El código de seguimiento no fue encontrado o es inválido.' };
    }

    const ultimoEvento = historial[0];
    const ultimaActualizacionDate = parseDate(ultimoEvento.fecha);

    const result = {
      codigo,
      estado: ultimoEvento.evento,
      ultima_actualizacion: ultimaActualizacionDate ? ultimaActualizacionDate.toISOString() : null,
      historial,
    };

    logger.info(`Scraping exitoso para el código: ${codigo}. Estado: ${result.estado}`);
    return result;

  } catch (error) {
    if (error.status === 404) {
        throw error;
    }
    logger.error(`Error durante el scraping para ${codigo}: ${error.message}`);
    throw { status: 500, message: 'Error al contactar el servicio de Correo Argentino.' };
  }
};

module.exports = {
  getTrackingInfo,
};
