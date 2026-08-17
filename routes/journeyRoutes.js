const express = require('express');
const router = express.Router();
const { getAllLocations, getAllJourneys } = require('../controllers/journeyController');

router.get('/locations', getAllLocations);
router.get('/journeys', getAllJourneys);

module.exports = router;