const Upcoming = require('../models/Upcoming');

const getAllUpcoming = async (req, res) => {
  const upcoming = await Upcoming.find();
  res.json(upcoming);
};

module.exports = { getAllUpcoming };