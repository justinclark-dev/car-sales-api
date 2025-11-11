const mongoose = require('mongoose');

const carSchema = mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: String, required: true },
  trim: String,
  color: String,
});

const Car = mongoose.model('Car', carSchema);

module.exports = Car;