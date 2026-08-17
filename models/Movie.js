const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Movie', movieSchema);