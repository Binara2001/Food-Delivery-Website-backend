const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/reviews.json');

// GET /api/reviews - Get all customer reviews
router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const reviews = JSON.parse(data);
    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    console.error('Error reading reviews data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch reviews'
    });
  }
});

// GET /api/reviews/:id - Get single review
router.get('/:id', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const reviews = JSON.parse(data);
    const review = reviews.find(item => item.id === parseInt(req.params.id));
    
    if (!review) {
      return res.status(404).json({
        success: false,
        error: 'Review not found'
      });
    }

    res.json({
      success: true,
      data: review
    });
  } catch (error) {
    console.error('Error reading reviews data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch review'
    });
  }
});

module.exports = router;