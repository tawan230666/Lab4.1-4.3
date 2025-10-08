const express = require('express');
const cors = require('cors');
const path = require('path');

const foodRoutes = require('./routes/foods');
const logger = require('./middleware/logger');

const fs = require('fs');
const FOODS_FILE = path.join(__dirname, 'data/foods.json');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(logger);

// Root
app.get('/', (req, res) => {
  res.json({
    message: '🍜 Welcome to Food API!',
    version: '1.0.0',
    endpoints: {
      foods: '/api/foods',
      sampleSearch: '/api/foods?search=ผัด',
      sampleCategory: '/api/foods?category=แกง',
      sampleSpicy: '/api/foods?maxSpicy=3',
      vegetarian: '/api/foods?vegetarian=true',
      docs: '/api/docs',
      stats: '/api/stats',
      random: '/api/foods/random/item'
    }
  });
});

// Mount routes
app.use('/api/foods', foodRoutes);

// /api/docs
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Food API Documentation',
    version: '1.0.0',
    base: '/',
    endpoints: {
      'GET /api/foods': 'ดึงรายการอาหารทั้งหมด (รองรับ search, category, maxSpicy, vegetarian, available, maxPrice)',
      'GET /api/foods/:id': 'ดึงอาหารตาม ID',
      'GET /api/foods/category/:category': 'ดึงอาหารตามหมวด (partial match)',
      'GET /api/foods/random/item': 'ดึงอาหารแบบสุ่ม 1 รายการ',
      'GET /api/stats': 'ดูสถิติเมนู (รวม, แยกตามหมวด/มังสวิรัติ/ความเผ็ด/ราคา)'
    },
    examples: {
      search: '/api/foods?search=ผัด',
      spicy: '/api/foods?maxSpicy=3',
      vegetarian: '/api/foods?vegetarian=true',
      under100: '/api/foods?maxPrice=100'
    }
  });
});

// /api/stats
app.get('/api/stats', (req, res) => {
  try {
    const foods = JSON.parse(fs.readFileSync(FOODS_FILE, 'utf8'));

    const total = foods.length;
    const byCategory = foods.reduce((acc, f) => {
      acc[f.category] = (acc[f.category] || 0) + 1;
      return acc;
    }, {});
    const vegetarian = foods.filter(f => f.vegetarian).length;
    const available = foods.filter(f => f.available).length;
    const spicyDistribution = foods.reduce((acc, f) => {
      const k = String(f.spicyLevel);
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});
    const prices = foods.map(f => Number(f.price));
    const priceStats = {
      min: Math.min(...prices),
      max: Math.max(...prices),
      avg: Number((prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2))
    };

    res.json({
      success: true,
      total,
      available,
      vegetarian,
      byCategory,
      spicyDistribution,
      priceStats
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Error building stats' });
  }
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    requestedUrl: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Food API Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api/docs`);
});
