const cpaService = require('../services/cpa.service');
const logger = require('../utils/logger');

const lookupCPA = async (req, res, next) => {
  const { provincia, localidad, calle, altura } = req.body;

  if (!provincia || !localidad || !calle || !altura) {
    return res.status(400).json({ message: 'Provincia, localidad, calle y altura son campos requeridos.' });
  }

  try {
    const cpaInfo = await cpaService.lookupCPA(provincia, localidad, calle, altura);
    res.json(cpaInfo);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  lookupCPA,
};
