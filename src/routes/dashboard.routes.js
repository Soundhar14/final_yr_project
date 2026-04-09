const router = require('express').Router();
const dashboardController = require('../controllers/dashboard.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

// Global dashboard
router.get('/', authMiddleware, dashboardController.getGlobalDashboard);

// Project dashboard
router.get('/projects/:projectId', authMiddleware, dashboardController.getProjectDashboard);

// My work
router.get('/my-work', authMiddleware, dashboardController.getMyWorkDashboard);

module.exports = router;