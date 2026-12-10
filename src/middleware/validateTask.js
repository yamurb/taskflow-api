const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['pending', 'in-progress', 'completed'];

/**
 * Validation Middleware
 * Gorev olusturma ve guncelleme isteklerinde zorunlu alanlari (title, description,
 * priority, assignee) ve gecerli degerleri dogrular. Hatali isteklerde 400 dondurur.
 */
function validateCreateTask(req, res, next) {
  const { title, description, priority, assignee, status } = req.body || {};
  const errors = [];

  if (!title || typeof title !== 'string' || !title.trim()) {
    errors.push('title (gorev basligi) alani zorunludur.');
  }
  if (!description || typeof description !== 'string' || !description.trim()) {
    errors.push('description (gorev aciklamasi) alani zorunludur.');
  }
  if (!priority || !VALID_PRIORITIES.includes(priority)) {
    errors.push(`priority alani zorunludur ve su degerlerden biri olmalidir: ${VALID_PRIORITIES.join(', ')}.`);
  }
  if (!assignee || typeof assignee !== 'string' || !assignee.trim()) {
    errors.push('assignee (atanan kisi) alani zorunludur.');
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push(`status su degerlerden biri olmalidir: ${VALID_STATUSES.join(', ')}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Gecersiz veya eksik veri gonderildi.',
      errors
    });
  }

  next();
}

function validateUpdateTask(req, res, next) {
  const { title, description, priority, assignee, status } = req.body || {};
  const errors = [];

  if (Object.keys(req.body || {}).length === 0) {
    errors.push('Guncellenecek en az bir alan gonderilmelidir.');
  }
  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    errors.push('title bos bir metin olamaz.');
  }
  if (description !== undefined && (typeof description !== 'string' || !description.trim())) {
    errors.push('description bos bir metin olamaz.');
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push(`priority su degerlerden biri olmalidir: ${VALID_PRIORITIES.join(', ')}.`);
  }
  if (assignee !== undefined && (typeof assignee !== 'string' || !assignee.trim())) {
    errors.push('assignee bos bir metin olamaz.');
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push(`status su degerlerden biri olmalidir: ${VALID_STATUSES.join(', ')}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Guncelleme verisi gecersiz.',
      errors
    });
  }

  next();
}

module.exports = {
  validateCreateTask,
  validateUpdateTask
};
