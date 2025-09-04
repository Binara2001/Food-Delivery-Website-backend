const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/gallery.json');

// GET /api/gallery - Get all gallery items
router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const gallery = JSON.parse(data);
    res.json({
      success: true,
      count: gallery.length,
      data: gallery
    });
  } catch (error) {
    console.error('Error reading gallery data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch gallery items'
    });
  }
});

// GET /api/gallery/:id - Get single gallery item
router.get('/:id', (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    const gallery = JSON.parse(data);
    const item = gallery.find(item => item.id === parseInt(req.params.id));
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Gallery item not found'
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error reading gallery data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch gallery item'
    });
  }
});

module.exports = router;