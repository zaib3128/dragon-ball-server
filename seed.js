require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const Character = require('./models/Character');
const Location = require('./models/Location');
const Journey = require('./models/Journey');
const Series = require('./models/Series');
const Movie = require('./models/Movie');
const Upcoming = require('./models/Upcoming');

const charactersData = require('./data/charactersData');
const { locations, journeys } = require('./data/locations');
const seriesData = require('./data/series');
const moviesData = require('./data/movies');
const upcomingData = require('./data/upcoming');

const seed = async () => {
  await connectDB();

  try {
    // dropCollection (not deleteMany) so any stale indexes from earlier
    // schema versions get removed too, not just the documents
    const dropIfExists = async (modelName) => {
      try {
        await mongoose.connection.db.dropCollection(modelName);
      } catch (err) {
        if (err.codeName !== 'NamespaceNotFound') throw err;
      }
    };
    await dropIfExists('characters');
    await dropIfExists('locations');
    await dropIfExists('journeys');
    await dropIfExists('series');
    await dropIfExists('movies');
    await dropIfExists('upcomings');

    // journeys is an object keyed by id (e.g. 'dragon-ball': {...}),
    // not an array — convert to an array of docs, keeping the key as `id`
    const journeysArray = Object.entries(journeys).map(([id, data]) => ({
      id,
      ...data,
    }));

    await Character.insertMany(charactersData);
    await Location.insertMany(locations);
    await Journey.insertMany(journeysArray);
    await Series.insertMany(seriesData);
    await Movie.insertMany(moviesData);
    await Upcoming.insertMany(upcomingData);

    console.log('Seed complete:');
    console.log(`  Characters: ${charactersData.length}`);
    console.log(`  Locations: ${locations.length}`);
    console.log(`  Journeys: ${journeysArray.length}`);
    console.log(`  Series: ${seriesData.length}`);
    console.log(`  Movies: ${moviesData.length}`);
    console.log(`  Upcoming: ${upcomingData.length}`);

    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seed();