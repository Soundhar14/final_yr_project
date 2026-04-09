const issueService = require('../services/issueService');

exports.createIssue = async (req, res) => {
  try {
    const issue = await issueService.createIssue(
      req.body,
      "demoUser"
    );

    res.status(201).json({ status: 'success', data: issue });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getIssues = async (req, res) => {
  const issues = await issueService.getIssues(req.query);
  res.json({ status: 'success', data: issues });
};

exports.getIssueById = async (req, res) => {
  const issue = await issueService.getIssueById(req.params.id);
  res.json({ status: 'success', data: issue });
};

exports.updateIssue = async (req, res) => {
  const issue = await issueService.updateIssue(req.params.id, req.body);
  res.json({ status: 'success', data: issue });
};

exports.deleteIssue = async (req, res) => {
  await issueService.deleteIssue(req.params.id);
  res.json({ status: 'success', message: 'Deleted' });
};