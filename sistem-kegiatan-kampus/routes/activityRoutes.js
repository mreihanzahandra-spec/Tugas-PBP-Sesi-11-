const express = require('express');
const { activities, saveData } = require('../data');
const { authMiddleware } = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const activityValidationMiddleware = require('../middleware/validationMiddleware');

const router = express.Router();

// GET /activities (Semua user yang sudah login bisa melihat)
router.get('/', authMiddleware, (req, res) => {
  res.json({
    message: 'Berhasil mengambil daftar kegiatan.',
    data: activities
  });
});

// POST /activities (Admin only + Validasi input)
router.post('/', authMiddleware, roleMiddleware('admin'), activityValidationMiddleware, (req, res) => {
  const { title, description, date, quota } = req.body;
  const newActivity = {
    id: activities.length > 0 ? activities[activities.length - 1].id + 1 : 1,
    title,
    description,
    date,
    quota,
    participants: []
  };

  activities.push(newActivity);
  saveData();

  res.status(201).json({
    message: 'Kegiatan berhasil ditambahkan.',
    data: newActivity
  });
});

// PUT /activities/:id (Admin only + Validasi input)
router.put('/:id', authMiddleware, roleMiddleware('admin'), activityValidationMiddleware, (req, res) => {
  const activityId = parseInt(req.params.id);
  const activity = activities.find((a) => a.id === activityId);

  if (!activity) {
    return res.status(404).json({ message: 'Kegiatan tidak ditemukan.' });
  }

  const { title, description, date, quota } = req.body;
  activity.title = title;
  activity.description = description;
  activity.date = date;
  activity.quota = quota;
  saveData();

  res.json({
    message: 'Kegiatan berhasil diperbarui.',
    data: activity
  });
});

// DELETE /activities/:id (Admin only - pelengkap CRUD)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), (req, res) => {
  const activityId = parseInt(req.params.id);
  const index = activities.findIndex((a) => a.id === activityId);

  if (index === -1) {
    return res.status(404).json({ message: 'Kegiatan tidak ditemukan.' });
  }

  const deleted = activities.splice(index, 1);
  saveData();

  res.json({
    message: 'Kegiatan berhasil dihapus.',
    data: deleted[0]
  });
});

// POST /activities/:id/join (Mahasiswa only)
router.post('/:id/join', authMiddleware, roleMiddleware('mahasiswa'), (req, res) => {
  const activityId = parseInt(req.params.id);
  const activity = activities.find((a) => a.id === activityId);

  if (!activity) {
    return res.status(404).json({ message: 'Kegiatan tidak ditemukan.' });
  }

  if (activity.participants.includes(req.user.id)) {
    return res.status(400).json({ message: 'Anda sudah terdaftar pada kegiatan ini.' });
  }

  if (activity.participants.length >= activity.quota) {
    return res.status(400).json({ message: 'Kuota kegiatan sudah penuh.' });
  }

  activity.participants.push(req.user.id);
  saveData();

  res.json({
    message: 'Berhasil mendaftar ke kegiatan!',
    data: activity
  });
});

module.exports = router;
