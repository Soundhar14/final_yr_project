const express = require('express');
const router = express.Router();

const sprintController = require('../controllers/sprint.controller');

router.post('/', sprintController.createSprint);
router.get('/', sprintController.getSprints);
router.post('/:id/plan', sprintController.generatePlan); // AI
router.post('/:id/add-issue', sprintController.addIssue);

module.exports = router;