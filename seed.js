const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  duration: { type: String },
  rating: { type: Number, default: 4.8 }
});

module.exports = mongoose.model('Service', serviceSchema);
