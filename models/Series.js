const mongoose = require('mongoose');

const seriesSchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Series', seriesSchema);