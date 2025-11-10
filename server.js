const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connect', () => {
  console.log(`Connected to MongoDB ${process.env.MONGODB_URI}`);
});

app.use(cors());
app.use(express.json());
app.use(morgan());

app.listen(3000, () => {
  console.log(`Listening on port 3000`);
});