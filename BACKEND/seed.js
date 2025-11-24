const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const MONGO_URI =  process.env.MONGO_URI;
const sampleProducts = [
  { id: 'p1', name: 'Smartphone Max 20', category: 'Electronics', price: 799, rating: 4.5, image: 'https://via.placeholder.com/200?text=Smartphone+Max+20' },
  { id: 'p2', name: 'Noise Cancelling Headphones', category: 'Electronics', price: 199, rating: 4.2, image: 'https://via.placeholder.com/200?text=Headphones' },
  { id: 'p3', name: 'Ultra HD Smart TV 55"', category: 'Electronics', price: 999, rating: 4.6, image: 'https://via.placeholder.com/200?text=Smart+TV' },
  { id: 'p4', name: 'Running Shoes Pro', category: 'Fashion', price: 120, rating: 4.1, image: 'https://via.placeholder.com/200?text=Running+Shoes' },
  { id: 'p5', name: 'Cotton T-Shirt', category: 'Fashion', price: 25, rating: 4.0, image: 'https://via.placeholder.com/200?text=T-Shirt' },
  { id: 'p6', name: 'Espresso Coffee Maker', category: 'Home Appliances', price: 89, rating: 3.9, image: 'https://via.placeholder.com/200?text=Coffee+Maker' },
  { id: 'p7', name: 'Blender Pro 500', category: 'Home Appliances', price: 59, rating: 4.0, image: 'https://via.placeholder.com/200?text=Blender' },
  { id: 'p8', name: 'Gaming Laptop XR', category: 'Electronics', price: 1499, rating: 4.7, image: 'https://via.placeholder.com/200?text=Gaming+Laptop' },
  { id: 'p9', name: 'Smartphone Mini 12', category: 'Electronics', price: 499, rating: 4.0, image: 'https://via.placeholder.com/200?text=Smartphone+Mini+12' },
  { id: 'p10', name: 'Office Chair Comfort', category: 'Furniture', price: 199, rating: 4.3, image: 'https://via.placeholder.com/200?text=Office+Chair' },
  { id: 'p11', name: 'Wooden Coffee Table', category: 'Furniture', price: 249, rating: 4.2, image: 'https://via.placeholder.com/200?text=Coffee+Table' },
  { id: 'p12', name: '4K Action Camera', category: 'Electronics', price: 299, rating: 4.1, image: 'https://via.placeholder.com/200?text=Action+Camera' },
  { id: 'p13', name: 'Fitness Tracker Band', category: 'Electronics', price: 59, rating: 3.8, image: 'https://via.placeholder.com/200?text=Fitness+Band' },
  { id: 'p14', name: 'Leather Wallet', category: 'Fashion', price: 35, rating: 4.4, image: 'https://via.placeholder.com/200?text=Wallet' },
  { id: 'p15', name: 'Waterproof Speaker', category: 'Electronics', price: 79, rating: 4.0, image: 'https://via.placeholder.com/200?text=Speaker' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB for seeding');

    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('Seeded products:', sampleProducts.length);
    process.exit(0);
  } catch (err) {
    console.error('Seeding error', err);
    process.exit(1);
  }
}

seed();
