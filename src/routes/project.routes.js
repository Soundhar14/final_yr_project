const router = require('express').Router();
const projectController = require('../controllers/project.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, projectController.createProject);
router.get('/', authMiddleware, projectController.getProjects);

module.exports = router;