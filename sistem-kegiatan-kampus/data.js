const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, 'data.json');

const defaultData = {
  users: [],
  activities: [
    {
      id: 1,
      title: 'Seminar Teknologi Web',
      description: 'Pengenalan REST API dengan Node.js dan Express',
      date: '2026-12-30',
      quota: 50,
      participants: []
    }
  ]
};

// Muat data dari file JSON jika sudah ada, jika belum gunakan defaultData
let store = { users: [], activities: [] };
try {
  if (fs.existsSync(dataFilePath)) {
    const raw = fs.readFileSync(dataFilePath, 'utf-8');
    store = JSON.parse(raw);
  } else {
    store = JSON.parse(JSON.stringify(defaultData));
    fs.writeFileSync(dataFilePath, JSON.stringify(store, null, 2));
  }
} catch (err) {
  console.error('Gagal membaca data.json, menggunakan data default:', err.message);
  store = JSON.parse(JSON.stringify(defaultData));
}

const users = store.users;
const activities = store.activities;

// Fungsi untuk menyimpan perubahan data ke data.json agar permanen
const saveData = () => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ users, activities }, null, 2));
  } catch (err) {
    console.error('Gagal menyimpan data ke data.json:', err.message);
  }
};

module.exports = { users, activities, saveData };
