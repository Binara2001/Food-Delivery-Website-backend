const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/specials.json');

// GET /api/specials - Get all special food items
router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const specials = JSON.parse(data);
    res.json({
      success: true,
      count: specials.length,
      data: specials
    });
  } catch (error) {
    console.error('Error reading specials data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch special items'
    });
  }
});

// GET /api/specials/:id - Get single special item
router.get('/:id', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const specials = JSON.parse(data);
    const special = specials.find(item => item.id === parseInt(req.params.id));
    
    if (!special) {
      return res.status(404).json({
        success: false,
        error: 'Special item not found'
      });
    }

    res.json({
      success: true,
      data: special
    });
  } catch (error) {
    console.error('Error reading specials data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch special item'
    });
  }
});

module.exports = router;