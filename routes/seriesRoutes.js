const express = require('express');
const router = express.Router();
const { getAllSeries } = require('../controllers/seriesController');

router.get('/series', getAllSeries);

module.exports = router;