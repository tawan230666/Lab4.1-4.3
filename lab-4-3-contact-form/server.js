const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');

const contactRoutes = require('./routes/contact');
const feedbackRoutes = require('./routes/feedback');

const { getFileStats } = require('./middleware/fileManager');

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later' }
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/api', limiter);

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use('/api/contact', contactRoutes);
app.use('/api/feedback', feedbackRoutes);

// API documentation
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Contact Form API Documentation',
    version: '1.0.0',
    endpoints: {
      'POST /api/contact': {
        description: 'Submit contact form',
        requiredFields: ['name', 'email', 'subject', 'message'],
        optionalFields: ['phone', 'company']
      },
      'GET /api/contact': {
        description: 'Get all contact submissions (admin)',
        parameters: { page: 'Page number (default 1)', limit: 'Items per page (default 10)' }
      },
      'POST /api/feedback': {
        description: 'Submit feedback',
        requiredFields: ['rating', 'comment'],
        optionalFields: ['email']
      },
      'GET /api/feedback/stats': {
        description: 'Get feedback statistics'
      },
      'GET /api/status': {
        description: 'API status & stored counts'
      }
    }
  });
});

// API status
app.get('/api/status', async (req, res) => {
  const stats = await getFileStats();
  res.json({
    success: true,
    status: 'ok',
    uptime: process.uptime(),
    stored: stats,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Contact Form API running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api/docs`);
});
