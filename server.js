require('dotenv').config();
const express = require('express');
const cors = require('cors');
const loggerMiddleware = require('./middleware/loggerMiddleware');
const authRoutes = require('./routes/authRoutes');
const activityRoutes = require('./routes/activityRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware); // Mencatat semua request

// Routes
app.use('/', authRoutes);
app.use('/activities', activityRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API Sistem Manajemen Kegiatan Mahasiswa berjalan.' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
