const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '..', 'logs.txt');

const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${req.method} ${req.originalUrl}\n`;

  console.log(logEntry.trim());

  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) {
      console.error('Gagal menulis log:', err.message);
    }
  });

  next();
};

module.exports = loggerMiddleware;
