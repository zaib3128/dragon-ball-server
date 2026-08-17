const express = require('express');
const router = express.Router();
const {
  getAllCharacters,
  getCharacterById,
  getHomeCharacters,
} = require('../controllers/characterController');

router.get('/characters', getAllCharacters);
router.get('/characters/:id', getCharacterById);
router.get('/home-characters', getHomeCharacters);

module.exports = router;