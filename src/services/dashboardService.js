const Project = require('../models/Project');
const Issue = require('../models/Issue');

// ================= GLOBAL DASHBOARD =================
exports.getGlobalDashboard = async (userId) => {
  const totalProjects = await Project.countDocuments({ members: userId });

  const totalIssues = await Issue.countDocuments({
    project: { $exists: true }
  });

  const openIssues = await Issue.countDocuments({ status: 'OPEN' });
  const closedIssues = await Issue.countDocuments({ status: 'CLOSED' });

  const recentIssues = await Issue.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('assignee reporter', 'fullName email');

  return {
    totalProjects,
    totalIssues,
    openIssues,
    closedIssues,
    recentIssues
  };
};

// ================= PROJECT DASHBOARD =================
exports.getProjectDashboard = async (projectId) => {
  const issues = await Issue.find({ project: projectId });

  const open = issues.filter(i => i.status === 'OPEN').length;
  const inProgress = issues.filter(i => i.status === 'IN_PROGRESS').length;
  const closed = issues.filter(i => i.status === 'CLOSED').length;

  const highPriority = issues.filter(i => i.priority === 'HIGH').length;

  const assigneeMap = {};

  issues.forEach(issue => {
    const key = issue.assignee || 'unassigned';
    assigneeMap[key] = (assigneeMap[key] || 0) + 1;
  });

  return {
    totalIssues: issues.length,
    statusBreakdown: {
      open,
      inProgress,
      closed
    },
    priority: {
      highPriority
    },
    assigneeWorkload: assigneeMap
  };
};

// ================= MY WORK =================
exports.getMyWorkDashboard = async (userId) => {
  const assignedIssues = await Issue.find({ assignee: userId })
    .populate('project', 'name')
    .sort({ updatedAt: -1 });

  const createdIssues = await Issue.find({ reporter: userId })
    .populate('project', 'name')
    .sort({ createdAt: -1 });

  return {
    assignedIssues,
    createdIssues
  };
};