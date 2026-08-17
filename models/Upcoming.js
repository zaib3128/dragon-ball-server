const mongoose = require('mongoose');

const upcomingSchema = new mongoose.Schema(
  {},
  { strict: false, timestamps: true, id: false }
);

module.exports = mongoose.model('Upcoming', upcomingSchema);