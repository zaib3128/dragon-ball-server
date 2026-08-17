const Character = require('../models/Character');

const getAllCharacters = async (req, res) => {
  const characters = await Character.find();
  res.json(characters);
};

const getCharacterById = async (req, res) => {
  const character = await Character.findOne({ id: req.params.id });
  if (!character) {
    return res.status(404).json({ message: 'Character not found' });
  }
  res.json(character);
};

const getHomeCharacters = async (req, res) => {
  // adjust the filter below to match however "home" characters were
  // selected in your old charactersData.js (e.g. a `featured` flag)
  const characters = await Character.find().limit(6);
  res.json(characters);
};

module.exports = { getAllCharacters, getCharacterById, getHomeCharacters };