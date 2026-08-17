const express = require('express');
const router = express.Router();
const { getAllUpcoming } = require('../controllers/upcomingController');

router.get('/upcoming', getAllUpcoming);

module.exports = router;