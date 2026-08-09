const healthService = require('./health.service');

const getHealth = (req, res) => {
  const health = healthService.getHealthStatus();

  res.status(200).json(health);
};

module.exports = {
  getHealth,
};