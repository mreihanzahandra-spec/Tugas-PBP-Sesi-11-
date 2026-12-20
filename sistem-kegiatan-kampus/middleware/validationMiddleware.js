const activityValidationMiddleware = (req, res, next) => {
  const { title, description, date, quota } = req.body;

  if (!title || !description || !date || quota === undefined) {
    return res.status(400).json({
      message: 'Semua field (title, description, date, quota) wajib diisi.'
    });
  }

  if (typeof quota !== 'number' || quota <= 0) {
    return res.status(400).json({
      message: 'Quota harus berupa angka lebih dari 0.'
    });
  }

  next();
};

module.exports = activityValidationMiddleware;
