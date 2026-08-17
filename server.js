require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const characterRoutes = require('./routes/characterRoutes');
const journeyRoutes = require('./routes/journeyRoutes');
const seriesRoutes = require('./routes/seriesRoutes');
const movieRoutes = require('./routes/movieRoutes');
const upcomingRoutes = require('./routes/upcomingRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api', characterRoutes);
app.use('/api', journeyRoutes);
app.use('/api', seriesRoutes);
app.use('/api', movieRoutes);
app.use('/api', upcomingRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;