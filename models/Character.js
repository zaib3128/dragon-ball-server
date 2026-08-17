const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Character', characterSchema);