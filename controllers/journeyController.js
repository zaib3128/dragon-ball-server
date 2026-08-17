const Location = require('../models/Location');
const Journey = require('../models/Journey');

const getAllLocations = async (req, res) => {
  const locations = await Location.find();
  res.json(locations);
};

const getAllJourneys = async (req, res) => {
  const journeyDocs = await Journey.find();
  // Frontend (JourneyMap.jsx) expects an object keyed by id
  // (e.g. journeys['saiyan-saga']), not an array — rebuild that shape here
  // since MongoDB stores them as an array of documents.
  const journeys = {};
  journeyDocs.forEach((doc) => {
    const { id, _id, __v, createdAt, updatedAt, ...rest } = doc.toObject();
    journeys[id] = rest;
  });
  res.json(journeys);
};

module.exports = { getAllLocations, getAllJourneys };