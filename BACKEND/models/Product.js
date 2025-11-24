const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  id: { type: String },
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number },
  rating: { type: Number },
  image: { type: String }
});

module.exports = mongoose.model('Product', ProductSchema);
