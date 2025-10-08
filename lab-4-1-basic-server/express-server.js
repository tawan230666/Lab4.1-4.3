const express = require('express');
const app = express();
const PORT = 3001;

// ข้อมูลจำลองเหมือน http-server.js
const students = [
  { id: 1, name: 'ธาวัน ทิพคุณ', major: 'วิศวกรรมซอฟต์แวร์', year: 3 },
  { id: 2, name: 'กชกร ใจดี', major: 'วิศวกรรมคอมพิวเตอร์', year: 2 },
  { id: 3, name: 'นภัส เจริญสุข', major: 'วิศวกรรมอุตสาหการ', year: 4 }
];

// Middleware
app.use(express.json());

// GET /
app.get('/', (req, res) => {
  res.json({
    message: '👋 Welcome to Express Server',
    endpoints: [
      'GET /',
      'GET /students',
      'GET /students/:id',
      'GET /students/major/:major',
      'GET /stats'
    ]
  });
});

// GET /students
app.get('/students', (req, res) => {
  res.json({ success: true, data: students });
});

// GET /students/:id
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = students.find(s => s.id === id);
  if (!found) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: found });
});

// GET /students/major/:major
app.get('/students/major/:major', (req, res) => {
  const major = req.params.major;
  const filtered = students.filter(s => s.major.includes(major));
  res.json({ success: true, data: filtered, total: filtered.length });
});

// GET /stats
app.get('/stats', (req, res) => {
  const total = students.length;
  const byMajor = students.reduce((acc, s) => {
    acc[s.major] = (acc[s.major] || 0) + 1;
    return acc;
  }, {});
  res.json({ success: true, total, byMajor });
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not Found', url: req.originalUrl });
});

app.listen(PORT, () => {
  console.log(`🚀 Express Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET /');
  console.log('  GET /students');
  console.log('  GET /students/:id');
  console.log('  GET /students/major/:major');
  console.log('  GET /stats');
});
