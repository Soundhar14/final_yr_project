const sprintService = require('../services/sprintService');

exports.createSprint = async (req, res) => {
  try {
    const sprint = await sprintService.createSprint(req.body);
    res.status(201).json({ status: 'success', data: sprint });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getSprints = async (req, res) => {
  const sprints = await sprintService.getSprints(req.query.projectId);
  res.json({ status: 'success', data: sprints });
};

exports.generatePlan = async (req, res) => {
  try {
    const sprint = await sprintService.generatePlan(req.params.id);
    res.json({
      status: 'success',
      data: sprint.aiPlanningData
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.addIssue = async (req, res) => {
  const sprint = await sprintService.addIssueToSprint(
    req.params.id,
    req.body.issueId
  );
  res.json({ status: 'success', data: sprint });
};