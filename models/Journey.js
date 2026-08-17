const mongoose = require('mongoose');

const journeySchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Journey', journeySchema);