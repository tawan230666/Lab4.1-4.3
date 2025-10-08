const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const FOODS_FILE = path.join(__dirname, '../data/foods.json');

// อ่านข้อมูลอาหารจากไฟล์
const loadFoods = () => {
  try {
    const data = fs.readFileSync(FOODS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading foods:', error);
    return [];
  }
};

// แปลงสตริง "true/false" -> boolean (ถ้าไม่ใช่ก็คืนค่า null)
const parseBool = (v) => {
  if (v === undefined) return null;
  if (typeof v === 'boolean') return v;
  const s = String(v).toLowerCase();
  if (s === 'true') return true;
  if (s === 'false') return false;
  return null;
};

// GET /api/foods  (รองรับ filtering)
router.get('/', (req, res) => {
  try {
    let foods = loadFoods();

    const {
      search,        // ค้นหาใน name/description/ingredients
      category,      // กรองตามหมวด (exact หรือ partial)
      maxSpicy,      // <= ระดับเผ็ด
      vegetarian,    // true/false
      available,     // true/false
      maxPrice       // <= ราคา
    } = req.query;

    // search
    if (search) {
      const q = String(search).toLowerCase();
      foods = foods.filter(f =>
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        (Array.isArray(f.ingredients) && f.ingredients.join(' ').toLowerCase().includes(q))
      );
    }

    // category (partial match เพื่อความยืดหยุ่น)
    if (category) {
      const c = String(category).toLowerCase();
      foods = foods.filter(f => f.category.toLowerCase().includes(c));
    }

    // maxSpicy
    if (maxSpicy !== undefined) {
      const max = Number(maxSpicy);
      if (!Number.isNaN(max)) {
        foods = foods.filter(f => Number(f.spicyLevel) <= max);
      }
    }

    // vegetarian
    const veg = parseBool(vegetarian);
    if (veg !== null) {
      foods = foods.filter(f => Boolean(f.vegetarian) === veg);
    }

    // available
    const avail = parseBool(available);
    if (avail !== null) {
      foods = foods.filter(f => Boolean(f.available) === avail);
    }

    // maxPrice
    if (maxPrice !== undefined) {
      const mp = Number(maxPrice);
      if (!Number.isNaN(mp)) {
        foods = foods.filter(f => Number(f.price) <= mp);
      }
    }

    res.json({
      success: true,
      total: foods.length,
      data: foods,
      filters: {
        search: search ?? null,
        category: category ?? null,
        maxSpicy: maxSpicy ?? null,
        vegetarian: vegetarian ?? null,
        available: available ?? null,
        maxPrice: maxPrice ?? null
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error fetching foods' });
  }
});

// GET /api/foods/:id
router.get('/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const foods = loadFoods();
    const found = foods.find(f => f.id === id);
    if (!found) return res.status(404).json({ success: false, message: 'Food not found' });
    res.json({ success: true, data: found });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching food' });
  }
});

// GET /api/foods/category/:category
router.get('/category/:category', (req, res) => {
  try {
    const key = String(req.params.category).toLowerCase();
    const foods = loadFoods().filter(f => f.category.toLowerCase().includes(key));
    res.json({ success: true, total: foods.length, data: foods });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching category' });
  }
});

// GET /api/foods/random  (สุ่ม 1 รายการ)
router.get('/random/item', (req, res) => {
  try {
    const foods = loadFoods();
    if (foods.length === 0) return res.status(404).json({ success: false, message: 'No foods' });
    const item = foods[Math.floor(Math.random() * foods.length)];
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching random food' });
  }
});

module.exports = router;
