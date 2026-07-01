const axios = require('axios');
const cheerio = require('cheerio');
const logger = require('../utils/logger');

const CPA_FORM_URL = 'https://www.correoargentino.com.ar/formularios/cpa';

const lookupCPA = async (provincia, localidad, calle, altura) => {
  logger.info(`Buscando CPA para: ${calle} ${altura}, ${localidad}, ${provincia}`);
  try {
    const response = await axios.post(CPA_FORM_URL,
      `provincia=${encodeURIComponent(provincia)}&localidad=${encodeURIComponent(localidad)}&calle=${encodeURIComponent(calle)}&altura=${encodeURIComponent(altura)}&btn_consultar=Consultar`,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      }
    );

    const html = response.data;
    const $ = cheerio.load(html);

    const resultCPA = $('.resultado-cpa strong').text().trim();
    const resultCalle = $('.resultado-cpa').contents().filter(function(){
        return this.nodeType === 3; // Node.TEXT_NODE
    }).text().trim().split('\n')[0].replace(resultCPA, '').trim();

    const recomendaciones = [];
    $('.recomendaciones li').each((i, el) => {
      recomendaciones.push($(el).text().trim());
    });

    const notas = [];
    $('.sabias-que p').each((i, el) => {
      notas.push($(el).text().trim());
    });

    if (!resultCPA) {
      logger.warn(`No se encontró CPA para la dirección: ${calle} ${altura}, ${localidad}, ${provincia}`);
      throw { status: 404, message: 'No se encontró el CPA para la dirección especificada.' };
    }

    const cpaData = {
      provincia,
      localidad,
      calle: resultCalle.split(' ')[0] || calle, // Intenta extraer la calle del resultado, sino usa la original
      altura: resultCalle.split(' ')[1] || altura, // Intenta extraer la altura del resultado, sino usa la original
      cpa: resultCPA,
      recomendaciones: recomendaciones.length > 0 ? recomendaciones : undefined,
      notas: notas.length > 0 ? notas : undefined,
    };

    logger.info(`CPA encontrado para ${calle} ${altura}, ${localidad}, ${provincia}: ${resultCPA}`);
    return cpaData;

  } catch (error) {
    logger.error(`Error durante la consulta de CPA para ${calle} ${altura}, ${localidad}, ${provincia}: ${error.message}`);
    if (error.status) {
      throw error;
    }
    throw { status: 500, message: 'Error al contactar el servicio de Correo Argentino para la consulta de CPA.' };
  }
};

module.exports = {
  lookupCPA,
};
