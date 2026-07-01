const { Router } = require('express');
const shippingController = require('../controllers/shipping.controller');

const router = Router();

router.post('/calculate', shippingController.calculateShippingCost);

module.exports = router;
