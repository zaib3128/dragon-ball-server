const Series = require('../models/Series');

const getAllSeries = async (req, res) => {
  const series = await Series.find();
  res.json(series);
};

module.exports = { getAllSeries };