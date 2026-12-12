const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// JSON govde ayristirma ve Temel Logger Middleware
app.use(express.json());
app.use(logger);

// Ana bilgi ucu
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'TaskFlow - Gorev ve Proje Yonetim Sistemi API',
    version: '1.0.0',
    endpoints: {
      tasks: '/tasks',
      taskById: '/tasks/:id',
      search: '/tasks/search?keyword=backend',
      byAssignee: '/tasks/assignee/:assignee',
      reports: '/reports/summary'
    }
  });
});

// Moduler Router yapisi
app.use('/tasks', taskRoutes);
app.use('/reports', reportRoutes);

// 404 Yakalayici
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint bulunamadi: ${req.method} ${req.originalUrl}`
  });
});

// Genel Hata Yakalayici
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: 'Sunucu tarafinda beklenmeyen bir hata olustu.'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TaskFlow API sunucusu http://localhost:${PORT} adresinde calisiyor.`);
  });
}

module.exports = app;
