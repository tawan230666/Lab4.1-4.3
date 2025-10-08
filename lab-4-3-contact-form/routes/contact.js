const express = require('express');
const router = express.Router();

const { validateContact } = require('../middleware/validation');
const { appendToJsonFile, readJsonFile } = require('../middleware/fileManager');

// POST /api/contact - บันทึกข้อมูลติดต่อ
router.post('/', validateContact, async (req, res) => {
  try {
    const saved = await appendToJsonFile('contacts.json', req.body);
    if (!saved) return res.status(500).json({ success: false, message: 'Cannot save contact' });
    res.json({ success: true, data: saved });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Internal error' });
  }
});

// GET /api/contact - ดึงข้อมูลทั้งหมด (pagination)
router.get('/', async (req, res) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);

  try {
    const all = await readJsonFile('contacts.json');
    const total = all.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const items = all.slice(start, end);

    res.json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: items
    });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Internal error' });
  }
});

module.exports = router;
