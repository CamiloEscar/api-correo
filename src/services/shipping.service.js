const logger = require('../utils/logger');
const shippingZones = require('../data/shippingZones.json');

/**
 * Calculates a simulated shipping cost based on provided parameters.
 * This implementation uses internal logic and a mock data file to mimic real-world cost calculation
 * without relying on a large external data file or an actual Correo Argentino API.
 * @param {string} postalCode - The destination postal code (e.g., 'C1000', 'B7600').
 * @param {number} weight - The weight of the package in kg.
 * @param {object} dimensions - Object containing length, width, and height in cm.
 * @param {number} dimensions.length
 * @param {number} dimensions.width
 * @param {number} dimensions.height
 * @returns {number} The calculated shipping cost.
 */
exports.calculateCost = (postalCode, weight, dimensions) => {
    logger.info(`Calculating simulated shipping cost for postalCode: ${postalCode}, weight: ${weight}kg, dimensions: ${JSON.stringify(dimensions)}cm`);

    let cost = 0;
    let zoneSurcharge = 0;
    const defaultSurcharge = 700; // Default for unmatched postal codes

    // Try to find a specific city match first
    let matchedCity = null;
    for (const zone of shippingZones) {
        matchedCity = zone.cities.find(city => city.postalCode === postalCode);
        if (matchedCity) {
            zoneSurcharge = matchedCity.baseSurcharge;
            logger.info(`Matched specific city: ${matchedCity.name} (${matchedCity.postalCode})`);
            break;
        }
    }

    // If no specific city match, try to find a province match by prefix
    if (!matchedCity) {
        const postalCodePrefix = postalCode ? postalCode.charAt(0).toUpperCase() : '';
        const matchedZone = shippingZones.find(zone => zone.codePrefix === postalCodePrefix);
        if (matchedZone) {
            // Use the surcharge of the first city in that province as a proxy for province-level surcharge
            zoneSurcharge = matchedZone.cities[0] ? matchedZone.cities[0].baseSurcharge : defaultSurcharge;
            logger.info(`Matched province by prefix: ${matchedZone.province} (${postalCodePrefix})`);
        } else {
            zoneSurcharge = defaultSurcharge;
            logger.warn(`No specific city or province match for postal code ${postalCode}. Using default surcharge.`);
        }
    }

    // Base cost (e.g., handling fee)
    cost += 500; // ARS

    // Cost based on weight (e.g., ARS per kg)
    const weightCostPerKg = 150;
    cost += weight * weightCostPerKg;

    // Cost based on volume (simple approximation: length * width * height in cm^3, then convert to a cost factor)
    const volume = dimensions.length * dimensions.width * dimensions.height;
    const volumeCostFactor = 0.05; // ARS per cubic cm (scaled down)
    cost += (volume / 1000) * volumeCostFactor; // Divide by 1000 to make it more reasonable for cm^3

    // Add the determined zone surcharge
    cost += zoneSurcharge;

    // Apply a small random factor for more realistic variation (optional)
    cost *= (1 + (Math.random() * 0.1 - 0.05)); // +/- 5% variation

    // Ensure cost is positive and format to 2 decimal places
    const finalCost = parseFloat(Math.max(0, cost).toFixed(2));

    logger.info(`Simulated shipping cost calculated: ${finalCost} ARS`);
    return finalCost;
};
