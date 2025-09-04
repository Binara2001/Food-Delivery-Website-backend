const express = require('express');
const cors = require('cors');
const path = require('path');

// Import route modules
const specialsRoutes = require('./routes/specials');
const popularRoutes = require('./routes/popular');
const galleryRoutes = require('./routes/gallery');
const reviewsRoutes = require('./routes/reviews');
const ordersRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/specials', specialsRoutes);
app.use('/api/popular', popularRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/orders', ordersRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Food Delivery Backend is running!' });
});

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Food Delivery API',
    version: '1.0.0',
    endpoints: {
      specials: '/api/specials',
      popular: '/api/popular',
      gallery: '/api/gallery',
      reviews: '/api/reviews',
      orders: '/api/orders'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Food Delivery Backend running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
});