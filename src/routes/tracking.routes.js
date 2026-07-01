const express = require('express');
const trackingController = require('../controllers/tracking.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tracking
 *   description: API para el seguimiento de envíos
 */

/**
 * @swagger
 * /api/tracking/{codigo}:
 *   get:
 *     summary: Obtiene el estado de un envío por su código de seguimiento.
 *     tags: [Tracking]
 *     parameters:
 *       - in: path
 *         name: codigo
 *         schema:
 *           type: string
 *         required: true
 *         description: El código de seguimiento del envío.
 *     responses:
 *       200:
 *         description: Información del envío obtenida con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 codigo:
 *                   type: string
 *                   example: "AR123456789"
 *                 estado:
 *                   type: string
 *                   example: "ENTREGADO"
 *                 ultima_actualizacion:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-05-21T15:30:00.000Z"
 *                 historial:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       fecha:
 *                         type: string
 *                         example: "21-05-2024 12:30"
 *                       evento:
 *                         type: string
 *                         example: "INTENTO DE ENTREGA"
 *       400:
 *         description: El código de seguimiento es inválido o no fue provisto.
 *       404:
 *         description: El código de seguimiento no fue encontrado.
 *       429:
 *         description: Demasiadas peticiones. Límite de tasa alcanzado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:codigo', trackingController.getTrackingStatus);

module.exports = router;
