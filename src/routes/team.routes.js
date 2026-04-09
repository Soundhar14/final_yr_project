const router = require('express').Router();
const teamController = require('../controllers/team.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, teamController.createTeam);
router.get('/', authMiddleware, teamController.getTeams);
router.get('/:teamId', authMiddleware, teamController.getTeam);
router.post('/:teamId/members', authMiddleware, teamController.addMember);

module.exports = router;