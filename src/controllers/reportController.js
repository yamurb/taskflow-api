const { readTasks } = require('./taskController');

function getCompletedReport(req, res) {
  const completed = readTasks().filter((t) => t.status === 'completed');
  return res.status(200).json({
    success: true,
    completedCount: completed.length,
    data: completed
  });
}

function getPendingReport(req, res) {
  const pending = readTasks().filter((t) => t.status !== 'completed');
  return res.status(200).json({
    success: true,
    pendingCount: pending.length,
    data: pending
  });
}

function getSummaryReport(req, res) {
  const tasks = readTasks();
  const byStatus = {
    pending: tasks.filter((t) => t.status === 'pending').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length
  };
  const byPriority = {
    low: tasks.filter((t) => t.priority === 'low').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    high: tasks.filter((t) => t.priority === 'high').length
  };

  return res.status(200).json({
    success: true,
    data: {
      totalTasks: tasks.length,
      byStatus,
      byPriority
    }
  });
}

module.exports = {
  getCompletedReport,
  getPendingReport,
  getSummaryReport
};
