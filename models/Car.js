const mongoose = require('mongoose');

const carSchema = mongoose.Schema({
  name: String,
  make: String,
  model: String,
  trim: String,
  Year: Number,
  color: String,
});

const Car = mongoose.model('Car', carSchema);

module.exports = Car;