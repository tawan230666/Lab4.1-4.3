const express = require('express');
const router = express.Router();

const { validateFeedback } = require('../middleware/validation');
const { appendToJsonFile, readJsonFile } = require('../middleware/fileManager');

// POST /api/feedback - บันทึกความคิดเห็น
router.post('/', validateFeedback, async (req, res) => {
  try {
    const saved = await appendToJsonFile('feedback.json', req.body);
    if (!saved) return res.status(500).json({ success: false, message: 'Cannot save feedback' });
    res.json({ success: true, data: saved });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Internal error' });
  }
});

// GET /api/feedback/stats - สถิติความคิดเห็น
router.get('/stats', async (req, res) => {
  try {
    const list = await readJsonFile('feedback.json');
    const total = list.length;
    const avg =
      total === 0
        ? 0
        : Number(
            (list.reduce((sum, x) => sum + Number(x.rating || 0), 0) / total).toFixed(2)
          );

    const byRating = list.reduce((acc, x) => {
      const k = String(x.rating || 0);
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});

    res.json({ success: true, total, averageRating: avg, byRating });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Internal error' });
  }
});

module.exports = router;
