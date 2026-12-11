const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../data/tasks.json');

function readTasks() {
  const raw = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(raw);
}

function writeTasks(tasks) {
  fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2) + '\n', 'utf8');
}

// 1. Gorev Listeleme (+ Istege bagli filtreleme, siralama ve sayfalama destegi)
function getAllTasks(req, res) {
  let tasks = readTasks();
  const { status, priority, sort, page, limit } = req.query;

  if (status) {
    tasks = tasks.filter((t) => t.status.toLowerCase() === status.toLowerCase());
  }
  if (priority) {
    tasks = tasks.filter((t) => t.priority.toLowerCase() === priority.toLowerCase());
  }
  if (sort) {
    const desc = sort.startsWith('-');
    const field = desc ? sort.slice(1) : sort;
    tasks = [...tasks].sort((a, b) => {
      if (a[field] < b[field]) return desc ? 1 : -1;
      if (a[field] > b[field]) return desc ? -1 : 1;
      return 0;
    });
  }

  const total = tasks.length;
  if (page || limit) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 10);
    const start = (pageNum - 1) * limitNum;
    const paginated = tasks.slice(start, start + limitNum);

    return res.status(200).json({
      success: true,
      total,
      page: pageNum,
      limit: limitNum,
      count: paginated.length,
      data: paginated
    });
  }

  return res.status(200).json({
    success: true,
    count: total,
    data: tasks
  });
}

// Istege bagli: Anahtar kelimeye gore gorev arama (/tasks/search?keyword=...)
function searchTasks(req, res) {
  const keyword = (req.query.keyword || '').trim().toLowerCase();
  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: 'Arama icin keyword parametresi gereklidir.'
    });
  }

  const tasks = readTasks().filter(
    (t) =>
      t.title.toLowerCase().includes(keyword) ||
      t.description.toLowerCase().includes(keyword) ||
      (t.project && t.project.toLowerCase().includes(keyword))
  );

  return res.status(200).json({
    success: true,
    keyword,
    count: tasks.length,
    data: tasks
  });
}

// Istege bagli: Kullanici bazli gorev listeleme (/tasks/assignee/:assignee)
function getTasksByAssignee(req, res) {
  const assigneeParam = req.params.assignee.toLowerCase();
  const tasks = readTasks().filter(
    (t) => t.assignee.toLowerCase() === assigneeParam
  );

  return res.status(200).json({
    success: true,
    assignee: req.params.assignee,
    count: tasks.length,
    data: tasks
  });
}

// 2. Gorev Detayi (GET /tasks/:id)
function getTaskById(req, res) {
  const id = Number(req.params.id);
  const task = readTasks().find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `ID=${req.params.id} olan gorev bulunamadi.`
    });
  }

  return res.status(200).json({
    success: true,
    data: task
  });
}

// 3. Gorev Ekleme (POST /tasks)
function createTask(req, res) {
  const tasks = readTasks();
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newTask = {
    id: nextId,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    priority: req.body.priority,
    status: req.body.status || 'pending',
    assignee: req.body.assignee.trim(),
    project: req.body.project ? String(req.body.project).trim() : 'Genel Proje',
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  writeTasks(tasks);

  return res.status(201).json({
    success: true,
    message: 'Gorev basariyla olusturuldu.',
    data: newTask
  });
}

// 4. Gorev Guncelleme (PUT /tasks/:id ve PATCH /tasks/:id)
function updateTask(req, res) {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `ID=${req.params.id} olan gorev bulunamadi.`
    });
  }

  const current = tasks[index];
  const updated = {
    ...current,
    title: req.body.title !== undefined ? req.body.title.trim() : current.title,
    description: req.body.description !== undefined ? req.body.description.trim() : current.description,
    priority: req.body.priority !== undefined ? req.body.priority : current.priority,
    status: req.body.status !== undefined ? req.body.status : current.status,
    assignee: req.body.assignee !== undefined ? req.body.assignee.trim() : current.assignee,
    project: req.body.project !== undefined ? String(req.body.project).trim() : current.project,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updated;
  writeTasks(tasks);

  return res.status(200).json({
    success: true,
    message: 'Gorev basariyla guncellendi.',
    data: updated
  });
}

// 5. Gorev Silme (DELETE /tasks/:id)
function deleteTask(req, res) {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `ID=${req.params.id} olan gorev bulunamadi.`
    });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);

  return res.status(200).json({
    success: true,
    message: 'Gorev basariyla silindi.',
    data: deleted
  });
}

module.exports = {
  readTasks,
  getAllTasks,
  searchTasks,
  getTasksByAssignee,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
