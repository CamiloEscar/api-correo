const shippingService = require('../services/shipping.service');
const logger = require('../utils/logger');

exports.calculateShippingCost = (req, res, next) => {
    try {
        const { postalCode, weight, dimensions } = req.body;

        // Basic validation
        if (!postalCode || !weight || !dimensions || !dimensions.length || !dimensions.width || !dimensions.height) {
            return res.status(400).json({ message: 'Missing required shipping parameters: postalCode, weight, length, width, height' });
        }

        const cost = shippingService.calculateCost(postalCode, weight, dimensions);
        res.json({ cost });
    } catch (error) {
        logger.error(`Error calculating shipping cost: ${error.message}`);
        next(error); // Pass error to error handling middleware
    }
};
