const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/popular.json');

// GET /api/popular - Get all popular food items
router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const popular = JSON.parse(data);
    res.json({
      success: true,
      count: popular.length,
      data: popular
    });
  } catch (error) {
    console.error('Error reading popular data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch popular items'
    });
  }
});

// GET /api/popular/:id - Get single popular item
router.get('/:id', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const popular = JSON.parse(data);
    const item = popular.find(item => item.id === parseInt(req.params.id));
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Popular item not found'
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error reading popular data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch popular item'
    });
  }
});

module.exports = router;