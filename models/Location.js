const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Location', locationSchema);