const express = require('express');
const cpaController = require('../controllers/cpa.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: CPA
 *   description: API para la consulta de Códigos Postales Argentinos (CPA)
 */

/**
 * @swagger
 * /api/cpa-lookup:
 *   post:
 *     summary: Consulta el Código Postal Argentino (CPA) para una dirección dada.
 *     tags: [CPA]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - provincia
 *               - localidad
 *               - calle
 *               - altura
 *             properties:
 *               provincia:
 *                 type: string
 *                 example: "BUENOS AIRES"
 *                 description: Nombre de la provincia.
 *               localidad:
 *                 type: string
 *                 example: "LA PLATA"
 *                 description: Nombre de la localidad.
 *               calle:
 *                 type: string
 *                 example: "GALARZA"
 *                 description: Nombre de la calle.
 *               altura:
 *                 type: string
 *                 example: "825"
 *                 description: Altura de la dirección.
 *     responses:
 *       200:
 *         description: CPA encontrado con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 provincia:
 *                   type: string
 *                   example: "BUENOS AIRES"
 *                 localidad:
 *                   type: string
 *                   example: "LA PLATA"
 *                 calle:
 *                   type: string
 *                   example: "GALARZA"
 *                 altura:
 *                   type: string
 *                   example: "825"
 *                 cpa:
 *                   type: string
 *                   example: "B1900ABC"
 *                 recomendaciones:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: "Ingresá la dirección sin acentos ni apóstrofes."
 *                 notas:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: "El CPA está compuesto por un código alfanumérico de 8 caracteres..."
 *       400:
 *         description: Parámetros de entrada inválidos o faltantes.
 *       404:
 *         description: No se encontró el CPA para la dirección especificada.
 *       500:
 *         description: Error interno del servidor o al contactar el servicio de Correo Argentino.
 */
router.post('/', cpaController.lookupCPA);

module.exports = router;
