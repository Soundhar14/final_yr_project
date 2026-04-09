const dashboardService = require('../services/dashboardService');

// ================= GLOBAL DASHBOARD =================
exports.getGlobalDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getGlobalDashboard(req.user.userId);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ================= PROJECT DASHBOARD =================
exports.getProjectDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getProjectDashboard(
      req.params.projectId,
      req.user.userId
    );

    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ================= MY WORK =================
exports.getMyWorkDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getMyWorkDashboard(req.user.userId);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};