const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/camera-store';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB connection error:', err));

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.get('/api/products', (req, res) => {
  const products = [
    {
      _id: '1',
      name: 'Canon EOS R5',
      price: 325000,
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500',
      category: 'Cameras',
      featured: true
    },
    {
      _id: '2',
      name: 'Sony A7 IV',
      price: 210000,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
      category: 'Cameras',
      featured: true
    },
    {
      _id: '3',
      name: 'Nikon Z9',
      price: 460000,
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500',
      category: 'Cameras',
      featured: true
    },
    {
      _id: '4',
      name: 'Fujifilm X-T5',
      price: 140000,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
      category: 'Cameras',
      featured: true
    }
  ];
  res.json(products);
});

app.get('/api/categories', (req, res) => {
  const categories = [
    {
      _id: '1',
      name: 'DSLR Cameras',
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
      description: 'Professional DSLR cameras for every photographer'
    },
    {
      _id: '2',
      name: 'Lenses',
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
      description: 'High-quality lenses for all camera types'
    },
    {
      _id: '3',
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
      description: 'Essential accessories for photography'
    }
  ];
  res.json(categories);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

