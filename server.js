const dotenv = require('dotenv');
dotenv.config({ quiet: true });
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB!`);
});

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const Car = require('./models/Car');

/*
  Credit: geeksforgeeks:
  https://www.geeksforgeeks.org/mongodb/how-to-paginate-with-mongoose-in-node-js/#

// to fetch the cars and paginate the data
const getCars = async (req, res) => {
  const { cursor, limit = 25 } = req.query;
  let query = {};

  // If a cursor is provided, add it to the query
  if (cursor) {
    query._id = { $gt: cursor };
  }

  // Fetch cars using the cursor-based query
  const cars = await Car.find(query).limit(Number(limit));

  // Extract the next and previous cursor from the result
  const prevCursor = cursor && cars.length > 0 ? cars[0]._id : null;
  const nextCursor = cars.length > 0 ? cars[cars.length - 1]._id : null;

  // Return the paginated data
  return res.status(200).json({
    status: 200,
    nextCursor,
    prevCursor,
    totalResults: cars.length,
    cars,
  });
}

app.get('/cars', getCars); // <== paginate / infinite scroll
*/

// READ - GET - /cars
app.get('/cars', async (req, res) => {
  // Add a message to test the route
  const foundCars = await Car.find().limit(50); // need to limit, there's over 10K
  res.json(foundCars);
});

// CREATE - POST - /cars
app.post('/cars', async (req, res) => {
  const createdCar = await Car.create(req.body);
  res.json(createdCar)
});

// DELETE - DELETE - /cars:carId
app.delete('/cars/:carId', async (req, res) => {
  // Add a message to test the route
  const deletedCar = await Car.findByIdAndDelete(req.params.carId);
  res.json(deletedCar);
});

// UPDATE - PUT - /cars/:carId
app.put('/cars/:carId', async (req, res) => {
  // Add { new: true } as the third argument
  const updatedCar = await Car.findByIdAndUpdate(
    req.params.carId,
    req.body,
    { new: true }
  );
  res.json(updatedCar);
});

app.listen(3000, () => {
  console.log(`Listening on port 3000`);
});