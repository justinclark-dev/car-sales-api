/*
  Credit: ChatGPT
*/
const dotenv = require('dotenv');
dotenv.config({ quiet: true });

const mongoose = require('mongoose');
const Car = require('./models/Car.js');
const data = require("./data.js");

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);

  // Optional: start fresh
  // await mongoose.connection.dropDatabase();

  const cars = data.expandCars(); // builds the flat list for 2015–2025
  await Car.deleteMany({});  // optional: clear collection

  const result = await Car.insertMany(cars);
  console.log(`Inserted ${result.length} cars`);

  await mongoose.disconnect();
  console.log("Disconnected");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});